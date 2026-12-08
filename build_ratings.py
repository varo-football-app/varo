#!/usr/bin/env python3
"""Build ratings.json for the VARO app (all leagues).

Source: FotMob (Arabic), player ratings for the current season of each league below.
Output:
{"updated": "<UTC ISO>", "src": "FotMob", "players": [egypt only, kept for the older
 app build], "leagues": [
   {"key","name","season","players":[{rank,name,pid,rating,team,motm,img}, ...]}, ...]}

Nothing here is typed by hand: names, teams, ratings and man-of-the-match counts all come
from the FotMob page, using the Arabic name dictionary that page ships with. A league that
cannot be read is skipped and reported on stderr, never filled with guessed numbers.

Usage:  python3 build_ratings.py [outfile]
Default outfile is ratings.json next to this script.
"""
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone

TOP_N = 20
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126 Safari/537.36")

# (key, FotMob league id, Arabic label shown in the app's league picker)
LEAGUES = [
    ("egypt", "519", "premier-league", "الدوري المصري"),
    ("ucl", "42", "champions-league", "دوري أبطال أوروبا"),
    ("cafcl", "526", "caf-champions-league", "دوري أبطال أفريقيا"),
    ("cafcc", "9468", "caf-confed-cup", "كأس الكونفدرالية الأفريقية"),
    ("epl", "47", "premier-league", "الدوري الإنجليزي الممتاز"),
    ("laliga", "87", "laliga", "الدوري الإسباني"),
    ("seriea", "55", "serie", "الدوري الإيطالي"),
    ("bundesliga", "54", "bundesliga", "الدوري الألماني"),
    ("ligue1", "53", "ligue-1", "الدوري الفرنسي"),
    ("saudi", "536", "saudi-pro-league", "دوري روشن السعودي"),
]


class _Redirect(urllib.request.HTTPRedirectHandler):
    """FotMob answers a bare league id with 308; urllib only follows 301/302/303/307."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if code in (307, 308):
            newreq = urllib.request.Request(newurl, headers=dict(req.headers))
            newreq.data = req.data
            return newreq
        return super().redirect_request(req, fp, code, msg, headers, newurl)


_OPENER = urllib.request.build_opener(_Redirect)


def get(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept-Language": "ar",
        "Accept": "text/html,application/xhtml+xml",
    })
    with _OPENER.open(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


def arabic_names(html):
    """id -> Arabic label for players and teams, from the page's "Participants" map.

    The page also carries other id-keyed dictionaries (competitions, countries) whose ids
    collide with team ids, so only this one is used: it is the map the ratings table itself
    resolves names through.
    """
    i = html.find('"Participants":{')
    if i >= 0:
        start = html.index('{', i)
        try:
            out, _ = json.JSONDecoder().raw_decode(html[start:])
            if isinstance(out, dict) and out:
                return {str(k): str(v).strip() for k, v in out.items() if v}
        except ValueError:
            pass
    out = {}
    for m in re.finditer(r'"(\d{3,7})":"([\u0600-\u06FF][^"]{0,60})"', html):
        out.setdefault(m.group(1), m.group(2).strip())
    return out


def stats_rows(html):
    """Player rows of the ratings table: id, teamId, rating, motm, rank."""
    i = html.find('"statsData":[')
    if i < 0:
        return []
    start = html.index("[", i)
    rows, _ = json.JSONDecoder().raw_decode(html[start:])
    out = []
    for r in rows:
        if r.get("type") != "players":
            continue
        out.append({
            "id": str(r.get("id")),
            "teamId": str(r.get("teamId")),
            "rank": r.get("rank"),
            "rating": (r.get("statValue") or {}).get("value"),
            "motm": (r.get("substatValue") or {}).get("value"),
        })
    return out


def league_players(league_id, slug):
    overview = get("https://www.fotmob.com/ar/leagues/%s/stats/%s" % (league_id, slug))
    m = re.search(r'"seeAllLink":"(/leagues/[^"]*?/players/rating/[^"]*?)"', overview)
    if not m:
        raise RuntimeError("no player-ratings link on the league stats page")
    link = m.group(1)
    page = get("https://www.fotmob.com/ar" + link)
    names = arabic_names(page) or arabic_names(overview)
    rows = stats_rows(page)
    if not rows:
        raise RuntimeError("no player rating rows")
    rows.sort(key=lambda r: (r["rank"] if isinstance(r["rank"], int) else 9999))
    players = []
    for r in rows[:TOP_N]:
        pid = r["id"]
        if not isinstance(r["rating"], (int, float)):
            continue
        players.append({
            "rank": len(players) + 1,
            "name": names.get(pid) or pid,
            "pid": pid,
            "rating": r["rating"],
            "team": names.get(r["teamId"]) or "",
            "motm": r["motm"],
            "img": "https://images.fotmob.com/image_resources/playerimages/%s.png" % pid,
        })
    return players


def main():
    out_path = sys.argv[1] if len(sys.argv) > 1 else "ratings.json"
    leagues = []
    for key, lid, slug, label in LEAGUES:
        try:
            players = league_players(lid, slug)
        except Exception as e:
            print("SKIP %s (%s): %s" % (key, lid, e), file=sys.stderr)
            continue
        if not players:
            print("SKIP %s (%s): empty" % (key, lid), file=sys.stderr)
            continue
        leagues.append({
            "key": key,
            "name": label,
            "players": players,
        })
        print("%-11s %2d players, top %s %s (%s)" % (
            key, len(players), players[0]["name"], players[0]["rating"], players[0]["team"]),
            file=sys.stderr)
    if not leagues:
        raise SystemExit("no league could be read")
    # Top-level "players" keeps the older single-league reader in the app working until the
    # multi-league view is live; it carries the Egyptian Premier League list.
    egypt = next((l["players"] for l in leagues if l["key"] == "egypt"), [])
    data = {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "src": "FotMob",
        "players": egypt,
        "leagues": leagues,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=None, separators=(",", ":"))
    print("wrote %s: %d leagues" % (out_path, len(leagues)))


if __name__ == "__main__":
    main()
