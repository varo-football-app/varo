#!/usr/bin/env python3
"""Rebuild the FDATA block inside fx.js for the VARO app.

FDATA holds, for every Egyptian league/cup team, its last five results and the
head-to-head history between each pair, used by the match detail pages.

Source: the Egyptian Pro League API (egypl-api.azurewebsites.net),
        /Auth/1/matches/YYYY-MM-DD  (the /Auth/3 endpoint returns the same day list).
Keeps championshipId 1667 (league) and 1673 (cup). Only finished matches
(both scores present) are used; nothing is typed by hand.

Usage:
  python3 build_fdata.py                 # sweep, rewrite fx.js in place, report change
  python3 build_fdata.py --fx path/fx.js --dry-run
"""
import argparse
import datetime
import json
import os
import re
import sys
import time
import urllib.request

API = "https://egypl-api.azurewebsites.net/Auth/1/matches/%s"
CHAMPS = {1667: "دوري", 1673: "كأس"}
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36"
LITERAL = re.compile(r"var FDATA=(\{.*?\});\s*\n", re.S)


def fetch_day(day):
    req = urllib.request.Request(API % day, headers={"User-Agent": UA, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return json.load(r)
    except Exception as exc:  # a missing day is normal; report and continue
        print("warn: %s %s" % (day, exc), file=sys.stderr)
        return []


def sweep(start, end):
    seen, matches = set(), []
    day = start
    while day <= end:
        for m in fetch_day(day.isoformat()):
            if m.get("id") in seen:
                continue
            seen.add(m.get("id"))
            matches.append(m)
        day += datetime.timedelta(days=1)
        time.sleep(0.1)
    return matches


def build(matches):
    finished = [m for m in matches
                if m.get("homeScore") is not None and m.get("awayScore") is not None
                and m.get("championshipId") in CHAMPS]
    finished.sort(key=lambda m: (m["date"], m["id"]))
    teams, h2h = {}, {}
    for m in finished:
        comp = CHAMPS[m["championshipId"]]
        date = m["date"][:10]
        hid, aid = m["homeTeamId"], m["awayTeamId"]
        home, away = m["homeTeamName"].strip(), m["awayTeamName"].strip()
        hs, as_ = m["homeScore"], m["awayScore"]
        for tid, name, opp, own, other, is_home in (
                (hid, home, away, hs, as_, 1), (aid, away, home, as_, hs, 0)):
            entry = teams.setdefault(str(tid), {"n": name, "f": []})
            entry["f"].append({
                "d": date, "opp": opp, "h": is_home, "s": [own, other],
                "r": "W" if own > other else ("L" if own < other else "D"), "c": comp,
            })
        key = "%d_%d" % (min(hid, aid), max(hid, aid))
        h2h.setdefault(key, []).append({"d": date, "h": home, "a": away, "s": [hs, as_], "c": comp})
    for t in teams.values():
        t["f"] = t["f"][-5:]
    stamp = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%MZ")
    return {
        "g": stamp,
        "teams": {k: teams[k] for k in sorted(teams, key=int)},
        "h2h": {k: h2h[k] for k in sorted(h2h)},
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fx", default="fx.js")
    ap.add_argument("--from", dest="start", default="2026-08-01")
    ap.add_argument("--to", dest="end", default=None, help="default: today + 7 days")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    start = datetime.date.fromisoformat(args.start)
    end = datetime.date.fromisoformat(args.end) if args.end else datetime.date.today() + datetime.timedelta(days=7)
    data = build(sweep(start, end))

    src = open(args.fx, encoding="utf-8").read()
    m = LITERAL.search(src)
    if not m:
        raise SystemExit("FDATA literal not found in %s" % args.fx)
    old = json.loads(m.group(1))
    new_json = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    old_json = json.dumps(old, ensure_ascii=False, separators=(",", ":"))
    changed = old_json != new_json
    print("teams %d, h2h %d, finished %d, changed=%s" % (
        len(data["teams"]), len(data["h2h"]), sum(len(t["f"]) for t in data["teams"].values()), changed))
    if changed and not args.dry_run:
        open(args.fx, "w", encoding="utf-8").write(src[:m.start(1)] + new_json + src[m.end(1):])
        print("rewrote FDATA in %s" % args.fx)


if __name__ == "__main__":
    main()
