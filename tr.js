/* VARO — ماتشات طرابزون سبور (المصدر: 365Scores) */
(function () {
  if (window.__vfTR) return; window.__vfTR = 1;
  var CID = 950, PAST = 8, FUT = 12;
  var D = null, T = 0, BUSY = 0;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function d365(o) { var x = new Date(Date.now() + o * 864e5); return pad(x.getDate()) + '/' + pad(x.getMonth() + 1) + '/' + x.getFullYear(); }
  function base(a, b) { return 'https://webws.365scores.com/web/games/allscores/?appTypeId=5&langId=27&timezoneName=Africa/Cairo&sports=1&startDate=' + a + '&endDate=' + b; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function logo(c) { return 'https://imagecache.365scores.com/image/upload/f_png,w_64,h_64,c_limit,q_auto:eco,dpr_2,f_auto/v2/Competitors/' + c.id + '?v=' + (c.imageVersion || 1); }
  function part(iso, o) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', o), p = f.format(new Date(iso));
      return p;
    } catch (e) { return ''; }
  }
  function day(iso) { var p = part(iso, { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit' }).split('/'); return p.length === 2 ? p[0] + '/' + p[1] : ''; }
  function clock(iso) {
    var p = part(iso, { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false }).split(':');
    var h = Number(p[0]), m = p[1];
    if (isNaN(h)) return '';
    var sfx = h < 12 ? 'ص' : 'م', h12 = h % 12; if (!h12) h12 = 12;
    return h12 + ':' + m + '\u00A0' + sfx;
  }

  function card(g) {
    var h = g.homeCompetitor || {}, a = g.awayCompetitor || {};
    var sg = Number(g.statusGroup), live = sg === 3, fin = sg === 4;
    var cls = live ? 'live' : fin ? 'finished' : 'upcoming';
    var bdg = live ? '<div class="bdg">مباشر</div>' : fin ? '<div class="bdg fin">انتهت</div>' : '<div class="bdg pre">لم تبدأ</div>';
    var sc = (fin || live) ? ((a.score >= 0 ? a.score : 0) + ' : ' + (h.score >= 0 ? h.score : 0)) : '-';
    var clk = String(g.gameTimeDisplay || '').trim();
    var st = live ? ('مباشر' + (clk ? ' ' + clk : '')) : fin ? ('انتهت · ' + day(g.startTime)) : (day(g.startTime) + ' · ' + clock(g.startTime));
    var comp = String(g.competitionDisplayName || '') + (g.roundNum ? ' · الجولة ' + g.roundNum : '');
    var tm = function (x) { return '<div class="t"><img src="' + logo(x) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><span>' + esc(x.name) + '</span></div>'; };
    return '<div class="m ' + cls + '" style="cursor:default">' + bdg + tm(h) +
      '<div><div class="sc">' + sc + '</div><div class="st" style="text-align:center">' + esc(st) + '</div></div>' + tm(a) +
      '<div class="goals" style="text-align:center;opacity:.7">' + esc(comp) + '</div></div>';
  }

  function block(ms) {
    var fin = ms.filter(function (g) { return Number(g.statusGroup) === 4; }).slice(-1);
    var live = ms.filter(function (g) { return Number(g.statusGroup) === 3; });
    var up = ms.filter(function (g) { var s = Number(g.statusGroup); return s === 1 || s === 2; }).slice(0, 3);
    var show = fin.concat(live, up);
    if (!show.length) return '';
    var ic = (typeof IC_MATCH !== 'undefined' && IC_MATCH) ? IC_MATCH : '';
    return '<div class="hgrp" id="vftr"><div class="lghd"><span class="lgi">' + ic + '</span><b>طرابزون سبور</b><span class="lgc">' + show.length + '</span></div>' + show.map(card).join('') + '</div>';
  }

  function st() {
    try {
      return { tab: tab, day: dayOff, lg: league, d: detail, a: article, p: player, c: club };
    } catch (e) { return null; }
  }

  function inject() {
    var s = st(); if (!s) return;
    if (s.tab !== 'matches' || s.d || s.a || s.p || s.c || s.lg !== 'all' || s.day !== 0 || window.SHOWALL) return;
    var list = document.getElementById('list'); if (!list) return;
    var old = document.getElementById('vftr'); if (old) old.remove();
    if (!D) { load(); return; }
    var html = block(D); if (!html) return;
    list.insertAdjacentHTML('afterbegin', html);
  }

  function ttl() { return (D && D.some(function (g) { return Number(g.statusGroup) === 3; })) ? 30000 : 300000; }

  function load() {
    if (BUSY) return;
    if (D && Date.now() - T < ttl()) { inject(); return; }
    BUSY = 1;
    var urls = [base(d365(-PAST), d365(0)), base(d365(0), d365(FUT))];
    Promise.all(urls.map(function (u) {
      return fetch(u).then(function (r) { return r.json(); }).catch(function () { return null; });
    })).then(function (rs) {
      var seen = {}, ms = [];
      rs.forEach(function (j) {
        if (!j) return;
        (j.games || []).forEach(function (g) {
          if (!g || seen[g.id] || Number(g.sportId) !== 1) return;
          seen[g.id] = 1;
          var h = g.homeCompetitor || {}, a = g.awayCompetitor || {};
          if (String(h.id) !== String(CID) && String(a.id) !== String(CID)) return;
          ms.push(g);
        });
      });
      ms.sort(function (x, y) { return Date.parse(x.startTime) - Date.parse(y.startTime); });
      D = ms; T = Date.now(); BUSY = 0; inject();
    }).catch(function () { BUSY = 0; });
  }

  function hook() {
    if (!window.drawList) return false;
    if (window.drawList.__vfTR) return true;
    var o = window.drawList;
    var w = function () { var r = o.apply(this, arguments); try { inject(); } catch (e) { } return r; };
    w.__vfTR = 1; window.drawList = w;
    return true;
  }

  function boot(n) {
    if (hook()) { load(); return; }
    if ((n || 0) < 120) setTimeout(function () { boot((n || 0) + 1); }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(0); });
  else boot(0);
})();
