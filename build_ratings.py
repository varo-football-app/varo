#!/usr/bin/env python3
"""Build ratings.json for the VARO app.

Source: FotMob (Arabic), Egyptian Premier League player ratings for the current season.
Output: {"updated": "<UTC ISO>", "src": "FotMob", "players": [{rank,name,pid,rating,team,motm,img}, ...]}

Nothing here is typed by hand: names, teams, ratings and man-of-the-match counts all come
from the FotMob page, using the Arabic name dictionary that page ships with.

Usage:  python3 build_ratings.py [outfile]
Default outfile is ratings.json next to this script.
"""
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone

LEAGUE_ID = "519"          # Egyptian Premier League on FotMob
LEAGUE_SLUG = "premier-league"
TOP_N = 20
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126 Safari/537.36")


def get(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept-Language": "ar",
        "Accept": "text/html,application/xhtml+xml",
    })
    with urllib.request.urlopen(req, timeout=45) as r:
        return r.read().decode("utf-8", "replace")


def arabic_names(html):
    """id -> Arabic label dictionary embedded in the page."""
    out = {}
    for m in re.finditer(r'"(\d{3,7})":"([\u0600-\u06FF][^"]{0,60})"', html):
        out[m.group(1)] = m.group(2).strip()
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


def main():
    out_path = sys.argv[1] if len(sys.argv) > 1 else "ratings.json"

    overview = get("https://www.fotmob.com/ar/leagues/%s/stats/%s" % (LEAGUE_ID, LEAGUE_SLUG))
    m = re.search(r'"seeAllLink":"(/leagues/[^"]*?/players/rating/[^"]*?)"', overview)
    if not m:
        raise SystemExit("could not find the season ratings link on the league stats page")
    page = get("https://www.fotmob.com/ar" + m.group(1))

    names = arabic_names(page) or arabic_names(overview)
    rows = stats_rows(page)
    if not rows:
        raise SystemExit("no player rating rows found")

    rows.sort(key=lambda r: (r["rank"] if isinstance(r["rank"], int) else 9999))
    players = []
    for r in rows[:TOP_N]:
        pid = r["id"]
        players.append({
            "rank": len(players) + 1,
            "name": names.get(pid) or pid,
            "pid": pid,
            "rating": r["rating"],
            "team": names.get(r["teamId"]) or "",
            "motm": r["motm"],
            "img": "https://images.fotmob.com/image_resources/playerimages/%s.png" % pid,
        })

    data = {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "src": "FotMob",
        "players": players,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=None)
    print("wrote %s: %d players, top %s %s (%s)" % (
        out_path, len(players), players[0]["name"], players[0]["rating"], players[0]["team"]))


if __name__ == "__main__":
    main()
