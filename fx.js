(function(){
var st=document.createElement('style');
st.textContent='@keyframes fup{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}#main.fx>*{animation:fup .17s ease-out both!important}#main.fx>*:nth-child(n){animation-delay:0s!important}html,body{-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}nav button,.m,.chip,.news,[data-n],[data-m]{touch-action:manipulation}#main{will-change:transform}'+'.dbar{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 12px 4px}.dbar .chip{background:var(--card)!important;color:var(--mut)!important;border-radius:999px;min-height:44px;padding:0 4px;font-size:13.5px;font-weight:600;box-shadow:none!important;display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;white-space:nowrap}.dbar .chip.on{background:var(--red)!important;color:#fff!important;font-weight:800;box-shadow:0 3px 12px rgba(216,35,42,.45)!important}.dbar .dpl{position:relative;overflow:hidden}.dbar .dpl:before{content:"";width:15px;height:15px;flex:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Crect x=%273%27 y=%275%27 width=%2718%27 height=%2716%27 rx=%273%27/%3E%3Cpath d=%27M8 3v4M16 3v4M3 10h18%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Crect x=%273%27 y=%275%27 width=%2718%27 height=%2716%27 rx=%273%27/%3E%3Cpath d=%27M8 3v4M16 3v4M3 10h18%27/%3E%3C/svg%3E") center/contain no-repeat}.dbar .dpl input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0;font-size:16px}.dsel{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 12px 0;padding:11px 14px;border-radius:18px;background:linear-gradient(135deg,rgba(216,35,42,.28),rgba(216,35,42,.07));border:1px solid rgba(216,35,42,.55);box-shadow:0 6px 18px rgba(216,35,42,.18)}.dsel small{display:block;font-size:11px;font-weight:600;color:var(--red);letter-spacing:.2px}.dsel b{display:block;font-size:17px;font-weight:800;margin-top:2px}.dsel button{border:0;border-radius:999px;background:var(--red);color:#fff;font:inherit;font-size:13px;font-weight:800;padding:8px 16px;box-shadow:0 3px 10px rgba(216,35,42,.4)}';
document.head.appendChild(st);
var M=document.getElementById('main');if(!M)return;
var dir=0,dt=0,forced=0,want='',wt=0,S={};
function cur(){var b=document.querySelector('nav button.on');return b&&b.dataset.tab}
function setDir(d){dir=d;dt=Date.now()}
var FW='[data-m],[data-n],[data-t],[data-p],[data-lg],[data-grp]';
document.addEventListener('click',function(e){
var t=e.target;if(!t.closest)return;
var nb=t.closest('nav button[data-tab]');
if(nb){var c=cur();if(c===nb.dataset.tab){scrollTo({top:0,behavior:'smooth'});want='';return}if(c)S[c]=scrollY;want=nb.dataset.tab;wt=Date.now();dir=0;return}
if(t.closest('[data-back]')){if(!forced)setDir(1);return}
if(t.closest(FW))setDir(-1)
},true);
addEventListener('popstate',function(){setDir(1)},true);
new MutationObserver(function(){
if(dir&&Date.now()-dt<700){var d=dir;dir=0;try{M.animate([{transform:'translateX('+d*26+'px)',opacity:.55},{transform:'none',opacity:1}],{duration:200,easing:'cubic-bezier(.22,.8,.3,1)'})}catch(e){}}
if(want&&Date.now()-wt<1600){var y=S[want]||0,w=want;requestAnimationFrame(function(){if(cur()===w&&Math.abs(scrollY-y)>2)scrollTo(0,y)})}
}).observe(M,{childList:true});
setInterval(function(){if(want&&Date.now()-wt>1700)want=''},1000);
// swipe to go back on inner screens, screen follows the finger
var gx=0,gy=0,gm=0,gok=0,gdx=0;
function hs(el){for(;el&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+2){var o=getComputedStyle(el).overflowX;if(o==='auto'||o==='scroll')return 1}}return 0}
document.addEventListener('touchstart',function(e){gm=0;gok=0;if(e.touches.length!==1||!M.querySelector('[data-back]')||document.querySelector('.dd.open,#spl'))return;if(e.target.closest('input,textarea,select,.leaflet-container,.pitch,#ov')||hs(e.target))return;gx=e.touches[0].clientX;gy=e.touches[0].clientY;gdx=0;gok=1},{passive:true});
document.addEventListener('touchmove',function(e){if(!gok)return;var dx=e.touches[0].clientX-gx,dy=e.touches[0].clientY-gy;
if(!gm){if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.6){gm=1;M.style.transition='none'}else{if(Math.abs(dy)>14)gok=0;return}}
if(e.cancelable)e.preventDefault();gdx=dx;M.style.transform='translateX('+dx*.9+'px)';M.style.opacity=1-Math.min(Math.abs(dx)/420,.5)},{passive:false});
function clr(){M.style.transition='';M.style.transform='';M.style.opacity=''}
document.addEventListener('touchend',function(){if(!gm)return;gm=0;gok=0;var dx=gdx;
if(Math.abs(dx)>90){M.style.transition='transform .13s ease-in,opacity .13s';M.style.transform='translateX('+(dx>0?'55%':'-55%')+')';M.style.opacity='0';
setTimeout(function(){clr();var b=M.querySelector('[data-back]');if(b){forced=1;setDir(dx>0?-1:1);try{b.click()}finally{forced=0}}},130)}
else{M.style.transition='transform .18s ease-out,opacity .18s';M.style.transform='none';M.style.opacity='1';setTimeout(clr,200)}},{passive:true});
document.addEventListener('touchcancel',function(){if(gm){gm=0;clr()}},{passive:true});
})();
