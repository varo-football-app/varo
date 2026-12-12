/* VARO live engine — fast adaptive refresh for live matches (v1) */
(function () {
  if (window.__VLE) return; window.__VLE = 1;
  var FAST = 12000;        // live / about-to-start
  var SLOW = 60000;        // nothing live
  var SOON = 20 * 60000;   // kickoff within 20 min counts as fast
  var SLICE = 4;           // non-live leagues refreshed per slow tick
  var rr = 0, timer = null, busy = false;

  function state() {
    try {
      return {
        tab: (typeof tab !== 'undefined') ? tab : 'matches',
        detail: (typeof detail !== 'undefined') ? detail : null,
        article: (typeof article !== 'undefined') ? article : null
      };
    } catch (e) { return { tab: 'matches', detail: null, article: null }; }
  }
  function keys() {
    var c = window._mcR || {}, now = Date.now(), out = [];
    for (var k in c) { if (c[k] && now - c[k].t < 15 * 60000) out.push(k); }
    return out;
  }
  function groupsOf(k) { var c = window._mcR || {}; return (c[k] && c[k].v) || []; }
  function liveish(m) {
    if (!m) return false;
    if (m.status === 'live') return true;
    if (m.status === 'upcoming') {
      var t = Date.parse(m.date);
      if (!isNaN(t)) { var d = t - Date.now(); return d > -5 * 60000 && d < SOON; }
    }
    return false;
  }
  function refreshable(g) {
    var l = g && g.league;
    return !!(l && l.slug && !l.src); // tm/tsdb leagues carry no live feed
  }


  // ---- 365Scores: primary source for Egyptian match status / minute / score ----
  var E365 = { t: 0, games: null, busy: false };
  function normAr(s) {
    return String(s || '').replace(/[\u0640\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0600-\u06FF0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function toks(s) {
    return normAr(s).split(' ').filter(function (w) { return w.length >= 2 && w !== 'منتخب' && w !== 'نادى' && w !== 'نادي' && w !== 'فريق'; });
  }
  function sim(a, b) {
    var A = toks(a), B = toks(b);
    if (!A.length || !B.length) return 0;
    var hit = 0; A.forEach(function (w) { if (B.indexOf(w) >= 0) hit++; });
    return hit / Math.min(A.length, B.length);
  }
  function ymd365(off) {
    var x = new Date(Date.now() + off * 864e5);
    return String(x.getDate()).padStart(2, '0') + '/' + String(x.getMonth() + 1).padStart(2, '0') + '/' + x.getFullYear();
  }
  async function load365() {
    if (E365.busy) return;
    if (E365.games && Date.now() - E365.t < 12000) return;
    E365.busy = true;
    try {
      var url = 'https://webws.365scores.com/web/games/allscores/?appTypeId=5&langId=27&timezoneName=Africa/Cairo&sports=1'
        + '&startDate=' + ymd365(-1) + '&endDate=' + ymd365(1);
      var r = await fetch(url);
      var j = await r.json();
      E365.games = (j && j.games) || [];
      E365.t = Date.now();
    } catch (e) { }
    E365.busy = false;
  }
  function stateOf(g) {
    var sg = Number(g.statusGroup);
    if (sg === 3) return 'live';
    if (sg === 4) return 'finished';
    if (sg === 2) return /نتيجة نهائية/.test(g.statusText || '') ? 'finished' : 'upcoming';
    return 'upcoming';
  }
  function pair(m) {
    if (!E365.games) return null;
    var t1 = Date.parse(m.date), best = null, bs = 0;
    for (var i = 0; i < E365.games.length; i++) {
      var x = E365.games[i], t0 = Date.parse(x.startTime);
      if (isNaN(t0) || isNaN(t1) || Math.abs(t0 - t1) > 180 * 60000) continue;
      if (!x.homeCompetitor || !x.awayCompetitor) continue;
      var s1 = sim(m.home.name, x.homeCompetitor.name), s2 = sim(m.away.name, x.awayCompetitor.name);
      if (s1 < 0.6 || s2 < 0.6) continue;
      var sc = (s1 + s2) / 2;
      if (sc > bs) { bs = sc; best = x; }
    }
    return best;
  }
  function apply365() {
    var c = window._mcR || {}, changed = false, seen = 0;
    Object.keys(c).forEach(function (k) {
      ((c[k] && c[k].v) || []).forEach(function (g) {
        if (!g || !g.league || !/^egy\./.test(g.league.slug)) return;
        (g.matches || []).forEach(function (m) {
          var x = pair(m); if (!x) return;
          seen++;
          var st = stateOf(x), hs = x.homeCompetitor.score, as = x.awayCompetitor.score;
          var clk = st === 'live' ? String(x.gameTimeDisplay || (x.gameTime ? x.gameTime + "'" : '')).trim() : '';
          var nh = (st === 'upcoming' || hs == null) ? null : Number(hs);
          var na = (st === 'upcoming' || as == null) ? null : Number(as);
          if (m.status !== st || String(m.clock || '') !== clk || m.home.score !== nh || m.away.score !== na) changed = true;
          m.status = st; m.clock = clk; m.home.score = nh; m.away.score = na; m.s365 = 1;
        });
      });
    });
    E365.seen = seen;
    return changed;
  }
  function egyNear() {
    var c = window._mcR || {}, near = false, now = Date.now();
    Object.keys(c).forEach(function (k) {
      ((c[k] && c[k].v) || []).forEach(function (g) {
        if (!g || !g.league || !/^egy\./.test(g.league.slug)) return;
        (g.matches || []).forEach(function (m) {
          var t = Date.parse(m.date);
          if (!isNaN(t) && t > now - 6 * 3600000 && t < now + 6 * 3600000) near = true;
        });
      });
    });
    return near;
  }
  window.__E365 = { load: load365, apply: apply365, state: function () { return { t: E365.t, n: E365.games ? E365.games.length : 0, seen: E365.seen || 0 }; } };

  async function tick() {
    if (busy) return; busy = true;
    var st = state();
    var scheduleNext = SLOW;
    try {
      if (document.hidden) { busy = false; schedule(SLOW); return; }
      if (typeof matchesOf !== 'function' || typeof render !== 'function') { busy = false; schedule(SLOW); return; }

      // match detail open: keep it fresh while the match is live
      if (st.detail) {
        var mm = null;
        try { if (typeof MM !== 'undefined' && st.detail && st.detail.slug) mm = MM[st.detail.slug + '|' + st.detail.id]; } catch (e) { }
        var isLive = mm && mm.status === 'live';
        window.SILENT = true;
        try { await Promise.resolve(render()); } catch (e) { }
        window.SILENT = false;
        busy = false; schedule(isLive ? FAST : SLOW); return;
      }
      if (st.tab !== 'matches' || st.article) { busy = false; schedule(SLOW); return; }

      // Egyptian matches: status / minute / score come from 365Scores
      var egy = false;
      try {
        if (egyNear()) { await load365(); egy = apply365(); }
      } catch (e) { }

      var ks = keys(), fast = {}, slow = {}, anyLive = false;
      ks.forEach(function (k) {
        groupsOf(k).forEach(function (g) {
          if (!refreshable(g)) return;
          var slug = g.league.slug;
          if ((g.matches || []).some(liveish)) { fast[k + '|' + slug] = 1; anyLive = true; }
          else slow[k + '|' + slug] = 1;
        });
      });
      var fastList = Object.keys(fast), slowList = Object.keys(slow), targets = fastList.slice();
      if (slowList.length) {
        for (var i = 0; i < SLICE && i < slowList.length; i++) targets.push(slowList[(rr + i) % slowList.length]);
        rr = (rr + SLICE) % slowList.length;
      }
      if (!targets.length) {
        if (egy) { window.SILENT = true; try { await Promise.resolve(render()); } catch (e) { } finally { window.SILENT = false; } }
        busy = false; schedule(SLOW); return;
      }

      var res = await Promise.all(targets.map(function (pair) {
        var p = pair.split('|'), k = p[0], slug = p[1];
        return matchesOf(slug, k).then(function (ms) { return { k: k, slug: slug, ms: ms }; }).catch(function () { return null; });
      }));

      var byKey = {};
      res.forEach(function (r) { if (r && r.ms) { (byKey[r.k] = byKey[r.k] || {})[r.slug] = r.ms; } });
      var changed = false, liveNow = false;
      ks.forEach(function (k) {
        var fresh = byKey[k]; if (!fresh) return;
        groupsOf(k).forEach(function (g) {
          if (!refreshable(g)) return;
          var ms = fresh[g.league.slug];
          if (!ms) return;
          g.matches = ms; changed = true;
          if (ms.some(liveish)) liveNow = true;
        });
        if (window._mcR[k]) window._mcR[k].t = Date.now();
      });
      if (changed || egy) {
        window.SILENT = true;
        try { await Promise.resolve(render()); } catch (e) { } finally { window.SILENT = false; }
      }
      scheduleNext = (liveNow || anyLive) ? FAST : SLOW;
    } catch (e) { scheduleNext = SLOW; }
    busy = false; schedule(scheduleNext);
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(tick, ms); }
  function boot(n) {
    if (typeof matchesOf !== 'function' || typeof render !== 'function') {
      if ((n || 0) < 100) setTimeout(function () { boot((n || 0) + 1); }, 300);
      return;
    }
    schedule(6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(0); });
  else boot(0);
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    // back from a long pause: phone browsers freeze timers, so drop every cache and redraw fresh
    if (hiddenAt && Date.now() - hiddenAt > 90000) {
      try { window._mcR = {}; window._mcP = {}; } catch (e) { }
      try { if (typeof render === 'function') { window.SILENT = true; Promise.resolve(render()).catch(function () { }).finally(function () { window.SILENT = false; }); } } catch (e) { }
    }
    hiddenAt = 0;
    schedule(600);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) schedule(600); });
})();
