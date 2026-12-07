/* VARO additions 6: stable filter bar, home tab icon, match info, lineup gating */
;(function(){
if(window.__vf6)return; window.__vf6=1;
var FK='varo_favs', ST='all', triedToday=false, lastView=null, T=null, LASTINS=0;
function favs(){try{var o=JSON.parse(localStorage.getItem(FK)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
function hash(){try{return JSON.parse(decodeURIComponent((location.hash||'').replace(/^#/,'')))||{}}catch(e){return {}}}
function viewKey(h){ if(!h)return ''; if(h.detail)return 'd'+h.detail.id; if(h.club)return 'c'+h.club.slug; return h.tab||'' }
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var STAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>';
var DOT='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>';
var HOME='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.6 10.6 12 3.7l8.4 6.9"/><path d="M5.8 9.7V20h12.4V9.7"/><path d="M9.9 20v-5.5h4.2V20"/></svg>';

/* stop legacy churn loops: identical decoding writes, hidden legacy bar rebuilds */
try{
  var DD=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'decoding');
  if(DD&&DD.set){ Object.defineProperty(HTMLImageElement.prototype,'decoding',{configurable:true,get:DD.get,set:function(v){ if(this.getAttribute('decoding')===String(v))return; return DD.set.call(this,v) }}); }
}catch(e){}
try{
  var IH=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  if(IH&&IH.set){ Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:IH.get,set:function(v){ var id=this.id; if(id==='vfbar'||id==='vfempty')return; return IH.set.call(this,v) }}); }
}catch(e){}
try{
  var IAE=Element.prototype.insertAdjacentElement;
  if(IAE){ Element.prototype.insertAdjacentElement=function(pos,el){ if(el&&el.id==='vfbar')return null; return IAE.call(this,pos,el) }; }
}catch(e){}

var st=document.createElement('style'); st.id='vf6css';
st.textContent=[
'#vfbar,#vfempty,#vf4bar{display:none!important}',
'#vfb{display:flex;gap:8px;padding:8px 12px 0;overflow-x:auto;scrollbar-width:none}',
'#vfb::-webkit-scrollbar{display:none}',
'#vfb button{white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid rgba(128,128,150,.22);border-radius:999px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:34px}',
'#vfb button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:800;box-shadow:none}',
'#vfb button svg{width:12px;height:12px;flex:none}',
'#main.vflive .m:not(.live){display:none!important}',
'#main.vflive .lg{display:none!important}',
'#main.vffav .m.vfh{display:none!important}',
'#main.vfsingle .hs.hmr{overflow-x:hidden!important;scroll-snap-type:none!important;touch-action:pan-y!important;justify-content:center}',
'#main.vfsingle .hs.hmr>*{scroll-snap-align:none!important}',
'#vf6msg{text-align:center;color:var(--mut);padding:30px 18px;font-size:14px;line-height:1.9}',
'#vf6msg button{margin-top:12px;background:var(--red);color:#fff;border:0;border-radius:999px;padding:9px 20px;font:inherit;font-weight:800;font-size:13.5px;display:inline-block}'
].join('');
document.head.appendChild(st);

function buildBar(){
  var M=document.getElementById('main'); if(!M)return;
  var dbar=M.querySelector('.dbar'), bar=document.getElementById('vfb');
  if(!dbar){ if(bar)bar.remove(); return }
  if(!bar){
    bar=document.createElement('div'); bar.id='vfb';
    bar.innerHTML='<button type="button" data-vfb="all">كل المباريات</button><button type="button" data-vfb="live">'+DOT+' مباشر الآن</button><button type="button" data-vfb="fav">'+STAR+' المفضلة</button>';
  }
  if(bar.previousElementSibling!==dbar && Date.now()-LASTINS>800){ dbar.insertAdjacentElement('afterend',bar); LASTINS=Date.now() }
  var bs=bar.querySelectorAll('button');
  for(var i=0;i<bs.length;i++){
    var want=bs[i].getAttribute('data-vfb')===ST;
    if(bs[i].classList.contains('on')!==want) bs[i].classList.toggle('on',want);
  }
}

function markFavs(M,F){
  var ms=M.querySelectorAll('.m');
  for(var i=0;i<ms.length;i++){
    var el=ms[i], hit=false, ts=el.querySelectorAll('.t[data-t]');
    for(var j=0;j<ts.length;j++){ if(F[ts[j].getAttribute('data-t')]){hit=true;break} }
    if(el.classList.contains('vfh')===hit) el.classList.toggle('vfh',!hit);
  }
}

function setCls(el,name,on){ if(el.classList.contains(name)!==on) el.classList.toggle(name,on) }

function apply(){
  var M=document.getElementById('main'); if(!M)return 0;
  setCls(M,'vflive',ST==='live'); setCls(M,'vffav',ST==='fav');
  if(ST==='fav')markFavs(M,favs());
  var row=M.querySelector('.hs.hmr');
  if(row){
    var rm=row.querySelectorAll('.m'), rn=0, k, q;
    for(k=0;k<rm.length;k++){ if(getComputedStyle(rm[k]).display!=='none')rn++ }
    var lock=rn<=1;
    if(M.classList.contains('vfsingle')!==lock) M.classList.toggle('vfsingle',lock);
    var kids=row.children;
    for(k=0;k<kids.length;k++){
      var el=kids[k], has=false;
      var sub=(el.classList&&el.classList.contains('m'))?[el]:el.querySelectorAll('.m');
      for(q=0;q<sub.length;q++){ if(getComputedStyle(sub[q]).display!=='none'){ has=true; break } }
      var want=(lock&&!has)?'none':'';
      if(el.style.display!==want) el.style.display=want;
    }
  }
  var wrap=M.querySelector('.hgrp')?M.querySelector('.hgrp').parentElement:null, anyLive=false;
  if(wrap){
    var grps=wrap.querySelectorAll('.hgrp');
    for(var gi=0;gi<grps.length;gi++){
      var gr=grps[gi], cs=gr.querySelectorAll('.m'), has=false;
      for(var ci=0;ci<cs.length;ci++){ if(getComputedStyle(cs[ci]).display!=='none'){ has=true; break } }
      if(has)anyLive=true;
      var gw=(ST==='live'&&!has)?'none':'';
      if(gr.style.display!==gw)gr.style.display=gw;
    }
    var sl=wrap.querySelector('.hh a[data-seeall]');
    var sw2=(ST==='live')?'none':'';
    if(sl&&sl.style.display!==sw2)sl.style.display=sw2;
    var ww=(ST==='live'&&!anyLive)?'none':'';
    if(wrap.style.display!==ww)wrap.style.display=ww;
  }
  var em=document.getElementById('vf6msg'), shown=0;
  if(ST!=='all'){
    var ms=M.querySelectorAll('.m');
    for(var i=0;i<ms.length;i++){ if(ms[i].offsetParent!==null)shown++ }
  }
  if(ST!=='all'&&!shown){
    if(!em){ em=document.createElement('div'); em.id='vf6msg' }
    var want=(ST==='live'?'لا مباريات مباشرة الآن':'لا مباريات لفرقك المفضلة في هذا اليوم')+'<br><button type="button" data-vfb="all">عرض كل المباريات</button>';
    if(em.innerHTML!==want)em.innerHTML=want;
    if(em.parentNode!==M){ if(wrap&&wrap.parentNode===M)M.insertBefore(em,wrap.nextSibling); else M.appendChild(em) }
    if(em.style.display==='none')em.style.display='';
  }else if(em&&em.style.display!=='none'){ em.style.display='none' }
  return shown;
}

function todayFallback(){
  if(ST!=='live'||triedToday)return;
  var M=document.getElementById('main'); if(!M)return;
  var b=M.querySelector('.dbar button[data-day="0"]');
  if(b&&!b.classList.contains('on')){ triedToday=true; b.click(); setTimeout(sync,600) }
}

function navRename(){
  var b=document.querySelector('nav button[data-tab="matches"]'); if(!b)return;
  var svgs=b.querySelectorAll('svg');
  var ok=svgs.length===1&&(svgs[0].innerHTML||'').indexOf('M3.6 10.6')>=0&&b.textContent.trim()==='الرئيسية';
  if(ok)return;
  for(var i=1;i<svgs.length;i++)svgs[i].remove();
  var s0=b.querySelector('svg');
  if(s0){ s0.outerHTML=HOME } else { b.insertAdjacentHTML('afterbegin',HOME) }
  var done=false;
  for(var k=0;k<b.childNodes.length;k++){
    var n=b.childNodes[k];
    if(n.nodeType===3&&n.textContent.trim()){ n.textContent='الرئيسية'; done=true }
  }
  if(!done){ var sp=b.querySelector('span'); if(sp)sp.textContent='الرئيسية'; else b.insertAdjacentHTML('beforeend','<span>الرئيسية</span>') }
}

var INFO={}, BUSY={};
function fixLineup(M){
  var es=M.querySelectorAll('.empty'), em=null;
  for(var i=0;i<es.length;i++){ if(/الأكثر مشاركة|أساسيًا/.test(es[i].textContent||'')){em=es[i];break} }
  if(!em)return;
  em.textContent='التشكيل لم يُعلن بعد';
  var n=em.nextElementSibling;
  while(n){
    var isTbl=n.classList.contains('tbl');
    var isFormHead=n.classList.contains('lg')&&/آخر\s*5/.test(n.textContent||'');
    if(isTbl||isFormHead){ var nx=n.nextElementSibling; n.remove(); n=nx; continue }
    break;
  }
}

function infoCard(){
  var M=document.getElementById('main'); if(!M)return;
  var h=hash(), d=h&&h.detail; if(!d||!d.id)return;
  if(document.getElementById('vf6info'))return;
  var key=d.slug+'|'+d.id;
  var draw=function(rows){
    if(!rows||!rows.length)return;
    if(document.getElementById('vf6info'))return;
    var M2=document.getElementById('main'); if(!M2)return;
    var sc=M2.querySelector('.m');
    var wrap=document.createElement('div'); wrap.id='vf6info';
    wrap.innerHTML='<div class="hh" style="margin-top:14px"><b>بيانات المباراة</b></div><div style="padding:0 12px"><div style="background:var(--card);border-radius:12px;padding:4px 12px">'
      +rows.map(function(r){return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px"><span style="opacity:.65">'+esc(r[0])+'</span><span style="font-weight:600;text-align:left">'+esc(r[1])+'</span></div>'}).join('')
      +'</div></div>';
    if(sc)sc.insertAdjacentElement('afterend',wrap); else M2.appendChild(wrap);
  };
  if(INFO[key]){ draw(INFO[key]); return }
  if(!/^[a-z]{2,4}\.\d+$/.test(d.slug||''))return;
  if(BUSY[key])return; BUSY[key]=1;
  fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+d.slug+'/summary?event='+encodeURIComponent(d.id))
    .then(function(r){return r.ok?r.json():null})
    .then(function(j){
      BUSY[key]=0; if(!j)return;
      var rows=[];
      var comp=(j.header&&j.header.competitions&&j.header.competitions[0])||null;
      if(comp&&comp.date){ try{ rows.push(['الميعاد',new Date(comp.date).toLocaleString('ar-EG',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',timeZone:'Africa/Cairo'})]) }catch(e){} }
      var lg=(j.header&&j.header.league&&j.header.league.name)||'';
      if(lg)rows.push(['البطولة',lg]);
      var venue=(j.gameInfo&&j.gameInfo.venue&&j.gameInfo.venue.fullName)||(comp&&comp.venue&&comp.venue.fullName)||'';
      rows.push(['الملعب',venue||'غير متاح']);
      rows.push(['القناة الناقلة','غير متاح']);
      INFO[key]=rows; draw(rows);
    })
    .catch(function(){ BUSY[key]=0 });
}

function sync(){
  navRename(); buildBar(); apply();
  var M=document.getElementById('main'); if(!M)return;
  var h=hash();
  if(h&&h.detail){ fixLineup(M); infoCard() }
}
function kick(){ if(T)return; T=setTimeout(function(){ T=null; sync() },160) }

document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-vfb]'):null; if(!t)return;
  var v=t.getAttribute('data-vfb');
  ST=(v==='all'||ST===v)?'all':v;
  if(v==='all')triedToday=false;
  buildBar(); apply(); todayFallback();
},true);

addEventListener('hashchange',function(){
  var h=hash(), v=viewKey(h);
  if(lastView!==null&&v!==lastView){ if(ST!=='all'){ ST='all'; triedToday=false } }
  lastView=v;
  kick();
},true);

function watch(){
  var M=document.getElementById('main'); if(!M||M.__vf6w)return;
  M.__vf6w=1;
  new MutationObserver(kick).observe(M,{childList:true,subtree:true});
}
var tries=0;
function boot(){ watch(); sync(); if(!document.getElementById('main')&&tries++<20)setTimeout(boot,500) }
if(document.readyState!=='loading')boot(); else document.addEventListener('DOMContentLoaded',boot);
})();

/* VARO: matches/live screen — Facebook follow bar, and the footer follow block hidden (same as the tournaments screen) */
;(function(){
if(window.__vfbf)return; window.__vfbf=1;
var FB='https://www.facebook.com/profile.php?id=61596525194911';
var IC_FB='<svg class="fbg" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>';
var IC_CH='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
function mk(){var a=document.createElement('a');a.className='lt-fw';a.href=FB;a.target='_blank';a.rel='noopener noreferrer';a.innerHTML=IC_FB+'<span><b>تابع ڤارو على فيسبوك</b><i>أخبار ونتائج كل يوم على صفحتنا</i></span><em>'+IC_CH+'</em>';return a}
function tabNow(){var b=document.querySelector('nav button.on');return b?b.getAttribute('data-tab'):''}
function style(){if(document.getElementById('vf-fb'))return;var s=document.createElement('style');s.id='vf-fb';s.textContent='body.vf-match .ft{display:none}';document.head.appendChild(s)}
function ensure(){
  var m=document.getElementById('main'); if(!m)return;
  var isM=tabNow()==='matches';
  document.body.classList.toggle('vf-match',isM);
  if(!isM)return;
  if(m.querySelector('.lt-fw'))return;
  if(!m.querySelector('#list'))return;
  m.appendChild(mk());
}
function boot(){style();var m=document.getElementById('main');if(!m)return;new MutationObserver(function(){try{ensure()}catch(e){}}).observe(m,{childList:true});ensure()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
