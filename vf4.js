/* VARO additions 4: clear filter bar (all / live / favourites) with a way back */
;(function(){
if(window.__vf4)return; window.__vf4=1;
var FK='varo_favs', ST='all', TM=null, triedToday=false;
function favs(){try{var o=JSON.parse(localStorage.getItem(FK)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
var STAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>';
var DOT='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>';
var cs=document.createElement('style');
cs.textContent=[
'#vfbar{display:none!important}',
'#vfempty{display:none!important}',
'#vf4bar{display:flex;gap:8px;padding:8px 12px 0;overflow-x:auto;scrollbar-width:none}',
'#vf4bar::-webkit-scrollbar{display:none}',
'#vf4bar button{white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid rgba(128,128,150,.22);border-radius:999px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:34px}',
'#vf4bar button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:800;box-shadow:none}',
'#vf4bar button svg{width:12px;height:12px;flex:none}',
'#vf4msg{text-align:center;color:var(--mut);padding:30px 18px;font-size:14px;line-height:1.9}',
'#vf4msg button{margin-top:12px;background:var(--red);color:#fff;border:0;border-radius:999px;padding:9px 20px;font:inherit;font-weight:800;font-size:13.5px;display:inline-block}'
].join('');
document.head.appendChild(cs);

function buildBar(){
  var M=document.getElementById('main'); if(!M)return;
  var dbar=M.querySelector('.dbar'), bar=document.getElementById('vf4bar');
  if(!dbar){ if(bar)bar.remove(); ST='all'; return }
  if(!bar){ bar=document.createElement('div'); bar.id='vf4bar' }
  if(bar.previousElementSibling!==dbar) dbar.insertAdjacentElement('afterend',bar);
  var h='<button type="button" data-vf4="all" class="'+(ST==='all'?'on':'')+'">كل المباريات</button>'
      +'<button type="button" data-vf4="live" class="'+(ST==='live'?'on':'')+'">'+DOT+' مباشر الآن</button>'
      +'<button type="button" data-vf4="fav" class="'+(ST==='fav'?'on':'')+'">'+STAR+' المفضلة</button>';
  if(bar.innerHTML!==h) bar.innerHTML=h;
}

function isLive(el){
  if(el.classList.contains('live'))return true;
  var st=el.querySelector('.st');
  return /مباشر|جارية الآن/.test(st?(st.textContent||''):'');
}

function apply(){
  var M=document.getElementById('main'); if(!M)return 0;
  var F=favs(), nodes=[].slice.call(M.querySelectorAll('.m')), shown=0;
  nodes.forEach(function(el){
    var vis=true;
    if(ST==='live') vis=isLive(el);
    else if(ST==='fav') vis=[].slice.call(el.querySelectorAll('.t[data-t]')).some(function(t){return F[t.getAttribute('data-t')]});
    el.style.display=vis?'':'none';
    if(vis)shown++;
  });
  [].slice.call(M.querySelectorAll('.lg')).forEach(function(h){
    var n=h.nextElementSibling, any=false;
    while(n&&!n.classList.contains('lg')){
      if(n.classList&&n.classList.contains('m')&&n.style.display!=='none')any=true;
      n=n.nextElementSibling;
    }
    h.style.display=any?'':'none';
  });
  var em=document.getElementById('vf4msg');
  if(ST!=='all'&&!shown){
    if(!em){em=document.createElement('div'); em.id='vf4msg'}
    em.innerHTML=(ST==='live'?'لا مباريات مباشرة الآن':'لا مباريات لفرقك المفضلة في هذا اليوم')
      +'<br><button type="button" data-vf4="all">عرض كل المباريات</button>';
    if(!em.parentNode)M.appendChild(em);
    em.style.display='';
  }else if(em)em.style.display='none';
  return shown;
}

function todayFallback(){
  if(ST!=='live'||triedToday)return;
  var M=document.getElementById('main'); if(!M)return;
  var b=M.querySelector('.dbar button[data-day="0"]');
  if(b&&!b.classList.contains('on')){ triedToday=true; b.click(); setTimeout(render,700) }
}

function render(){ buildBar(); apply(); todayFallback() }
function run(){ if(TM)return; TM=setTimeout(function(){TM=null;render()},120) }
setInterval(render,600);

document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-vf4]'):null; if(!t)return;
  var v=t.getAttribute('data-vf4');
  ST=(v==='all'||ST===v)?'all':v;
  if(v==='all')triedToday=false;
  buildBar(); apply(); todayFallback();
},true);

addEventListener('hashchange',function(){ ST='all'; triedToday=false; run() },true);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();
