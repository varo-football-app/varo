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
      if (!targets.length) { busy = false; schedule(SLOW); return; }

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
      if (changed) {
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
