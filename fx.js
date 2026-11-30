(function(){
var st=document.createElement('style');
st.textContent='@keyframes fup{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}#main.fx>*{animation:fup .17s ease-out both!important}#main.fx>*:nth-child(n){animation-delay:0s!important}html,body{-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}nav button,.m,.chip,.news,[data-n],[data-m]{touch-action:manipulation}#main{will-change:transform}'+'.dbar{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 12px 4px}.dbar .chip{background:var(--card)!important;color:var(--mut)!important;border-radius:999px;min-height:44px;padding:0 4px;font-size:13.5px;font-weight:600;box-shadow:none!important;display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;white-space:nowrap}.dbar .chip.on{box-shadow:none!important;background:var(--red)!important;color:#fff!important;font-weight:800}.dbar .dpl{position:relative;overflow:hidden}.dbar .dpl:before{content:"";width:15px;height:15px;flex:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Crect x=%273%27 y=%275%27 width=%2718%27 height=%2716%27 rx=%273%27/%3E%3Cpath d=%27M8 3v4M16 3v4M3 10h18%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Crect x=%273%27 y=%275%27 width=%2718%27 height=%2716%27 rx=%273%27/%3E%3Cpath d=%27M8 3v4M16 3v4M3 10h18%27/%3E%3C/svg%3E") center/contain no-repeat}.dbar .dpl input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0;font-size:16px}.dsel{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 12px 0;padding:11px 14px;border-radius:18px;background:linear-gradient(135deg,rgba(216,35,42,.28),rgba(216,35,42,.07));border:1px solid rgba(216,35,42,.55)}.dsel small{display:block;font-size:11px;font-weight:600;color:var(--red);letter-spacing:.2px}.dsel b{display:block;font-size:17px;font-weight:800;margin-top:2px}.dsel button{border:0;border-radius:999px;background:var(--red);color:#fff;font:inherit;font-size:13px;font-weight:800;padding:8px 16px;box-shadow:0 3px 10px rgba(216,35,42,.4)}';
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

;(function(){
var cs=document.createElement('style');
cs.textContent=`
.cal-bd{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9998;opacity:0;transition:opacity .22s ease}
.cal-bd.on{opacity:1}
.cal-sh{position:fixed;left:50%;bottom:0;width:min(100%,440px);z-index:9999;background:var(--card);color:var(--tx);border-radius:26px 26px 0 0;padding:10px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.45);transform:translate(-50%,105%);transition:transform .28s cubic-bezier(.2,.8,.2,1);direction:rtl;font-family:inherit}
.cal-sh.on{transform:translate(-50%,0)}
.cal-gr{width:42px;height:4px;border-radius:4px;background:var(--mut);opacity:.5;margin:2px auto 12px}
.cal-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.cal-hd b{font-size:17px;font-weight:800}
.cal-hd small{display:block;color:var(--red);font-size:11px;font-weight:700;margin-bottom:2px}
.cal-ar{display:flex;gap:8px}
.cal-ar button{width:38px;height:38px;border-radius:50%;border:0;background:var(--bg);color:var(--tx);font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}
.cal-wk,.cal-dy{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
.cal-wk span{font-size:11.5px;color:var(--mut);padding:6px 0;font-weight:700}
.cal-dy button{display:flex!important;align-items:center;justify-content:center;text-align:center;line-height:1!important;text-indent:0!important;letter-spacing:0!important;padding:0!important;box-sizing:border-box;height:44px;margin:2px auto;width:44px;border:0;border-radius:50%;background:transparent;color:var(--tx);font-size:15px;font-weight:600;font-family:inherit;padding:0;position:relative}
.cal-dy button.td{box-shadow:inset 0 0 0 1.5px var(--red);color:var(--red)}.cal-dy button span{display:block;width:100%;text-align:center;line-height:1;transform:translateY(1px)}
.cal-dy button.sl{background:var(--red);color:#fff;font-weight:800}
.cal-dy i{display:block;width:44px;height:44px}
.cal-ft{display:flex;gap:10px;margin-top:10px}
.cal-ft button{flex:1;min-height:46px;border-radius:23px;border:0;font-size:14.5px;font-weight:800;font-family:inherit}
.cal-t{background:var(--red);color:#fff}
.cal-c{background:var(--bg);color:var(--mut)}
`;
document.head.appendChild(cs);
var LC=function(){try{return typeof LOC!=='undefined'?LOC:'ar-EG'}catch(e){return 'ar-EG'}};
var en=function(){return /^en/.test(LC())};
function pad(n){return (n<10?'0':'')+n}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var bd,sh,vy,vm,selS;
function close(){if(!sh)return;bd.classList.remove('on');sh.classList.remove('on');var a=bd,b=sh;bd=sh=null;setTimeout(function(){a.remove();b.remove()},300)}
function pick(s){var i=document.getElementById('dpk');if(i){i.value=s;i.dispatchEvent(new Event('change',{bubbles:true}))}close()}
function draw(){
 var L=LC(),first=new Date(vy,vm,1,12),days=new Date(vy,vm+1,0).getDate();
 var off=(first.getDay()+1)%7; // week starts Saturday
 var mn=new Date(vy,vm,1,12).toLocaleDateString(L,{month:'long',year:'numeric'});
 var wk='';for(var k=0;k<7;k++){var d=new Date(2026,10,28+k,12);wk+='<span>'+d.toLocaleDateString(L,{weekday:'short'})+'</span>'}
 var t=ymd(new Date()),g='';
 for(var q=0;q<off;q++)g+='<i></i>';
 for(var n=1;n<=days;n++){var s=vy+'-'+pad(vm+1)+'-'+pad(n);g+='<button data-cd="'+s+'" class="'+(s===t?'td ':'')+(s===selS?'sl':'')+'"><span>'+n.toLocaleString(L)+'</span></button>'}
 sh.innerHTML='<div class="cal-gr"></div><div class="cal-hd"><div><small>'+(en()?'Select date':'اختيار تاريخ')+'</small><b>'+mn+'</b></div><div class="cal-ar"><button data-cm="1" aria-label="next">\u2039</button><button data-cm="-1" aria-label="prev">\u203A</button></div></div><div class="cal-wk">'+wk+'</div><div class="cal-dy">'+g+'</div><div class="cal-ft"><button class="cal-t" data-ct="1">'+(en()?'Today':'اليوم')+'</button><button class="cal-c" data-cx="1">'+(en()?'Close':'إغلاق')+'</button></div>';
}
function open(){
 if(sh)return;var i=document.getElementById('dpk'),v=(i&&i.value)||ymd(new Date()),p=v.split('-');
 selS=v;vy=+p[0];vm=+p[1]-1;
 bd=document.createElement('div');bd.className='cal-bd';sh=document.createElement('div');sh.className='cal-sh';
 document.body.appendChild(bd);document.body.appendChild(sh);draw();
 requestAnimationFrame(function(){requestAnimationFrame(function(){if(bd){bd.classList.add('on');sh.classList.add('on')}})});
 bd.addEventListener('click',close);
 sh.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.cd)pick(b.dataset.cd);
  else if(b.dataset.cm){vm+=+b.dataset.cm;if(vm>11){vm=0;vy++}if(vm<0){vm=11;vy--}draw()}
  else if(b.dataset.ct)pick(ymd(new Date()));
  else if(b.dataset.cx)close()});
}
document.addEventListener('click',function(e){var t=e.target;if(t.closest&&(t.closest('.dpl')||t.id==='dpk')){e.preventDefault();e.stopPropagation();open()}},true);
})();

