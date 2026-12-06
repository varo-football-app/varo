/* VARO additions 5: match info card, lineup gating, home tab label */
;(function(){
if(window.__vf5)return; window.__vf5=1;
function H(){try{return JSON.parse(decodeURIComponent((location.hash||'').replace(/^#/,'')))||{}}catch(e){return {}}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var HOME='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.6 10.6 12 3.7l8.4 6.9"/><path d="M5.8 9.7V20h12.4V9.7"/><path d="M9.9 20v-5.5h4.2V20"/></svg>';

function navRename(){
  var b=document.querySelector('nav button[data-tab="matches"]'); if(!b)return;
  if(b.dataset.vfr==='1')return;
  b.dataset.vfr='1';
  var svg=b.querySelector('svg');
  if(svg){ svg.outerHTML=HOME } else { b.insertAdjacentHTML('afterbegin',HOME) }
  var done=false;
  [].slice.call(b.childNodes).forEach(function(n){
    if(n.nodeType===3&&n.textContent.trim()){ n.textContent='الرئيسية'; done=true }
  });
  if(!done){ var sp=b.querySelector('span'); if(sp)sp.textContent='الرئيسية'; else b.insertAdjacentHTML('beforeend','<span>الرئيسية</span>') }
}

/* ---------- match page: lineup gating + info card ---------- */
var INFO={}, BUSY={};
function isEspnSlug(s){return /^[a-z]{2,4}\.\d+$/.test(s||'')}

function fixLineup(M){
  var em=[].slice.call(M.querySelectorAll('.empty')).filter(function(e){return /الأكثر مشاركة|typical|أساسيًا/.test(e.textContent||'')})[0];
  if(!em)return;
  em.textContent='التشكيل لم يُعلن بعد';
  var n=em.nextElementSibling;
  while(n){
    var isTbl=n.classList.contains('tbl');
    var isFormHead=n.classList.contains('lg')&&/آخر\s*5/.test(n.textContent||'');
    if(isTbl||isFormHead){
      var nx=n.nextElementSibling;
      n.remove();
      n=nx;
      continue;
    }
    break;
  }
}

function card(rows){
  var html=rows.map(function(r){
    return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px">'
      +'<span style="opacity:.65">'+esc(r[0])+'</span><span style="font-weight:600;text-align:left">'+esc(r[1])+'</span></div>';
  }).join('');
  return '<div class="hh" style="margin-top:14px"><b>بيانات المباراة</b></div><div style="padding:0 12px"><div style="background:var(--card);border-radius:12px;padding:4px 12px">'+html+'</div></div>';
}

function infoCard(){
  var M=document.getElementById('main'); if(!M)return;
  var h=H(); var d=h&&h.detail; if(!d||!d.id)return;
  if(document.getElementById('vf5info'))return;
  var sc=M.querySelector('.m'); if(!sc)return;
  var key=d.slug+'|'+d.id;
  var draw=function(rows){
    if(!rows||!rows.length)return;
    if(document.getElementById('vf5info'))return;
    var wrap=document.createElement('div'); wrap.id='vf5info';
    wrap.innerHTML=card(rows);
    var sc2=M.querySelector('.m');
    if(sc2)sc2.insertAdjacentElement('afterend',wrap); else M.appendChild(wrap);
  };
  if(INFO[key]){ draw(INFO[key]); return }
  if(!isEspnSlug(d.slug))return;
  if(BUSY[key])return; BUSY[key]=1;
  fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+d.slug+'/summary?event='+encodeURIComponent(d.id))
    .then(function(r){return r.ok?r.json():null})
    .then(function(j){
      BUSY[key]=0;
      if(!j)return;
      var rows=[];
      var comp=(j.header&&j.header.competitions&&j.header.competitions[0])||null;
      var dt=comp&&comp.date;
      if(dt){
        try{
          rows.push(['الميعاد',new Date(dt).toLocaleString('ar-EG',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',timeZone:'Africa/Cairo'})]);
        }catch(e){}
      }
      var lgName=(j.header&&j.header.league&&j.header.league.name)||(comp&&comp.altGameNote)||'';
      if(lgName)rows.push(['البطولة',lgName]);
      var venue=(j.gameInfo&&j.gameInfo.venue&&j.gameInfo.venue.fullName)||(comp&&comp.venue&&comp.venue.fullName)||'';
      rows.push(['الملعب',venue||'غير متاح']);
      rows.push(['القناة الناقلة','غير متاح']);
      INFO[key]=rows; draw(rows);
    })
    .catch(function(){ BUSY[key]=0 });
}

function run(){
  navRename();
  var M=document.getElementById('main'); if(!M)return;
  var h=H();
  if(h&&h.detail){ fixLineup(M); infoCard() }
}
var T=null;
function kick(){ if(T)return; T=setTimeout(function(){T=null;run()},140) }
new MutationObserver(kick).observe(document.body,{childList:true,subtree:true});
addEventListener('hashchange',kick,true);
setInterval(run,700);
if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();
