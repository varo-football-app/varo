/* VARO additions 4b: stable filter bar (all / live / favourites) */
;(function(){
if(window.__vf4b)return; window.__vf4b=1;
var FK='varo_favs', ST='all', TM=null, triedToday=false, lastView='';
function favs(){try{var o=JSON.parse(localStorage.getItem(FK)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
var STAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>';
var DOT='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>';
var cs=document.createElement('style');
cs.textContent=[
'#vfbar,#vfempty,#vf4bar{display:none!important}',
'#vfb{display:flex;gap:8px;padding:8px 12px 0;overflow-x:auto;scrollbar-width:none}',
'#vfb::-webkit-scrollbar{display:none}',
'#vfb button{white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid rgba(128,128,150,.22);border-radius:999px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:34px}',
'#vfb button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:800;box-shadow:none}',
'#vfb button svg{width:12px;height:12px;flex:none}',
'#main.vflive .m:not(.live){display:none!important}',
'#main.vffav .m.vfh{display:none!important}',
'#vf4msg{text-align:center;color:var(--mut);padding:30px 18px;font-size:14px;line-height:1.9}',
'#vf4msg button{margin-top:12px;background:var(--red);color:#fff;border:0;border-radius:999px;padding:9px 20px;font:inherit;font-weight:800;font-size:13.5px;display:inline-block}'
].join('');
document.head.appendChild(cs);

function buildBar(){
  var M=document.getElementById('main'); if(!M)return;
  var dbar=M.querySelector('.dbar'), bar=document.getElementById('vfb');
  if(!dbar){ if(bar)bar.remove(); return }
  if(!bar){
    bar=document.createElement('div'); bar.id='vfb';
    bar.innerHTML='<button type="button" data-vfb="all">كل المباريات</button>'
      +'<button type="button" data-vfb="live">'+DOT+' مباشر الآن</button>'
      +'<button type="button" data-vfb="fav">'+STAR+' المفضلة</button>';
  }
  if(bar.previousElementSibling!==dbar) dbar.insertAdjacentElement('afterend',bar);
  [].slice.call(bar.querySelectorAll('button')).forEach(function(b){
    b.classList.toggle('on',b.getAttribute('data-vfb')===ST);
  });
}

function markFavs(M,F){
  [].slice.call(M.querySelectorAll('.m')).forEach(function(el){
    var hit=[].slice.call(el.querySelectorAll('.t[data-t]')).some(function(t){return F[t.getAttribute('data-t')]});
    el.classList.toggle('vfh',!hit);
  });
}

function headers(M){
  [].slice.call(M.querySelectorAll('.lg')).forEach(function(h){
    var n=h.nextElementSibling, any=false;
    while(n&&!n.classList.contains('lg')){
      if(n.classList&&n.classList.contains('m')&&n.offsetParent!==null)any=true;
      n=n.nextElementSibling;
    }
    h.style.display=any?'':'none';
  });
}

function apply(){
  var M=document.getElementById('main'); if(!M)return;
  M.classList.toggle('vflive',ST==='live');
  M.classList.toggle('vffav',ST==='fav');
  if(ST==='fav')markFavs(M,favs());
  headers(M);
  var em=document.getElementById('vf4msg');
  var shown=0;
  if(ST!=='all'){
    shown=[].slice.call(M.querySelectorAll('.m')).filter(function(e){return e.offsetParent!==null}).length;
  }
  if(ST!=='all'&&!shown){
    if(!em){em=document.createElement('div'); em.id='vf4msg'}
    var want=(ST==='live'?'لا مباريات مباشرة الآن':'لا مباريات لفرقك المفضلة في هذا اليوم')
      +'<br><button type="button" data-vfb="all">عرض كل المباريات</button>';
    if(em.innerHTML!==want)em.innerHTML=want;
    if(em.parentNode!==M)M.appendChild(em);
    em.style.display='';
  }else if(em){ em.style.display='none' }
  return shown;
}

function todayFallback(){
  if(ST!=='live'||triedToday)return;
  var M=document.getElementById('main'); if(!M)return;
  var b=M.querySelector('.dbar button[data-day="0"]');
  if(b&&!b.classList.contains('on')){ triedToday=true; b.click(); setTimeout(render,700) }
}

function render(){ buildBar(); apply(); todayFallback() }
function kick(){ if(TM)return; TM=setTimeout(function(){TM=null;render()},120) }

document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-vfb]'):null; if(!t)return;
  var v=t.getAttribute('data-vfb');
  ST=(v==='all'||ST===v)?'all':v;
  if(v==='all')triedToday=false;
  render();
},true);

/* only reset the filter when the user actually leaves this view */
addEventListener('hashchange',function(){
  var h={}; try{h=JSON.parse(decodeURIComponent((location.hash||'').replace(/^#/,'')))}catch(e){}
  var view=h&&h.detail?('d'+h.detail.id):(h&&h.club?('c'+h.club.slug):(h&&h.tab?h.tab:''));
  if(view!==lastView){ lastView=view; if(ST!=='all'){ ST='all'; triedToday=false } }
  kick();
},true);
new MutationObserver(kick).observe(document.body,{childList:true,subtree:true});
setInterval(function(){ render() },700);
if(document.readyState!=='loading')render(); else document.addEventListener('DOMContentLoaded',render);
})();