;(function(){
var EP='https://egypl-api.azurewebsites.net/',LIB='https://library.egyptianproleague.com/',CF={'egy.lc':[3,1673],'egy.1':[1,1667]};
var tm=null,dc={};
function dm(cp,iso,n){var k=cp+iso,c=dc[k];if(c&&Date.now()-c.t<8000)return c.p;var p=fetch(EP+'Auth/'+cp+'/matches/'+iso).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).catch(function(e){if((n||0)<2){return new Promise(function(r){setTimeout(r,700)}).then(function(){delete dc[k];return dm(cp,iso,(n||0)+1)})}throw e});dc[k]={t:Date.now(),p:p};return p}
function pre(){try{teams();var n=Date.now();[0,1,-1].forEach(function(d){var x=new Date(n+d*864e5+72e5);var i=x.getUTCFullYear()+'-'+String(x.getUTCMonth()+1).padStart(2,'0')+'-'+String(x.getUTCDate()).padStart(2,'0');dm(3,i);dm(1,i)})}catch(e){}}
pre();
function teams(){return tm||(tm=fetch(EP+'Teams?PageSize=40').then(function(r){return r.json()}).then(function(j){var m={};(j.items||[]).forEach(function(t){m[t.externalId]=t.logo?LIB+t.logo:''});return m}).catch(function(){tm=null;return {}}))}
function mins(h,now){var st=h.currentMatchStatus||{},id=st.matchStatusId,t=Date.parse((st.startAt||'')+'Z');if(!t)return '';var d=Math.max(0,Math.floor((now-t)/6e4));if(id===3)return Math.min(d+1,45)+"'";if(id===5)return (45+Math.min(d+1,45))+"'";if(id===4)return 'HT';return ''}
function norm(e,lg,logos,now){
 var st=e.currentMatchStatus||{},ind=st.matchStatusIndicatorId,status=ind===3?'finished':ind===2?'live':'upcoming';
 var played=status!=='upcoming'&&e.homeScore!=null;
 var hp=e.homePenaltyScore,ap=e.awayPenaltyScore;
 return {id:'epl'+e.id,league:lg,date:e.date+'Z',status:status,clock:status==='live'?mins(e,now):'',detail:st.matchStatusName||'',
  home:{name:e.homeTeamName,logo:logos[e.homeTeamId]||'',score:played?Number(e.homeScore):null,id:e.homeTeamId,so:hp!=null&&ap!=null?Number(hp):null},
  away:{name:e.awayTeamName,logo:logos[e.awayTeamId]||'',score:played?Number(e.awayScore):null,id:e.awayTeamId,so:hp!=null&&ap!=null?Number(ap):null},goals:[]};
}
window.VX={};
VX.m=async function(s,q){
 var cf=CF[s];if(!cf||!q)return null;
 try{
  var d=String(q),iso=d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6,8);
  var rs=await Promise.all([dm(cf[0],iso),teams()]);
  var now=Date.now();
  return sortMatches((rs[0]||[]).filter(function(e){return !e.championshipId||e.championshipId===cf[1]}).map(function(e){return norm(e,s,rs[1],now)}));
 }catch(e){return []}
};
VX.s=async function(s){
 var cf=CF[s];if(!cf)return null;
 var rs=await Promise.all([fetch(EP+'Auth/'+cf[1]+'/standing').then(function(r){return r.json()}),teams()]);
 var g={},ord=[];(rs[0]||[]).forEach(function(r){var k=r.groupName||'';if(!g[k]){g[k]=[];ord.push([r.groupId||0,k])}g[k].push({tid:r.teamId,team:r.teamName,logo:rs[1][r.teamId]||'',rank:r.rank,played:(r.playedHome||0)+(r.playedAway||0),won:r.wins,drawn:r.draws,lost:r.loses,gd:(r.goalsScored||0)-(r.goalsConceded||0),points:r.points})});
 ord.sort(function(a,b){return a[0]-b[0]});
 return ord.map(function(o){return {name:o[1],rows:g[o[1]].sort(function(a,b){return a.rank-b.rank})}});
};
var NM={"Egypt": "مصر", "Colombia": "كولومبيا", "Australia": "أستراليا", "Senegal": "السنغال", "Mali": "مالي", "Dominican Rep": "جمهورية الدومينيكان", "South Korea": "كوريا الجنوبية", "Japan": "اليابان", "Serbia": "صربيا", "China": "الصين", "Greece": "اليونان", "Ecuador": "الإكوادور", "France": "فرنسا", "Uganda": "أوغندا", "Venezuela": "فنزويلا", "Algeria": "الجزائر", "Morocco": "المغرب", "Tunisia": "تونس", "Brazil": "البرازيل", "Argentina": "الأرجنتين", "Spain": "إسبانيا", "Germany": "ألمانيا", "Italy": "إيطاليا", "England": "إنجلترا", "Portugal": "البرتغال", "Netherlands": "هولندا", "Belgium": "بلجيكا", "Croatia": "كرواتيا", "USA": "الولايات المتحدة", "United States": "الولايات المتحدة", "Mexico": "المكسيك", "Saudi Arabia": "السعودية", "Qatar": "قطر", "UAE": "الإمارات", "Iraq": "العراق", "Jordan": "الأردن", "Nigeria": "نيجيريا", "Ghana": "غانا", "Cameroon": "الكاميرون", "Ivory Coast": "ساحل العاج", "South Africa": "جنوب أفريقيا", "Uruguay": "أوروغواي", "Paraguay": "باراغواي", "Chile": "تشيلي", "Peru": "بيرو", "Bolivia": "بوليفيا", "Canada": "كندا", "Panama": "بنما", "Costa Rica": "كوستاريكا", "Honduras": "هندوراس", "Jamaica": "جامايكا", "Haiti": "هايتي", "Uzbekistan": "أوزبكستان", "Iran": "إيران", "Indonesia": "إندونيسيا", "New Zealand": "نيوزيلندا", "Burkina Faso": "بوركينا فاسو", "Zambia": "زامبيا", "Poland": "بولندا", "Switzerland": "سويسرا", "Austria": "النمسا", "Denmark": "الدنمارك", "Sweden": "السويد", "Norway": "النرويج", "Turkey": "تركيا", "Ukraine": "أوكرانيا", "Czechia": "التشيك", "Scotland": "اسكتلندا", "Wales": "ويلز", "Libya": "ليبيا", "Sudan": "السودان", "Kenya": "كينيا", "Tanzania": "تنزانيا", "Angola": "أنغولا", "Congo DR": "الكونغو الديمقراطية", "Gabon": "الغابون", "Guinea": "غينيا", "Syria": "سوريا", "Palestine": "فلسطين", "Kuwait": "الكويت", "Oman": "عُمان", "Bahrain": "البحرين", "Lebanon": "لبنان", "Yemen": "اليمن"};
function tnm(){document.querySelectorAll('.m .t span').forEach(function(e){if(e.children.length)return;var k=e.textContent.trim();if(NM[k]&&!e.dataset.nm){e.dataset.nm=1;e.textContent=NM[k]}})}
function tag(){document.querySelectorAll('#main *').forEach(function(e){if(!e.children.length&&e.textContent.trim()==='كأس عاصمة مصر'&&!e.dataset.tv&&e.closest('#list,#main')){e.dataset.tv=1;e.insertAdjacentHTML('beforeend','<span style="opacity:.75;font-weight:600"> \u00b7 \u062a\u064f\u0630\u0627\u0639 \u0639\u0644\u0649 ON Sport</span>')}})}
new MutationObserver(function(){tag();tnm()}).observe(document.documentElement,{childList:true,subtree:true});
})();
