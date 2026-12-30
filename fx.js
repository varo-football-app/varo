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
function teams(){return tm||(tm=fetch(EP+'Teams?PageSize=40').then(function(r){return r.json()}).then(function(j){var m={};(j.items||[]).forEach(function(t){m[t.externalId]=t.logo?LIB+t.logo:''});return m}).catch(function(){tm=null;return {}}).then(function(m){var o={'150':'Images/Teams/c99de9c4-4a4d-4646-bfc1-204769efe1ff.png','812':'Images/Teams/a9e8a4b0-0353-4192-bc8f-2deaf63cbd72.png','653':'Images/Teams/c866eb5d-a315-407c-b0f9-6e7de8b94b5e.jpeg','610':'Images/Teams/ace2b75c-2c47-4840-a487-5468f1ebe8dd.png'};for(var k in o)if(!m[k])m[k]=LIB+o[k];return m}))}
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
  try{RAW[iso]=rs[0]||[]}catch(e){}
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
var BCAST={"الدوري المصري":"شبكة ON Sport"};
function btag(){document.querySelectorAll('#main .lg,#main .hml').forEach(function(e){if(e.children.length||e.dataset.bc)return;var k=e.textContent.trim(),c=BCAST[k];if(!c)return;var n=e.nextElementSibling;if(!(e.classList.contains('hml')||(n&&n.classList.contains('m'))))return;e.dataset.bc=1;e.insertAdjacentHTML('beforeend','<span style="opacity:.75;font-weight:600"> \u00b7 \u062a\u064f\u0630\u0627\u0639 \u0639\u0644\u0649 '+c+'</span>')})}
function tag(){btag();document.querySelectorAll('#main *').forEach(function(e){if(!e.children.length&&e.textContent.trim()==='كأس عاصمة مصر'&&!e.dataset.tv&&!e.closest('.lt-wrap')&&e.closest('#list,#main')){e.dataset.tv=1;e.insertAdjacentHTML('beforeend','<span style="opacity:.75;font-weight:600"> \u00b7 \u062a\u064f\u0630\u0627\u0639 \u0639\u0644\u0649 ON Sport</span>')}})}
var VLOGO={"أصحاب الجياد": "data:image/png;base64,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", "إتحاد الشرطة": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEX19/jm6Ou7w8vS1dnFyc4AAACTlpa0u8WmqaqytreHiYoDBRPX2+J1d3fd4eVoaWlGSVCdoqcXGBiXnKR9gYNUVlYmKChSV2I2NzcJDCHc4d0AAAh6fYG9wLzDyM81OUk+QkqgoaN+hIudoJx8gnwOEiKBhYyBgn6ho53i491eYl2FiZKhnpy4ubvDxL7g3+ITExQ9QD9hYF3Bv70eIB8vMC9BRj9eYWNsbG51eoR9f4yAf3+Xmp2VlZiWl6Cqqqu9wcXBw8jh390AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABV7l8cAAAAgHRSTlP+/v/+/gD///7///7+//7////////////////Z///X//+aqv///6z/////xf+w//8I/////xX//1Svxf9riXul1bL/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALU6zm0AAAf0SURBVHjarViLcuO4ESQeCwIQAIqSKGu1luOc97zv3ctd3q9L8v8fle4BSVG2zpWq3FQtZYlgs9HTMwC2efUrRfNqJfF6ju9fvz5/X/2vMQP9vwGgN2+u3QAzxEuM3lwEgNbr+9+MsZ7jZoz1ePf+fGt9LzHcDDeLANBf//JpO0bf97733od2ioBvvQQ+cAPha3x6/PT43RiPj48AevXqh1KsKqWoGs0i1GU0cls1prl7njWEUqm5Hk9wp0jNv68A/eGLMc+44FulOJO6uGfvvvzw6s8//+O3UwDo73dNSs/HlmJS4S8qATFZm/B1HKFKUs2Xfy45AqhRZny5mmVp1KyYSsZaHbaSAm0qGC5GNenO3k0BoDuzEHqKchRUZQMy5bcuRoeIbgs4mwTL/ispmQmZKgCVZUoU5BJ9RhwvED2v8IGLuxzjNhhBKgqzJ2NeAaSuBkYCRZ523hjvfLDGaF+pBVNFkCwJLQG69AtvChuXs4MBXfSqsa4PFlyDcw8PglRJmempmVGamRQZY/BukNDe5S5aZXt5Gr/uXLDkKqSKMeU6UJ07cuJz9ngd+JCXtcHtIvgJS2MsX2MxdgRK5qlGuJU4g9txPBJFcY7K2HACnCTRsehwh3Oly4g2AzXjNVEiG28y55Fz9Fo9qTzLn4OxfXStcDJ85FnWEnHcraj8t+xO5lmtVZ6WeoGT+mZAuJRr6TcO8hqKHJ6gSBasoYJIgAlASpg0OV0CiS0wqvM25C6HK3VvXITIFpwwd5fJyVwB+gaVmBAfO46Z28hoeeDE9eCpTIjIaqipBc7l1KQgDUYkP6yjqYLQLwltEc5RxDkMXkziaQSoxV+tWYqdpMzwllvThK4L40yyMwqvzxlODPGwuefUxPmx8+ZEwZm2RforUBtZEcb7bzLcxvWNp8ulaPP9Zj9SxTuCOzUKBYTJlQuNEoF6aFMbTlMneth3sJ81xWi33uwP62zH2/Ji/5ZTVgRa9iJRSDVqbtfJHTaHXE0Z8mGz/92akz43UxtzXyoQWmhhb2K1pdbFdpkrFW42m0H0Km447IE0MRqt5SHiBJSkHScC061jt614Nu839720p3zY738PjeyFsQK8+Qyosdta1Gp2soEwB0d9dbdZbQ5DHnvR5HQb4YDyFCjE0YbjQNjIDfvDjiTCsFpt1nnuj2NKjHvr7VE9mZq/lZdPQIYNsdvvsx4Z7TsnHUlVNgLkd+R4BmIjTy57tQSCkjShmNn+abU6OBsiO+ZMiN2XVpqAUkkAgo8vCvUIIBtICXr69Wo1BCVen9e/Rgp4CZQq0G2A9zEO3ZH0QduqMGwOEXjfb9YoF6wJzBtWPFsL/TlQacp2F0ory08Uw8K3GmWwXx26Yb/aozoAhP7CZYXtAU3O+4clEBY59Ori0UND9NJl/RFTextPTeMPq80euacxQaDrIJln3zPMBla+CyB2cNgIImhbuFSjLgDkTuoIRhuElCtbdgxUxnkyYks+A0mPsyZZarTYGBUwQptH3hD7zo8LnqsLEVsaF4MJiBjWTkD+wv++y96efBwOnNnn6uSpP4z7t1lswRGgYrY7f9Hvw8ePzhwp2WEFN4r+bK/N2ZDL9BOK/1Tqb9ETlkBdfjg2XDF/3AApI+OyxKgzTjVkWWqEDanf9cs6Qu3tvBFDdZjcCj5iwzKLjWldUKypGlWVUCLB9dPKqiZlWVihW3eAYrPMYn41tVBq5q25BCoJi+hc2rXDu7fwHTr34ILr1kN0sUptprXK7nJbjJ2ABAnbbZjCjkrWaguyZYvv0KfMT7GDC62pQHVMCTsuumcg6g21tMthIi2XY8gDPYxawLLUDe/secfMMVpqeAaih7iEF9Q2e3lR5yU6y6KLzR9MHwdxpWBw0WlS3UcJEAFGB5iS/G3UdaiqbYsz81+5tYKBreyKpo7O3nzbOU0iBLIEqtbm3KqaVShUsTuh7j5/xuKMGlPqJ1m6x5VNjNYWi/33CDRHMjruZpW49yBxLNmRq7b/T/OhNtG6p0gt66XoMALZCQufKm252pfgvMyM7eSDfY/ccY6sYGYDdmad4At7DoCoka5IxALHBIi4tdh2yDbCxiH7r+he7927iL5PHxHBZfJmTWsNAN1OjKxUrm1b4GEifYjDIKqf8DTy9j48vMsf1wN3j5JKUME6gIlZbgx0ECA9A1nAJ77OybZYF5ndeujc6fQ+//HwoxjfclvowzbnrTZ8+cSI5EYg/M3+id2xpKm30rniw9cPRxhAdnr85F7J7/IWb8WRiTExMhMQvhjTutvYY2THbS1TdGQKP2CrzU1X1+16bf1u11vYJrSaWM+BBGmssF3sPfbpBr3tyGrhoThScdmwCw5QQKq9BkTBbdjeYrPXty2cTbiHQC67yHphv9/JyQQ4utUEEo20nuSpAaKWJUEAnGWiBA8COI1Ebnl9j6NN3wqONYJDIBpBX0Rboan5zvlWh95tJQceRxEeBSMOXaGK/CIQsVpUC0nhEY2zaC8HJE+VnGikZVby7AJIXwEiKV2Ps9B9i8PslofHKEqPY9p6fQlIBkh2eeKT/+4AphyQ/fy8DAvhRaDqg5oAkq//H9Keo2rEP15iNK6Y8lqb6JY6ETYsSbkAtXq8jj76hakJpyqVpVnqb/qsyhj6JbHl/tlZo6qLv8940+cVoHp/ZCGkBGUSt13CTKyuAYl8uk5r/LDn188RwlJ1AfqV4r8TtYnCU6RQKAAAAABJRU5ErkJggg==", "الأولمبي": "data:image/png;base64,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", "الاتحاد": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEVnVwyulBOUcgynlRllVAvPqRfe7N8jLAspqjWfx6AibSsVcx4VWwg0s0NINQNGeURenmCHbxDowyAegCkyp0E3wkpxUQSFhBuMrY6+wyi+2sD/+UAAAAAEZwICWQFPllAVdBIyhjTz+PRuiA+KuopuqW/T5tQudwkASwAraQS21bdOeAkoeyhPhw8PFgcaiSSny6iaw5txlRVweAtQaQXE3MUjli17sXyMiA+NmBarlxTMpxU3gwuOpRzi7uIURRpEjEKxtSMThRwdlCa0oRfPxSoMKRAROhYaWSImiDAmmDF1phvw2C7Hlw755jQaWiMbaSMdfSYXfCMkGwIhiixJhzNnawdknGV+s4AWVRweciYjhS5INQTJtyP99TcdZiYchycqJQZZkhRdoF5doWBlSQQQNRUeYicaaiIdeyAicywnhjQ+i0ApkjUspDplmFOHeQuIhBuWoiDP0S3mqxLzuhPwxioPWhMRYhkPcRU3MwohaysjfC8ieysokzMtpTz5vywzAAAAgHRSTlNg6JurNtj/Hv3/XKjdzVTx/3rmo6vFklvx////AP76/v3+///+/v7+7f7//v3/DPP//v/+///3//////7///40///+/v//FytOj9T/+/X/O3KtzhbJ///4/1KOrzb0/1TTEv///28XMof2cHT/ktn//2n////1/5OTzSkyW5SvuTJ9WDoAAAavSURBVHjavZiHd9tGEocpyTU9ueSqZwt2F72zk2InJdmqkSVLsmK5Ju69pCf/+g1YTnrPMgHZeQeCABfAfpz57cwA2NyFv2jJ/Z9A/ls/3hM09/xysrv8y5z/QaC50yvDC25e++r1d+8FuomfxJKZ18ML/NXXsyk+vgN07fnssMdnp4aGXD41tic3d+pEoO++Wps79sTK2pcnAl3Orc4e58NnM6vfZwPdnJDG1//w69319aX19bu//jBS6PuMYp/NPT972Fp6UDrXC7rdbtA7V3pw/fDEL//IpYByKwf/U7O132NgThbCelutyakvD077U0H+bH1mbPzifoAUApOFmCYE+2PU7OrpXIrYfx+N88LDEhyhTFhQujjSKudnG7WHl9hbmBGKlR5nH/7FJwH++fGLSYInrWyghd8DONacI/4tpINaF0tsCmZolMmCx63poLvfBMlfLnvE8wDmb3nLy8u3lhveLcPzjGWA+BYxGssG/lPw6cOpFv0JJhDvPx0y0wFYHsQrB50XB2vxy7jzwlizrIMBidfWXhro+6Xprn3UQ7fitQ40EBQPoDEg1uAFeSk6/2qsWN7KAA+KFY+Q3kaKRpeAsGq14cR9BF3DlUAnhoHXWHnzxohrDS/uWANBYCtN7D8YMfr9057oGyD6IOoE+gLqTrUm6latXhdeX9Qdk11NA+2ViFPPr1Yqr2rgrYJYJVAbgoRVd+rParX8q1czQIKlNJC/RawCrtaVK2AVkhUKFq6jDYHkhAXkRnqKXAWCehMy3B6u2CRweOJiemRfRZEYY8b8PANmsHkwPGwkhzCwcIeH5gEygDa6pCE8LxZex/KqxkDE12LRbxiiCp5wYqMRi6rFMoBagVVzhCPyRt2oVJx6X9REpVZ1KjUQjlEx+tiyunvpIH/zk3whj0uhUMhfKeSdfKVgYetKHox84ZlTKRSekcDPkP3fJroONR0KDGPxx7k/bJMbFzKBjmT6vIFCewauHjtSSi6dFMQa+TjvdUT1jZhxxgZlBv1teDUDV7mYdhVRSaSvgDAA7lBIogDMzBaRtqLNELs4lpW3cMH4xtYXmqJlciLXbEklGwl9RGZQip7hJCNoE7twTd6O6FtFlstdqilgJMgAapVM9065GNpR+1Dd8S931z6vl29Tky9lSJHApDplUiZdXUUpRxfdNlWJgYRGlNnSZI8zJC2YSqMy5Ek/ZmtNnRI31DStndjEpM3DYpbs92+gGZpdxIHeDSWlSFCE65omuYoiDiy0dZvDVmo9etD9/DxXVLkora3pPJyA3EjTEu+oUnx3J7ieBvqUfK6hDOWhY0VNokmSUF2L8EsT5ygaq/8T9lNAS+dMV4tCfZRYXCuiMQhCYyJNjoZParIpzdLSdNCfmBq2jkMz6hSdUXJokf5oAgce2Toq+GQqaL1EqOKUSnectDj4T7fBwB3dBrCSY2WJFyjofTQN9FtgtrU26BERSbJDsrGwolkEnDzWR7Ac9BNFkoR9PQ30MSrctBWyhLCE49SqSfU2YgfLNRZa3GARKIYy0X1rCmixhOOCUSTb29gvjkVeCLwzJoDYcQw0Sgjv0a7UbMxmvv5uEOYZcBdT3OaWkVQPy3jqbrdh+6nRTiQaahRJLl3OSOm3d4MWAgIIgUhno2wl/MwdWYRdndtykrxScyHJxGBxikY/Yabi4NpFl41BmpJNJs9QfQLCOKLnNSxKm9PEvo6WcK1pR7f5CORqSjVZpNNmecyhGK5Ykwj8kQYCrofc3iEjkK6UxkM0Uo0jy1a3kYOje3FqZG8Bud/GHG9OPHFxFClG9cTXJIo450BKKbnWJVDWy64dKj6ujpwyTselknFUiNo2J92UXLvwLRodarquwmjsy/y8h88gI3t2bKVjccFwTH1i8zfxxoFJypU2Kv5GtRobQoz8bBZZqEtGyGb6gxbGEo4cZ1yXw/uI4TjCyoskFKRCmfEUPtMuZnmFCIgb2XY5lOUmlovR4wOB+65u06IKizYlvVaml5qzAUYdFlcFtqZCxUZFqGxrHKtc03YhWMz4drRwg5ksuQ/RokwSNElkHX8zFw+asLmQ+S3bv8dMuBPqOHikjF/+7xB4Udftsmt2N/yTTCC0AhfvbWGZ7kTFskuLNt5YojDa4cHeCedG/J+St61HUkfvEoZmU4bvTR/7J59kWbyPCbHD4QsdpA0oDxyvcvpsjX+vR9CqSBKOOUFI957/vtM+/n4weRwhwe/+B02Nbfw85Py88eFzbHs/fvLjXurMWKbJOj/DNX/drN9/AWtnuS7uON/kAAAAAElFTkSuQmCC", "البنك الأهلي": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEXnbRz65Wjj2Z3ylB7pm2b51zHf6eEAAAD9/fs3dDMubCtUhk9wmWtJejayx66Kq4aXtJLY5NbJ2cdHfUN7oXeDpX1JUiL4rCjx6tLueinl7ONneTE4NRYsJxFjkV2hu5357A1HRR1OViP+8Q0ZEwnB0r2lvaK90LrzxpftgzH5sTLzyXMjGgwkZB1KSh5ijlz7+NJHZChObixVYCbsllP21Y/781HquYv48mxQTSH3qRzpqHD1uE/z1Kz03MX8+KsWGQtLgDZmgDRkjmKlwp3qdRP68Cf59JAiHg5odC3vmyP357cZWxIyLhQ8VCLshBDxp1A6MRU8UyNJUB9GbENRgx1eklpjYymDnn3RtYn0wirww1f37C8DDgEZIRgeNhwZNhgfZRo8PBo/QR0jQx48UB8qYyVBPxxajGBdlGRhWid1byZpamdrimhymBd6oVyVezKWkVeVnpKRn4yYshufvKC0eSynhUKotqfOdCjTgT3Fq03AzR/b3xve3SPX4UflRGlKAAAAgHRSTlP/////////AP799v7//v7+/v/+/v7/lf////76US7///9yqv8V/////////xn/hv7/0+2x//////+J////////K////P////8m1v///0ec//87oI69///H//////8mOV1t/2RhgJ7RYf//mP9jzv////+jwP/////F/////////5iLDCkAAAchSURBVHjazZgHd9s2EIDTdBG4wyBIalqS5WjEsWXFdrySOI4TtxlN2iadSffee++/3gNA0iIlZ/T19RXPoimR/Hh3uDvc4diT/9I49t+AWu91K5XK7dsfVCo73dY/BF2trK8KIZhgzH/E6vqnrYcF9SrXOOOcMzowDpeZO6HDtUrvIUCtVSsCi4AOgGIUK6YR7Tcr2SutBwT1Kvv+EZQRY3Ff81iC0SFwlqIWlh8ENCeYe0IwCIEprWXMhiilBAaRvUR/ontf0PKC8C+2BuojGGlCCQ1pTEeIzpgUBaSL00KVQK0mSxWIFQAxjJQDjPtSS80hFDiIDqST6tKte4HmBMtGHPYHHYVA6jABpBawyBy0GQyRt63dxdzRIGseIAtDApz3NbDRyGoonKIkB5BcUo5QRc6I3aNA75J5UPUHnElrXfYOEQdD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", "الجزيرة": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEWhpGOTpZ+dzqhajmZaYiZUWVwlVSLY0p0ZHSLi4l+pqqimp9kiIllWV1lqjCZlZ2a548pdXpuJljcvMDCNj460zV/avEnx0Th6qJdBPDHLuZPGyMzivDXh280sWkI2OYI+hlNRWlh3d8SCeVA+P0M9QINAQD5udT18iIR9gst5wJSBfDWCf9mRiXyQkn8AAADM1dnR1+bk6PDv+fXa4+nFzNX+9qrpxy/155Outsn69ZTp1o7WyYv15XHQ5tTN99f36arv2HC7x9AXGBnqyU2apLTPyq/W1LTv1E4cHiLa9+cjJSWns7rWx3PLzOg0N28oKWySmLG418oVGFAqVjVTVYsXVis3aEtRdivaujUHCEceICMlJ1RPdRCUl8jn1qr59s6omWex17fry20DAzNwZ0hlZnClqM/XxUrT1XM1d0pOSS1QaBB3pYrt5swWSSnOuXHT1tI5NSdmZ5N6mSl0pXi2x0/HystzeK3axDXc1Yra5nFCaU5Kd1NylnJymoYnHM4eAAAAgHRSTlP7+P///fz+7vX/n/n+L/9V+v3/GWv//////+Kt//H///+4//8i/xWycf////9siQD9/f7+/vr////w///9//3////2Dv///v7/Gv8V+P79/f////3////////+Gvv//vz+////+////f////z+//f//df/+////9H//////v///VI4k9cAAAjuSURBVHjarZiJW9paE8YTIOwIiLX7Xb99a05O0CC7UKBYFlmFUkDFiiggtdalLv/6N3MSBNTa3j53noeAIfzyzjtzJoncqz8puIe+XKAmidJ2u01H1PqDIA9urPTZYDCIRCKDAR04PJ4fAa2xzcLLVivizwT8kXZ7QE/WfjS1V2vUFPBnDg8DLRBlMllj3wTFYl8DHWYyQDL5W88G//2O1O4BwZ6YMxnIZKJR/zagTO2HBH09NSt1vLK2ucC5X1laUrYPn7VML6nnB0COBau1FQgEkLMU8QcygYCJ/nFFMQdsqIk7h4IBSFEU8PxZwrr2XaDYzOeYh+cC0EMRJRpVlIgSOOS4tpX5GXsYxFRMeP+LcJyy1G4r2/F4VFmKKBmO+3t74ZWDUmnte1KLqcVxcgIIarcj/vhiLR6E9EyP5g2c85VnNLqvfDMgh9O5pily8vv73DkIam3Ha7VuEI3amz8w/Or8h0xEp9PxsCIrdaqqnLzZvA+ZLUVMCIoHV8BwABkNvEwxJM+DIA9Vz+RcNwNoUwO9WE4FV1YUE4KMwnUBOKYT+rf7QKh04fnz59iFHng7anTMH3c2z7GDtuPLDLTy5fO8wWg0XvBAGp3MGm5FUMzhFNdw+EhUREV/ya7nGna7cA9o7v2GoSpc6ygdiAsTUmxBQtACpSceKBbhbTyCPL+aG0dHgrDD+REUBdCyCpp7P6c/1l9cXG0BiY5uGs9BUdGInJxI0mgEs1A+AZCjae6Ud21HGkiZBT3a0ul/ql7p2jQUGo00UR7pBEDSOKhEJDqyuhudRlO2ffhomAJZABREkC4c1l2WSnodKx1vXUCHR14ZQCcEIF5ehP3wHWnaOw0osffDR+yjMSgVhPg8d7DBuWiYr5qNmJ3ogl8sOJwSJdJEEWWv7FGxk38CreL78HR/SlEKlknw86f3G8cAcPWrw9LVVhq8GMH5qQw/nIBk/NN3ZK/nmoTKLl7Y39n0Yz8z0PJyrbvXnUdQOh126fSQ3RZmJ7tsJyjiBkQIyCDuRrFsk2Vf87QMVZsF1SyfGQgwSBqW9NiZsijKKGMMImAUlflG3b0Luk7duUZjBvQ4fnbWBbM3jl1h3ZMtdHxY6hfSNA2JyLI4UzXSzHWKT8C501yxWLQ/3eECsEZWbkAWZnYozOuPXWnXVWVYvdaxhSeDUTcgqD2fq9dzu+BzuVgvNuwfBS7DQN1abXn5rGuxWD4dGADUL/V0Lt1xtVK6vC6g47IEXXADIk2hXi+WfSisXsw3zOZxapnF2tlyVwVtcOFwv1LR63T6XrV6qeeBJIq47jSQnLWV8/a8HUGn+XquLJjNApYfF1smHk+lLJYvj6D8XCitqw57er3+F3gJQr+A/ef0AEgGaeCvkCufuvM/NxFkLzd5wWzYNMHgh6Htj0ahHb98YX0EoMuK0djr9fogq3pxzUiUgaBi61Cvps2Wt/NU/mcuf0pWsbPRI8wuyFaIhUNF4bROb6xUjJXev8Ku65+GF6/BcFY1AMkA6uR/s/0nX+Qp+S0PlhNca4d+uA4poAZBFqja3BwPldeDokql98RV0A+HAo7MkKiBZN9RPp9zu/P5dehK+882FQRX6+0URhRBXx7BogUQX60Yf4HkjnX9aqnaL2BDSqpHhBCbO18Hs3OvadZt/6tN8qqgVO0FtnWcjREwG0FYtSfHPWNP30NOmkrQlGOQJNmge1gfEXcxZ5OyGuishqujyySxqoXD15AV+FwZlqpVNsABhIpglQEIF2yj3smtU8mWzzfV1LqWFOp5UYsDSLHsMVDo+ie9Do0yD4X+KjSkpC1awgKgrlN7p3hKQFuOlxA0300xkJqaEtz7pC0RmG58z2isYjvKzKIJCLMDTZ0cnyW2011I7amBW7RYHjMQuxypDZmkIZ0LBQ0v+y4KixZA8jTIy2pXhDFLSJZIvg/74FEwmHqsgZYANG/YuIIZmw7BFKlc8upCu63I65WptFsudty70KiSDwYbB86oJAStmLAhIS1Kt/RGI+OAHpUkTzwiXhEmC5BgtAGJgfwACqogvG3j5g4M6M/WMV4mYdSmQ/eAZNGLtUNNuaaEM9uAq18JpsaKFM5gOLgygT8l5ISBI4YYBVgAEqeCaep0cqrZ6hgBSWdxNTWDwcCZQlclc+kYMgyH4BfkpQTTlsjTIFlcJTgny/V62eZzCwa4P4LBFoSpxswG0MGGnlcvIchhIAjczoDIKpROIrtCPX/k/iCoo3Ypulw7Y+U/B482LvUXpSpwwsAJieQmpkGsdKqmnB1uIn7fREVK9MUNCG60DKXSRX8rnEY1IZmMKzUBEXxJxJtF0u4RTNrxdW17sdZlZiMIb2twUIfEAnAQlMVVQcQZs5GczQIK5nfRbFbNhruRRRW0x8H9UemS14XSkFZInRoAktHuCcirJYwgKbsu4B2bdl1b7MKiRRBUTeALIcyLNZAKQs4E5PWKsnxjnUTWBRi1aLYS3VZByh73b+CIobQ87Q8mAMnMpjZZdlKW39mBURvBq8j2dhSJkNrvfFLlTI7OYvnFqT4iKEr9Dt4k2cdvbnL4/KD4gbPCQByXbGvdM3Xe2aqp2U2+A+4z/tCkqLESUfx+fyCQHAymu5Dc30dTKeL2ZTIRgF8r7JIEEL8/EjFhF0Lbarq/BdIi2Wr5NRI8ZgVarVbSFJrYM/Hhm6Bk8vw8kIniMxYDwY4pm1kPi19VpKY/BsGDH3sUBU4CQDeHZKeOuw9EZkBASiBpb28vEwBq61aXkOm/b4Fmj4AfJxJIgsfQcVp3DpoCqcX+ik1IgkgkEskZNRPQTWrkAZAoJpCUwPDOcMS7IK9Xa8eZKBS0nQkt2F7teuP13jkvgFYxvLMg3FUY029xsqsaiNwCee/Gqhp4qHpudfdML99VRL4aMLFkdcsuFLL2hHBvqKndFYRv2akze3HX7OoitxW9feu7G7uTj28xeIj7jvNpLqwCCA95y7+ejfX1dXzh22uE8OrHSby9FQBaw3j35p0WbzDevYnhWyzGNmq8mYnx4WtafOM/Wn/Wf/3+SPwfCeFOwbjFp7cAAAAASUVORK5CYII=", "الجيش": "data:image/png;base64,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", "الزمالك": "data:image/png;base64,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", "الزهور": "data:image/png;base64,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", "السكة الحديد": "data:image/png;base64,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", "الشمس": "data:image/png;base64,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", "الصيد": "data:image/png;base64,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", "الطيران": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEW6xdLQ2ebZ5O4AAACvusfDy9fw+fzK09wAAgni6PBxeYaQmaaZpbGjq7epsrxRWmgORnVaZHB5hJAjKDQUVYqCipWJk5tka3YrOEhsdHw2RVQJOmohISIZGyiRlZywyuUbJTO51O2Wm6INSoVriKyTttMoSXPFytBzlbSLqcwuZZRMaYva8vwiJzBVg6ofICEqU3YqWolQeKbEzuHO09cdIipFS1ZHUlxRdZcXFxl1mMp7pcq3vMS8wsgNGCoLNFgYZJsYZ6KKjJQnaqOwt7weHyAdUnknMTw+UFmmrbKjrcAiPHE3c6RDXoyCjqGcoaaVuOOlp6oFDSIAGE5ETmFbcXpqfqaPl5mFq+Wdw+uio6WytrmuvuwHER8AI00NP4ElLkEuMDM6PD8pMDk7T4E4cJZCREdYYGNNb6FbgJ9lZmRlb4Zzc3R3e4B3i8F+lZ+EhISBiYuSlpqQlJidoqSdsLmcwd29wcW/09u94PsAAAAAAAAAAAAAAAAAAAAAAADEahxZAAAAgHRSTlP+/v4A/v3+/f7+//7+/f3////+/v///v7/////B8pu////bf/////V///////K/wf/////1cr///8H///X1v////9w/9gG////1f//////q/+S///////b//9stv//////M0HX//8tvv//RP9RUf//TcGDpW3//7n//wAAAAAAAMx1ZG0AAAlnSURBVHjarVgHd9u6FQZggIwI7likRLuW1EiylhVJTjzjOHvP9o2+0b33Xv++3wVISbZf2nN6co8tQhgf7ua9YhsfidiG92FqEuV5s+l5edNL64bSaoGmLWEFQNE6JetUzh1iGh9Jnl9asNvpkecAuv6/qY2/9oUJS9UYnwC69lHoYwJ96xLt7VWj23t7e7f3ouint2/jC2jPEg1pnQSzu/b2AOQHgbxATIZBEIRhKJXC349/whTGkjGmlKJPxsy+ACbUeNIcA9CDBzugbxPt2NHOjp2j4Zc7Gxt/+nK1BfS3aivj/KyaBtD/Tw8cZ2fNITeOtx8/vrkNumnIjB5vH2PxmBaPj2l8TFvKVRrQ51vHeV9ObBPQ751volvHG8f85nHNcWrOrY2Nb9oiOK9VYwC9393dvbV7y9Lu2aNHz58/wtfa7s5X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", "القناة": "data:image/png;base64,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", "المعادي": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEXc41nd7p6eoh2n2J8hWiFaaBin0F0sYE6t5dPR4dtNbFtlnSUkJSaRrlfd2y8MJhyMr5xhmmIlmGN1zJ6IjIwriBbIuBNgqoqWyzZqbW3EvMuaqaRFOgKDdR8OIUFDRkZ6jorLuEREP1BthX7R2eUAAADJ09vm5+7W5OgMFi3u+fK2yNPO59XDzNcGDCQtdy/v5iwwd0suh07V9um01s4Tl1ICBBonKCnv504RdzXu5RYqaTEyhjVRpnJQmG1TplGUx6sXh0otlVRMmE235tIWZy9Kh1JLhi1wqDF1xGvt6Gzv6Ipup4i1u8hTljGX1K4pWS5Ph2no2hPl2SozOkyN13Ln6c0zl2ZHRFNplhZvt1GQt0qKym3z9LTy9NUuaBVvqUxvuWlytY6RpLCQtTSkrL4MOQ8XhDQwpmtpmi1nlnNwmoqIuJaOx5U9SVxrqHMXVxMyMzSt12+o1rTVxRTV1TTP2UzO6HLp567z+GwPSRAmWBFSiBN2wluKnaiyxjAT2sqRAAAAgHRSTlP////9/////fzu+P8O////+fj//2j///T/UP+g////Lmz/2V79AP7+/vv+//3//f7//v7+/f/+F/////////3//v/+//7//////////v/////8///Z////2f////////////3///////////39//v//yL//v///////////////99BghAAAAleSURBVHjarZeLV+JIFsYDeRCgQRCf293TPbvpSEM0JsRuMiGRN4jIQ5pmBVRQFwW1dXw/x399bgXUiKhnz5nveCohSf387q1K1Q325R8S9mVm5tvM156Guvr6/2not99+A9A30ExXD7d6pzOP+mq4138FqQd6Lv3Z/t+GazN9AlC/0Zlvb0QywI/uyAb6r0E/fvyCK7+QLI/61ZPFoj/07x99AtA0aEnXv5DQyebm5l9Im4/6q6vN3pNL/+sTgL4/05+0l/EO1ud33wcLQAP03ucN3IuLgyQOzuCi79Mr86hf30f+I8WPw/l8Phx27WWz2d1stpPd2wuHw1L8/eeRzyOTg0Hv7vUdUd69e++Lh7NaEkkUQAqSIMDPYicbjlsDvkDv+T8NApDvQSNfRnyBeNhdFAUlkVASAOANQjjB5naPu6z649zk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", "المقاولون العرب": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEViZhxUWWShoWOdnZhYWp8aICjg45kgICK9wqc8QhmDeluZm57g29oiHI6NjjaipON8g5c7RGoiIle7we7P12FjY2RLS0t6e8PAvstCPg16gDZ6gky9w2NBPFOAfZPFurClqKlCPY3CvW84OkA+Q5B/f4J+gc2Af4WCf8XFyc8AAADR1tnm5+y7xMq2u8YJFzPU2eX2+PkDCSyytbWVlpOnp6uKiY8BBxgKB1ATGE0yOE2TmKva4ugQIjUnJXEYFW9VVy2SlVCztnEMCW0VI0traU91d3GoqGyIiHRTVQ6HiVAzNXBJSQ6Wl3CoqI0nKE5xdjFydFFRV21oaC9IRy+1t46aoq3T15UrKIg0OAlGSE5XWY93eojHyY3c4tg0ODZUVk5paG5naK/FyfU4N4o4QU7p6KwiG3EoKTGlqdDIyM0YFYhJR5HN1m11d67KyLCFhsqUls8rKQZkZ46Giq2zt+rq6dH7+soPFBAjIyOwtlHHx3XT1698gmyZpVf39q0lN/URAAAAgHRSTlP//v/u/dj/Ev///2/5///////z//9VNv/4///////8/6f//0b/d/9J//4A/v7//v7+/v7+//79/v///v/////////////+/v/+///////////////+//7///3///3///z/////////////1v//////////////////DP///////+ncYc4AAAulSURBVHjarZf3e6LoFoBtMeqmZ3rf21kUUZCoGBQjNsRu7DWJ0RnTy2RSJv/6PQcw0Xn23p/2PMbgB7yc/h0Mf/xFYvjD7d6OxbZnxa2J1xsIxHQJ6GtPC7FtuG3mBg30fLN7HqaR4PsJBIcosdjzteoJFfRXiAbyaqItbYF41T/v05mnk3ML3q0bELjSq4Hwrq0FkK1fBK6eX3Cr13rVda/bO3shgBCx0CiidPGwGwweHARHo+CcHGgyu4JfXVha2NhYWAAQRbkI8uUiyN8pwkUQPpbneZYDYfFo1+fz7fK7qqg/eVwFgVW4YHeXImiacAHoN5RFNRde4uFXJ03TIeeTeFTR/uO3k3bOyRcVAKBf5ZVnSb/5/4n+CNLpWZwm5OIPELRMX1n0mOcfSdMkSRIkef2sorqMXyTpfLX4AxAAmj7jt5c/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", "المنيا": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEVjYFkeUh9aoGVdJxnOYmbloKJUYjIkGxgpZUc2ilCQlHCYXVvn3eYoKSmOFRiRlZOyuqudzKKWe4N0t4uXKkOttMfIJy7Rd4fst8O8w8mipafJOkjph3w3hDhdO0KjRzhwcnrS0rpAkD93wHOvuce4xs8AAADIytTu+fLO19bT2OTo6eywtrPP59arqK3Z5eYDAwywx7aQl6SPZ2qPdnXv19QnKDKMiY6QppXIuLWbpq4wNDisRk+tZmoYGiSRlpC418eOV1fsyMra9+WTJjB2eYavVVcvZjF2aGmMtJapl5bNxrjLy+OXxarKusXu5tgwdk9zdmqsJiuuWWWmh417go6XuKeudXR2pYuSXGRMVzNvV1WtDBWppZpNRzCv0rstWCw0dzVKiE5Rh2qMGSmUSFCvO0XMp63L89s4OktPeVKuNTeneYS1nKdtZ1VotnCWNDOLh3iuFRoTFBtNJylKSk5whnBtl3V3mIaYOUivHCe65MvvxrkcIig2KBOOGBMHbSsZAAAAgHRSTlP4////////+f/////7Ef9u4/r////s////3p///////6n//////gD+//7+/v/+//7+//////////////////z////////+///////////////9/////////////////////////////////////////////////////////////4vt2A4AAAszSURBVHjarZiJW+JIGsbD5T1ua7d9Tc+1S6YoSMKkExqiMASwkUNABAVFxBNpD1ptx7v1X9+3Khza9s7z7LP7PoJJkfzyHVVfVUX4/f8k4fdPDzTzUJ9mPjANcvHDD2j5im+uob8sCYKAb4A+9PT1z46+do6+MP3B1fnBavryhR137pphz/sK0B//hb78h/bBQYBg958P1TNw5qmY7x++WgZ/7fvx4dMngISeih+ZgtFgMBh9D00riiJJSkfTlqJQMLi0FOzp45Lw668A+Zg8XF7q9VK/348vnPFGHyUk0P0dpzj0+fgVOPRCfkLpDzxrP/Q15vF3ru/eGCBKJmMEeuc99Vu8Pp+V/gd665ny9YSLA0amrGtaeY8ELKtgi5+Z5PMzizzWhX7/27dvAfpHX8RHfT6Ka3BPgRpKuaJrkYgWqRxOBjPZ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", "بتروجت": "data:image/png;base64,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", "جزيرة الورد": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEUdXppalKglIx5hZmSmmWgcNEyUcVTSl1Vhosvg4NbZyKMrUnCnrqYRK1QoTG4niboSHSxWSTJeXFVPcY1fj3GZbi7o2CQmOEVXYm1kfJGRela709vSpyRFOSddgqCdjWSnxGIgNk8TPod0wdaLazqCdmSthDGPg2KopJi1yTbNczrCuJzH1EY4Q0whQWAik8ZUOxZDPk13TTlHRkO7wLgAAAAphscYWqYjfMMod7YpaKuQt9QaaLAtls1ShbYqWZNxlrJSlslJeatPpskXSY8cdbgWVZrW1stmi6zTyK/n5dQxZpUXOHBxqMyuxtNMi8aOpbQvo9dpmceHqskUFBIyhLj5+PHQuJKpy+W41Onj3MopSXZRd5RxtNCnvMozVXmHueHKpnPGrIfl1bUIFCcbQ3ZJaYqVw9rI3O2YxOIlW6W4l2drhZmFnKqpeDWutrTMvKTY0rhHXHe0h03Cm2cdecMchMQsRFc7lLWnqqjR5ewXKDgVO2UgPW+StVa7p4iybKBzAAAAgHRSTlPv8iT78Fr1/vb++eTk5Y/aTUxlnv/w/ziU77H+/zKzsP+C7f+idf9xrP//pv8zT9xo//8v/wD8/v78/f77+/79/v3+/vz6/f3/9/3+/f/+/vv9/f4O/P/8///8/v3//f7//P3/Nv/+/////vf9//f5+fb59/39+1P//P8xpv//8g6icysAAAa0SURBVHjarZiJV6NKFsYhiVnUduu29+Xty7zZZwQKijVhC0KQJGZPTNS4xH1p127/9XcLnXPmnJmX4PIpCBz4eb9b1KWqqIUnEhXhntITgT6czJaeBBT74YlACzOlp7FWejtbKj0eVPpk5+v2eOyRoFLipmKbedPO/+tRoFhidTmfB1A+fzD7QFBs7ue3ya59CAyzXs8c3AySb3/8ce5+oJ9/+/Rprzu+unoIpsy6mT+8GXR7PbtiH07+8stvpWigWGx2fLySOunZ9XodwjHNw0ovcXzSO7D39zP5ej4zOfchCiiV6g4mK4NKPkMgJjTZ4Pik0htUbNs0bfvw0B7/f434P6Afjvf2EqnxVRKLfZipH/RO5vcG4MveB5erILtyk0jERoFiqfn5vZPx/PJyJk9UOf7pfapbqdSXAQxeV2374KCSqMyNAv19b/64t7p8p7zd7XZ7lQPbzISn9dVxu1Lp9bonb0vDQaW9vS7BZDZNr10UFEsBWRL5UywK+/v/tm0gdQfH3dnhoFj3oH5peoKvSJLGGwZrGJiCI95xDEPmNUD6Fxc3vUH3wwiQ2RYUTZNlQ9ZczdGQJFlNQbAk3+I1HmmIlw1Hs3x/8vVw0JQmO1pTkzSnKbyzLEHwvEzb85Xiu7ZPjFqWI8sO2ZSzYaBrWZb7u/5Ou727b/q0Ini7u+alZ2mW0J7c3Pfbb/ym1VQsuK0pj/0x6Mqgdy1vf9f3vF2v3e/InX6zb1md9dx6p9FsKzte24MkeTs7uzu+M/XHoFL8wp/0TL/ZOWo2O+tEjfX1xcXFcGs0Gh2n32gAyJ/caStDIlqYM/03R50GPLb4pdEh2SD5IKLg4pfFUJ3Ol87R0bvJYTma6R9NPHv2rNOHdrYg47cUIxeKonINwmo04JZnR98Ob36ye10sBpKEeIzZkGHwRs4IBSck1ubruzuH16O/0IHGy9uG0X9DI5blJcVzMcs6FJzlQpQ8EaGMlJ4HPAs2eL6fSB3v6KzmmxdKmXVefP1KoxzFsiygZkaDPha+y9E0zfNyMpX6U6KMtXjmwldx8+uvv35zbuQcB3E4l1sbCXq+nXvx55ff0AjHAZQsY3R00RZEPPEVrp4bjXg8LjHUaFCJ5uXEy5cvE+d6P5lMNhmMJaWPPmOwlnhRBlAyGS9T342O6A2A3r9//6KMeCfuIF3XMQV7TncmqLLOyv/4J+CpKNY4Iz7/U7yJEMMhhghxsOM4Dq5AI8oT8bgTBfS6gHm54/CozDAF5r9UADHbLIbaxEZJ9lkBn2IQYuhAlUBqkE6nJdV1gyCQoPFZeKdyuZHFf+FVAYMNHiJyBbcQSFZNKBaLklArupIm8WwoY3H0e3SlnnKhULWqqoEULNeKilQIAhVUuAOx16NBMfUut9Jljc6qkuVb0GGIRTXrqv8BjUXoIqp+m1zJ25BUjYePgKZRWqAWCsDCJEOgCF1kIY2521YKJOgnsgYwnidIfhupPCY1gTXWooB48AUgkhJwFAQFSQvcMKICAfGwGVEGER8RCkGMuyKsrKwIsHMDlxyutAoQT2TQWAEjEhMC0J1WAoWcrLQYHSEErCj1CLKNddL8uroFjI0twRUERXLhZKuFdOgoOuZnIoHSGHMQk14QqhtbW0JRKbrwqSTH6u1/oPBapKFfgDBJE4fcarVaVAQltFet1oSw+zIchWORQCRJ4IHD0lZNUOB5QShuALMa6IwYkiaiDUahtuGwAmEXomnXau22V6t5nisjkYhBaxFHtR8R5qB5OMwr3qbnbRLVahtaTl9aWgKQHHV4/EpCepgkVqtebtY2a1VSALRtLC4RideRx9k0EzYPwqxUrXkkR4qCDFYXQxKKPmB/fgvioFdJAgnH8ySojQwTkox7TCFUpJNKogNJEy5rl+8UnsW3qRbLa/cAzZUJ6DMU+22WLy5vWjJ8uplbzsS9JjWQJYY5PT2FkChZ4XNQgk6ZzwTFr90L9ApCgueYMlQh1tiG2gEvNXkby9f3nGY9F3VGbbktV7kda7tCq9UCEnXf+VpMRUyWbm21aEHx/aKwAWplGfTtvSd+Z6qedcMfKNrZVhakMuj6AVPRKXEaUiKK52W+fE66GDPE2DBQSWI+i+Due9rdoCEkEd6GmQdNjl8VKDEL1rKt0NjSNBp74Cz7SoUXJ3uehU9jOgvexh48XT/LUmKaTkM432enmalHzPvPxOnsEvGVni5PPWolYkyF/k5+xalHro1ATOKSOMpXlEWWKyT+TSyPPcGyzxhaisCJtH7016snWqx7slW/SPodH7eYJ8P/k1oAAAAASUVORK5CYII=", "دمنهور": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEUlndxXX6dVY+4iL9MnX5qpinahqabOpXAMLTwfZIRIPF1XmdOBZmWesMUiGC8aIXYOFZsURGEaYH4mh7Qpk8NXPzNlUE1/hq6f1d/KrJoAAAD9/f0tqvMys/pOt+5wxeuU1Oqo2unT1NeJzOfHyM624+/q6erJ6O6VmqtxeIynqLMcaYpmZXsvmde2ucSIiJduhJYzc5xHSGUFBS2Li6RlvegQOE4tgrittLwlJTopl89QeJa6xc8VSmorneTa3eEpdqcmiLFnaI5XWG84OFTj3NcYVncHGycFFBwRQFvZ9PUup91XWY2ao60YGDUlJkhcwfGSenLq4tYKJjMsi8dERFjxyY4PN00XVXhdgZmQy93at43r1qwRQV0wNIcmbpwtpuB0d6dwedFlud2pqsqx1Nv21JUHC0sOGdceIUMkKHYqKoc0NrpeY3pbst2YlJqSmcfOxrgGAwcJDbARFqs+QFs+QmE2RMolbqAlib8njcE2ot1tXW55w9yAfIkDCsYW08aAAAAAgHRSTlPg/////////yJl/////////zxYor7//////wD/+f7+/v7+//7//v/+////b//7//////////0p////z///TO7//5P/////UQ8HLv/L/////////xv///8dYv////9B///T////////////////////////////////wLvx//////oemcYAAAfbSURBVHjazViHcttIEpUcN16OxkQEIogEwzIds0grS1ayZFtyWOf1Om++jb9+bwaACFCULd9tbV1XSSWBnIfu1z09r2fm0q9kM78RUH1xLrY/1f9roO78fItSQiiNfrfm57vvDLS8OPMpmWJra4vL7wC0dF35AGOEcEEog0+MM6YeUXp96bRAXaJCAQx3JLccQmXN4twRghIdJOmeCmi3pb9MGREOF650GXdrjmVJx0oCpK3dtwItz9EWofyAM4dZLheOJaSUNdeVB6uMwSfG8J4WnVt+M9C1Fu0hJunKF1grLWsLqOInS/AtJgg34KawBCE9SupvAqqDA0WzIx3EJJgmlzLthSLNkniFy3XotH4yUF0zwCUBNZxzlSxydfDdd+Vzg6sKkjBhIQEMbCnk+klAdeUMowyv5Eyta5RveM2ODes0vXa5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", "سبورتنج": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEVqIyJeVlDcoJ6WYWXQaGucm5mhnaBZSzQfWjCXGiHhu8VzmIiXlZwVIRpZkmgpYEZzOEaxdoXg59iPjHjNyLi8zcbIHy3He4c2jl2ozqy6u8CmOUTOhHouLS50eYOdRDkcgj1SUlJoZ2iNdHuXfYYAAAD2+vG2xcysucXy5+fP1tfHytPR2eTy19WntroDBxTZ5Orwyczy5NgBBQ8KiEfQ5tXr3OStx7O51cuaqbLtqKkxd09sh3HW+NhMZ0/Z+OYPaTSNJisUd0XvtrSSFRhzp4uLNTGOkpgMFSiwV1UyaklndXGKp4/Up6zyxboTdTixGCVTiWuTChKjrbnIxskRllKbm5yWtqusSE7Sh4xMdlOUaGurFhuudHVkaXaHmYyvCBet1bQtVzRbaXOTR1CpJi+rZVq549HJFyhWdmYXVy9Sk2pxlXjRmqXVtrDOlZRwOC+QOUWLVlaHjpenNzaOtpgDDSIsSS4qh05zl4eXyKiZ1KutaG63hoyzl5HFVVjmyWTYAAAAgHRSTlP++vf5/9+d////9/dw9P///Pv5///e////+eP//xb///88SW9xAP////7+/v7////+/v/Z//7+/////////////////////6r////////////////X/5f//////f///////////f///////////v//////qv/////////////+/33wPx8AAApaSURBVHjatdj5X+LWFgDwhATZnor7zHTavq2JCYaSPEMQMAgBprKIMHbYH8qgIygoVsel6vzrPecmLE7bX96n73xGw5Zvzr3n3Esc6oe/KKgffvrpR4hZ+PlpOn6cCng6O/18dnb2xWc/f/4M0I//W3yeBD4F6D9/FrOzL579waOpAIiexMeP/7UCHmW/+y4Lj7LZLDz7iMdJ4CujME8AyOOxT+IdiV/efRW/vMM3Z2Ym7/4yHe9mZgD6y6r2/4G+nfnwAf7Br5fxLXn3nzNT73yYipkPAP1tOma4qRAESR7kMQb2f/0b3g1yfxoAvXxhZeX1weLiwYHbZrPZFxiGob0U1LOZN+SgIB/44B27zQy3/c0b95s3ByQAOjhYWVk5sEIUBFGEXORwtbnbYZirqzoD/5p1mga07wZNkILidGwIAQiABPJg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", "سموحة": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEWkqaKeXl5eXVjX4+TRlJPXu8SJjZPNzb0SHSJ8LypFSjeXe528wr4ZGRqUlpueocQfG2BDP4NAQURlZmh3e4Z+gpKFHyHKe4fEhnyzucwAAAC6w9LS2Obx+PjEydbc4+nO1tlzd4/m6e5TV3EDBhWSl68WF05naYqlqbdHSG0yN1GGiaolJ1LGy+MICi+nqseJlo+qtrOEiZZaZXB6hJBrd3IUGCU2N2kLCUdkZ3Oapq6ipa85RFBLVlLCyMpGSVFWWId0h3UTFzObnaC0xbRUZVWWmZySo5QFBxeanabX5NczRTmdoaoqODFdYoceIlF2d6Q+Q2osK2d8gqaINjSdoKC+wcUlKjR7k4iIKiuKeXDs1dhrZVpjZ3KSR0eZo8UaIzU8U01LS4NbdGuSVVWCk3qYmsq7xeLNqK5sWlaLh3yhnLDLtLTotbXu2uIKExgRKBUiGVkjHmJDPXFYclxoaKN4k3yFfI64t+e70szGl5juyMrh6Nw7UjxjXW5iX4nhmmyIAAAAgHRSTlPw/+zr//9v/+X////cC5Tt//8mTN7c/////gD////+///+//7//v/+/v7+/////////////v7Z///+/6n//tv+////mf//lv/Zqv//q///////////mtz////////a/////////////////////////////////////////////1YJhzgAAAoOSURBVHjarZiJd9PGFoedAKW0fe3b3xska7Eqa7clS3qyhFUvteMSYychlIQkEPYdSssOXf71/u7ITuKQnNeewz05itZv7jZ37rh09iNJ6WyPpPb117UaDvPyw9d/WACq1QpEbU4454fenwF9V8j//pR8+t2+8HOA1KlEjYbjOI09iaKI35xd0o39K3Vf+AVA5wu5cOHcvFw4d+FCiZ/MpFTae3bh/J7w6/MAfbSofTTQt1P5/ns6Li3hr5Bz/zh79i9L33+5xB8vnfs7Ls8tLX259wI+IcGn334LUPk4qUiffHJelCRBUkSIjMtvpk/wV5l/GaBvjpITJ75hJVMSzPhqepXkn9G/TLFSuSzhyeWvLl8ulb744gv+6mUuAFVI5KnQOR9Tlkw/XlzMNS5tLVUjdfGqLvE35IqsKAqOokx/JHMgUeGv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", "طلائع الجيش": "data:image/png;base64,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", "مدينة نصر": "data:image/png;base64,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", "مصر للتأمين": "data:image/png;base64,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", "نيو جيزة": "data:image/png;base64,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", "هليوبوليس": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAABgFBMVEWgoZSp1Ljv42OhqXmfpaWXnaSyvcG+8dTx+frI1NoBAQHY5urk6u+2x8zP2uLDzdYAAA6PtbWNqauOyOuot7eKuc2WxdANFSpRWmun2fOY1fSy1NMDCBYHCSSwvcR1qLJ5tdOt5PduqMmCh5WEiJTDytB8hIttmqx4s7eImJaoq7HW1nQIERx5l5mKnaTO2I7z+dOKkpuipKbL2K1HSVuQpJW7xsjQ1Naux7XX8/QaGxt9vOCwxpAjJSZMVV2TmJyZ1NTQ49FYl7u01a6059DY6bHo6bGQmXOUl5qcoqjNy3Hm21Tj22vp5ZlqnceIjJGXm6CSnKOqq6vByq1ISUlJiKyZpm+XpKqEueKrunWovIqptLm18+LTyVTLz+Hh248wbYtGfaJdncJkZmd+goZyi5GHi4uBrsWatIujpKWirLGmzuXBzIXd2VrX5JDK88zx8roeICAfXIAyMzUhWXpLTWRaYmJTg59jY2VucnN8foN/pZt8wcJ+wOCHjWKAhYf5dCskAAAAgHRSTlP/////a5TZ//7+AP7+/v7/2f////z////////+///9/////7DA2Kr///z7/////P//y5j////S2f//B///EP9t//////////+Jmv///////3DWpP8n///T////0P////////8xZ/9r//9w2f///////wv/Hv//PP9AVFj/////Txh9m4EAAAbNSURBVHjatZeHf9Q2FMeBLgtZdm1LBttwti/AjfQuJUfCZZEdUkgIIayyoYyy6d7tv9735CXf+dL286G/DC/pe+/99CTrDhx+Tzpw+IjU8URHBvRZqmNScHJkhAB0PFfaOgEcObaPjg8JQJ++FwHoKOqHM7nOHR3SOakzZ46OFoBOZBqTPydOgcZOnz4xNgaXpwqNySb4e+K01JgqAL23UfvfQFevXHmaHH8+vDC5+dEXqM3Jzdmhlo+vbE5mAtDi4uLly78+/yp9+peua/rk7OGrmn728W2dUgNEDKpvfpg0mX2++PQy9Fmc1BQBKD07uzCLP9/p+u3pae3HBaLfqBlst7srjW3daJva9MLsNwuzv+SdjZPkZCYAJSfTJANSjdJpqjHO+C5njGTiu22DYotpaI06q0O8Ov6D/wDCI16fTaRrGiUBv8F5DSg0ocNzSljtxYvbH0/jPciXwiEBSQEoOzUIQS+gG2GMc0ZkW0WSBQ/kXXByFEiXzzRdw/bMKEMyUWKa6HxKpjRDlUHIgshMSEnXqoWBZynTkSAZj8lMQ+n5OWggKAiYpC6PAqENucOkv7cMlHcbG5JkMDOz3uTcpPumRkmtlnF0PjW1B6CN+/c34LDMbDsrESSR/UCUZIOCAfHW+Vu99Y3t8fHtdxukx1s5CEmM7pMaZQUHQFPnP5h/NTF+4cL97fVen9u88A6cBAtGgDQasCDh4CXZO/Dn9flXF8bv3t3a3u7t8SmOvsDYyxKSn1mQCpAcjiDzGarF5OfPX//ywvjWxYtbWxO9HljGiAkDlhScATZhxaYkFYQDlkZutkEt4ADo0KGLr+8CqD/V4rzdzfNjvE+GQLIq8sTg49o7Ozutqa9vzU9gRK/HJ3ow/+x2+0CXZ6WaFsoQCCuIzmT1a7ZbCWdiYhw0ASB4XuPtdj5ySKLZjC9AshJnilFh3OL9+dX1dQS9ebO+TIKA4WQmaomjS7qRgyQW+cU8ACtZEKyuvV3vYVS9ZUolpyjKjKSAkKOVQbRmW64brH3y9uDqam91fj6g1GOCWTByVAXBVVFHFJcMWMxI0YRYtiXcpTt31oL+6vJavx94lL4UrvXbVL9oNVMBUmoIWwQIstwYQAchRdDLmHrCsuC+ktsy2p2DqAQVk15aDR2azd+X4rXAdYVwXcfzPAdBlhWo7ZhS2SNATZC75Mee2/ipETnIEc0mgNAkXR23DITruG4wpqxmkFnYbIZh5HtxLB5+/6DuxU5Uj4Cd5JasyhkIIslBpKYOPrPD0IrChnC82BMPv30QxbFTr9dDUMcuVZJp4GsjBw0MPlokRL0uHFT92gqAohUENQHENKW4TVKKiBq1EgiryBV1IaKbNx0nihzfB1AUWVbY6SggA60tg9SICAdQ4IqoXr90qe7Hvo9xPYr8JdcFEtfU9c0sg0oeYTnCiDviJoKcOI59Zw7Civ2lwLVbvDRJmFGAjCqQcD0fhjyaA8MBBEffh1kDA8q0stvy/V0NsqFcQuFD7YDgAKnNwYkfhktVIKqASnWEoDCEkLCzhw5F0R8YUKMKlLwDMhBVQctyyroiDQYqaKU+5/u+CEMXQKQCZOQgwpQ6g2WHQSXK5ObmokfXrq1AQE7UtFxmycrOhh+6DYBYTZkirNVxqQeV7WFIcxgRTDYRYlEk01/PRh92YEZhNhjPauqktTt2ELthI/KSIkKz3GeQmGslr0k9m/3QlagguKVuiZjdteIZ1mgIXwoiE+KZYDB34L2mLv9DIBi20iTpdhmFmMJIjj+uIWi/Nbhm43qUg0xZCqw0/ylvdSxvBn3CtJw6+uU2YMbOlGbaIAiEuyd1O8U7T6yZWEA5OY4rIMmAgXOlD2NyI2HkZqPthoFvG3WnBkuA7TKZkPwTdtcuxaPBbCBG2jsd/oxEaGmLxzsdTEgI5nms+6TFSWkLGDBi5MpAeIuxUnI4ebsQFKIYhGeVApZOl0H37t0DiIkhcbO8KYb0GlDjgbAb3drAfpmyNDFZkQgyTdwMoeGwdyLlbbEuDYaqsstppTWUcKQSkDyFW+ZgcrjBabW63dJo5YmpSkFmeslqJh0i7bSGOPogJwWZGQifq8nJjZzd5XTomwQz9wfhGdV1FaSbg/nqBhnSICjRwDeaf/JnwGyipEe1UdLly9T8tyBjFAkWjaH2I0Gp6BCMIqYqnH1AjA/GRdFhwFT4sw+IJSLp1w2axpLdrQZV3cbwg7QbU4W1b/wHUCmuHJIVx+jURvk9SoZhVICST1Noynm6/iV9jeJRCSTvZaAKVUQpuzDlkwtloJpUpSeys5kMfQqCphWg96S/AbK6aNimjQP5AAAAAElFTkSuQmCC", "وي": "data:image/png;base64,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"};
function vlgo(){if(!document.querySelector('[data-isp]'))return;
document.querySelectorAll('#main .t').forEach(function(t){var sp=t.querySelector('span');if(!sp)return;var u=VLOGO[sp.textContent.trim()];if(!u)return;
var im=t.querySelector('img');
if(!im){var d=t.firstElementChild;if(d&&d.tagName!=='IMG'){im=document.createElement('img');im.alt='';t.insertBefore(im,d);d.remove();}}
if(!im)return;if(im.getAttribute('src')!==u){im.setAttribute('src',u);im.style.visibility='';}
im.style.borderRadius='0';im.style.background='transparent';im.style.objectFit='contain';im.style.width='38px';im.style.height='38px';});}

var RAW={},XDB=0;
var FR=null;function frm(){return FR||(FR=Promise.resolve(FDATA))}
var FDATA={"g":"2026-12-30T08:43Z","teams":{"1":{"n":"الأهلي","f":[{"d":"2026-11-23","opp":"بيراميدز","h":1,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-10","opp":"غزل المحلة","h":0,"s":[2,1],"r":"W","c":"دوري"},{"d":"2026-12-14","opp":"بترول أسيوط","h":1,"s":[4,1],"r":"W","c":"دوري"},{"d":"2026-12-24","opp":"سيراميكا كليوباترا","h":0,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-28","opp":"الاتحاد السكندري","h":1,"s":[3,0],"r":"W","c":"دوري"}]},"2":{"n":"الزمالك","f":[{"d":"2026-11-23","opp":"الجونة","h":0,"s":[2,1],"r":"W","c":"دوري"},{"d":"2026-12-09","opp":"المصري","h":1,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-14","opp":"سموحة","h":0,"s":[0,1],"r":"L","c":"دوري"},{"d":"2026-12-23","opp":"طلائع الجيش","h":1,"s":[1,0],"r":"W","c":"دوري"},{"d":"2026-12-27","opp":"بيراميدز","h":0,"s":[0,1],"r":"L","c":"دوري"}]},"7":{"n":"غزل المحلة","f":[{"d":"2026-12-02","opp":"سيراميكا كليوباترا","h":0,"s":[0,3],"r":"L","c":"كأس"},{"d":"2026-12-10","opp":"الأهلي","h":1,"s":[1,2],"r":"L","c":"دوري"},{"d":"2026-12-16","opp":"المصري","h":0,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-22","opp":"المقاولون العرب","h":1,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-28","opp":"الجونة","h":0,"s":[1,0],"r":"W","c":"دوري"}]},"8":{"n":"المصري","f":[{"d":"2026-11-24","opp":"بترول أسيوط","h":1,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-09","opp":"الزمالك","h":0,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-16","opp":"غزل المحلة","h":1,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-23","opp":"الجونة","h":1,"s":[5,2],"r":"W","c":"دوري"},{"d":"2026-12-29","opp":"مودرن سبورت","h":0,"s":[0,0],"r":"D","c":"دوري"}]},"11":{"n":"المقاولون العرب","f":[{"d":"2026-12-03","opp":"بترول أسيوط","h":0,"s":[2,0],"r":"W","c":"كأس"},{"d":"2026-12-08","opp":"سيراميكا كليوباترا","h":0,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-16","opp":"مودرن سبورت","h":1,"s":[1,3],"r":"L","c":"دوري"},{"d":"2026-12-22","opp":"غزل المحلة","h":0,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-28","opp":"أبو قير للأسمدة","h":1,"s":[1,0],"r":"W","c":"دوري"}]},"12":{"n":"القناة","f":[{"d":"2026-11-24","opp":"المقاولون العرب","h":0,"s":[1,2],"r":"L","c":"دوري"},{"d":"2026-12-09","opp":"مودرن سبورت","h":0,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-15","opp":"الاتحاد السكندري","h":1,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-22","opp":"البنك الأهلي","h":0,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-28","opp":"م.السـويس بتروجت","h":1,"s":[0,0],"r":"D","c":"دوري"}]},"13":{"n":"الاتحاد السكندري","f":[{"d":"2026-12-03","opp":"طلائع الجيش","h":0,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-08","opp":"الشرقية إنبي","h":1,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-15","opp":"القناة","h":0,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-24","opp":"زد","h":1,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-28","opp":"الأهلي","h":0,"s":[0,3],"r":"L","c":"دوري"}]},"150":{"n":"الشرقية إنبي","f":[{"d":"2026-12-02","opp":"الجونة","h":0,"s":[2,0],"r":"W","c":"كأس"},{"d":"2026-12-08","opp":"الاتحاد السكندري","h":0,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-16","opp":"طلائع الجيش","h":1,"s":[1,0],"r":"W","c":"دوري"},{"d":"2026-12-22","opp":"بترول أسيوط","h":0,"s":[2,1],"r":"W","c":"دوري"},{"d":"2026-12-27","opp":"البنك الأهلي","h":1,"s":[1,0],"r":"W","c":"دوري"}]},"304":{"n":"طلائع الجيش","f":[{"d":"2026-12-03","opp":"الاتحاد السكندري","h":1,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-08","opp":"وادي دجلة","h":1,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-16","opp":"الشرقية إنبي","h":0,"s":[0,1],"r":"L","c":"دوري"},{"d":"2026-12-23","opp":"الزمالك","h":0,"s":[0,1],"r":"L","c":"دوري"},{"d":"2026-12-29","opp":"سيراميكا كليوباترا","h":1,"s":[1,1],"r":"D","c":"دوري"}]},"610":{"n":"بترول أسيوط","f":[{"d":"2026-12-03","opp":"المقاولون العرب","h":1,"s":[0,2],"r":"L","c":"كأس"},{"d":"2026-12-10","opp":"زد","h":1,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-14","opp":"الأهلي","h":0,"s":[1,4],"r":"L","c":"دوري"},{"d":"2026-12-22","opp":"الشرقية إنبي","h":1,"s":[1,2],"r":"L","c":"دوري"},{"d":"2026-12-29","opp":"وادي دجلة","h":0,"s":[1,1],"r":"D","c":"دوري"}]},"617":{"n":"الجونة","f":[{"d":"2026-12-02","opp":"الشرقية إنبي","h":1,"s":[0,2],"r":"L","c":"كأس"},{"d":"2026-12-08","opp":"البنك الأهلي","h":0,"s":[0,3],"r":"L","c":"دوري"},{"d":"2026-12-15","opp":"أبو قير للأسمدة","h":1,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-23","opp":"المصري","h":0,"s":[2,5],"r":"L","c":"دوري"},{"d":"2026-12-28","opp":"غزل المحلة","h":1,"s":[0,1],"r":"L","c":"دوري"}]},"653":{"n":"م.السـويس بتروجت","f":[{"d":"2026-12-02","opp":"أبو قير للأسمدة","h":1,"s":[0,2],"r":"L","c":"كأس"},{"d":"2026-12-10","opp":"بيراميدز","h":1,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-14","opp":"زد","h":0,"s":[2,5],"r":"L","c":"دوري"},{"d":"2026-12-24","opp":"مودرن سبورت","h":1,"s":[0,1],"r":"L","c":"دوري"},{"d":"2026-12-28","opp":"القناة","h":0,"s":[0,0],"r":"D","c":"دوري"}]},"812":{"n":"أبو قير للأسمدة","f":[{"d":"2026-12-02","opp":"م.السـويس بتروجت","h":0,"s":[2,0],"r":"W","c":"كأس"},{"d":"2026-12-10","opp":"سموحة","h":1,"s":[1,0],"r":"W","c":"دوري"},{"d":"2026-12-15","opp":"الجونة","h":0,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-22","opp":"وادي دجلة","h":1,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-28","opp":"المقاولون العرب","h":0,"s":[0,1],"r":"L","c":"دوري"}]},"860":{"n":"سموحة","f":[{"d":"2026-12-01","opp":"البنك الأهلي","h":0,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-10","opp":"أبو قير للأسمدة","h":0,"s":[0,1],"r":"L","c":"دوري"},{"d":"2026-12-14","opp":"الزمالك","h":1,"s":[1,0],"r":"W","c":"دوري"},{"d":"2026-12-23","opp":"بيراميدز","h":1,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-29","opp":"زد","h":0,"s":[0,1],"r":"L","c":"دوري"}]},"1016":{"n":"وادي دجلة","f":[{"d":"2026-12-02","opp":"زد","h":0,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-08","opp":"طلائع الجيش","h":0,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-15","opp":"سيراميكا كليوباترا","h":1,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-22","opp":"أبو قير للأسمدة","h":0,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-29","opp":"بترول أسيوط","h":1,"s":[1,1],"r":"D","c":"دوري"}]},"1451":{"n":"بيراميدز","f":[{"d":"2026-12-01","opp":"مودرن سبورت","h":1,"s":[4,2],"r":"W","c":"كأس"},{"d":"2026-12-10","opp":"م.السـويس بتروجت","h":0,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-14","opp":"البنك الأهلي","h":1,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-23","opp":"سموحة","h":0,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-27","opp":"الزمالك","h":1,"s":[1,0],"r":"W","c":"دوري"}]},"1683":{"n":"زد","f":[{"d":"2026-12-02","opp":"وادي دجلة","h":1,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-10","opp":"بترول أسيوط","h":0,"s":[2,0],"r":"W","c":"دوري"},{"d":"2026-12-14","opp":"م.السـويس بتروجت","h":1,"s":[5,2],"r":"W","c":"دوري"},{"d":"2026-12-24","opp":"الاتحاد السكندري","h":0,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-29","opp":"سموحة","h":1,"s":[1,0],"r":"W","c":"دوري"}]},"2188":{"n":"البنك الأهلي","f":[{"d":"2026-12-01","opp":"سموحة","h":1,"s":[1,1],"r":"D","c":"كأس"},{"d":"2026-12-08","opp":"الجونة","h":1,"s":[3,0],"r":"W","c":"دوري"},{"d":"2026-12-14","opp":"بيراميدز","h":0,"s":[0,2],"r":"L","c":"دوري"},{"d":"2026-12-22","opp":"القناة","h":1,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-27","opp":"الشرقية إنبي","h":0,"s":[0,1],"r":"L","c":"دوري"}]},"12723":{"n":"سيراميكا كليوباترا","f":[{"d":"2026-12-02","opp":"غزل المحلة","h":1,"s":[3,0],"r":"W","c":"كأس"},{"d":"2026-12-08","opp":"المقاولون العرب","h":1,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-15","opp":"وادي دجلة","h":0,"s":[1,1],"r":"D","c":"دوري"},{"d":"2026-12-24","opp":"الأهلي","h":1,"s":[2,2],"r":"D","c":"دوري"},{"d":"2026-12-29","opp":"طلائع الجيش","h":0,"s":[1,1],"r":"D","c":"دوري"}]},"12724":{"n":"مودرن سبورت","f":[{"d":"2026-12-01","opp":"بيراميدز","h":0,"s":[2,4],"r":"L","c":"كأس"},{"d":"2026-12-09","opp":"القناة","h":1,"s":[0,0],"r":"D","c":"دوري"},{"d":"2026-12-16","opp":"المقاولون العرب","h":0,"s":[3,1],"r":"W","c":"دوري"},{"d":"2026-12-24","opp":"م.السـويس بتروجت","h":0,"s":[1,0],"r":"W","c":"دوري"},{"d":"2026-12-29","opp":"المصري","h":1,"s":[0,0],"r":"D","c":"دوري"}]}},"h2h":{"1016_12723":[{"d":"2026-12-15","h":"وادي دجلة","a":"سيراميكا كليوباترا","s":[1,1],"c":"دوري"}],"1016_12724":[{"d":"2026-09-09","h":"مودرن سبورت","a":"وادي دجلة","s":[2,1],"c":"دوري"}],"1016_1451":[{"d":"2026-10-29","h":"بيراميدز","a":"وادي دجلة","s":[2,1],"c":"دوري"}],"1016_1683":[{"d":"2026-08-21","h":"وادي دجلة","a":"زد","s":[0,0],"c":"دوري"},{"d":"2026-12-02","h":"زد","a":"وادي دجلة","s":[1,1],"c":"كأس"}],"1016_2188":[{"d":"2026-10-20","h":"وادي دجلة","a":"البنك الأهلي","s":[1,1],"c":"دوري"}],"11_1016":[{"d":"2026-09-15","h":"وادي دجلة","a":"المقاولون العرب","s":[0,2],"c":"دوري"}],"11_12":[{"d":"2026-11-24","h":"المقاولون العرب","a":"القناة","s":[2,1],"c":"دوري"}],"11_12723":[{"d":"2026-12-08","h":"سيراميكا كليوباترا","a":"المقاولون العرب","s":[0,0],"c":"دوري"}],"11_12724":[{"d":"2026-12-16","h":"المقاولون العرب","a":"مودرن سبورت","s":[1,3],"c":"دوري"}],"11_150":[{"d":"2026-10-19","h":"الشرقية إنبي","a":"المقاولون العرب","s":[0,3],"c":"دوري"}],"11_1683":[{"d":"2026-10-12","h":"المقاولون العرب","a":"زد","s":[1,1],"c":"دوري"}],"11_304":[{"d":"2026-08-22","h":"طلائع الجيش","a":"المقاولون العرب","s":[1,0],"c":"دوري"}],"11_610":[{"d":"2026-12-03","h":"بترول أسيوط","a":"المقاولون العرب","s":[0,2],"c":"كأس"}],"11_617":[{"d":"2026-09-02","h":"الجونة","a":"المقاولون العرب","s":[0,1],"c":"دوري"},{"d":"2026-10-08","h":"المقاولون العرب","a":"الجونة","s":[2,0],"c":"كأس"}],"11_812":[{"d":"2026-12-28","h":"المقاولون العرب","a":"أبو قير للأسمدة","s":[1,0],"c":"دوري"}],"12723_12724":[{"d":"2026-09-02","h":"سيراميكا كليوباترا","a":"مودرن سبورت","s":[2,0],"c":"دوري"}],"12_1016":[{"d":"2026-09-01","h":"وادي دجلة","a":"القناة","s":[0,0],"c":"دوري"}],"12_12723":[{"d":"2026-08-23","h":"سيراميكا كليوباترا","a":"القناة","s":[1,2],"c":"دوري"}],"12_12724":[{"d":"2026-11-03","h":"القناة","a":"مودرن سبورت","s":[1,0],"c":"كأس"},{"d":"2026-12-09","h":"مودرن سبورت","a":"القناة","s":[0,0],"c":"دوري"}],"12_13":[{"d":"2026-12-15","h":"القناة","a":"الاتحاد السكندري","s":[0,2],"c":"دوري"}],"12_1451":[{"d":"2026-10-07","h":"بيراميدز","a":"القناة","s":[3,2],"c":"كأس"}],"12_150":[{"d":"2026-10-30","h":"القناة","a":"الشرقية إنبي","s":[1,3],"c":"دوري"}],"12_1683":[{"d":"2026-09-17","h":"زد","a":"القناة","s":[2,1],"c":"دوري"}],"12_2188":[{"d":"2026-12-22","h":"البنك الأهلي","a":"القناة","s":[2,2],"c":"دوري"}],"12_304":[{"d":"2026-09-07","h":"القناة","a":"طلائع الجيش","s":[1,1],"c":"دوري"}],"12_617":[{"d":"2026-08-28","h":"القناة","a":"الجونة","s":[1,1],"c":"دوري"}],"12_653":[{"d":"2026-12-28","h":"القناة","a":"م.السـويس بتروجت","s":[0,0],"c":"دوري"}],"13_1016":[{"d":"2026-10-08","h":"الاتحاد السكندري","a":"وادي دجلة","s":[0,1],"c":"كأس"},{"d":"2026-11-23","h":"وادي دجلة","a":"الاتحاد السكندري","s":[1,1],"c":"دوري"}],"13_12723":[{"d":"2026-08-28","h":"الاتحاد السكندري","a":"سيراميكا كليوباترا","s":[1,3],"c":"دوري"}],"13_150":[{"d":"2026-12-08","h":"الاتحاد السكندري","a":"الشرقية إنبي","s":[2,2],"c":"دوري"}],"13_1683":[{"d":"2026-12-24","h":"الاتحاد السكندري","a":"زد","s":[2,0],"c":"دوري"}],"13_304":[{"d":"2026-10-30","h":"الاتحاد السكندري","a":"طلائع الجيش","s":[0,0],"c":"دوري"},{"d":"2026-12-03","h":"طلائع الجيش","a":"الاتحاد السكندري","s":[1,1],"c":"كأس"}],"13_610":[{"d":"2026-09-07","h":"الاتحاد السكندري","a":"بترول أسيوط","s":[1,0],"c":"دوري"}],"13_617":[{"d":"2026-10-13","h":"الاتحاد السكندري","a":"الجونة","s":[2,1],"c":"دوري"}],"13_812":[{"d":"2026-09-02","h":"أبو قير للأسمدة","a":"الاتحاد السكندري","s":[0,2],"c":"دوري"}],"1451_12723":[{"d":"2026-10-12","h":"بيراميدز","a":"سيراميكا كليوباترا","s":[4,1],"c":"دوري"}],"1451_12724":[{"d":"2026-12-01","h":"بيراميدز","a":"مودرن سبورت","s":[4,2],"c":"كأس"}],"1451_2188":[{"d":"2026-12-14","h":"بيراميدز","a":"البنك الأهلي","s":[2,0],"c":"دوري"}],"150_1016":[{"d":"2026-08-28","h":"الشرقية إنبي","a":"وادي دجلة","s":[1,3],"c":"دوري"}],"150_12723":[{"d":"2026-11-25","h":"الشرقية إنبي","a":"سيراميكا كليوباترا","s":[1,0],"c":"دوري"}],"150_12724":[{"d":"2026-10-12","h":"مودرن سبورت","a":"الشرقية إنبي","s":[3,2],"c":"دوري"}],"150_1451":[{"d":"2026-09-17","h":"الشرقية إنبي","a":"بيراميدز","s":[1,2],"c":"دوري"}],"150_1683":[{"d":"2026-09-09","h":"الشرقية إنبي","a":"زد","s":[2,1],"c":"دوري"}],"150_2188":[{"d":"2026-12-27","h":"الشرقية إنبي","a":"البنك الأهلي","s":[1,0],"c":"دوري"}],"150_304":[{"d":"2026-12-16","h":"الشرقية إنبي","a":"طلائع الجيش","s":[1,0],"c":"دوري"}],"150_610":[{"d":"2026-11-03","h":"الشرقية إنبي","a":"بترول أسيوط","s":[0,0],"c":"كأس"},{"d":"2026-12-22","h":"بترول أسيوط","a":"الشرقية إنبي","s":[1,2],"c":"دوري"}],"150_617":[{"d":"2026-12-02","h":"الجونة","a":"الشرقية إنبي","s":[0,2],"c":"كأس"}],"1683_12723":[{"d":"2026-10-31","h":"سيراميكا كليوباترا","a":"زد","s":[2,1],"c":"دوري"}],"1683_12724":[{"d":"2026-10-20","h":"زد","a":"مودرن سبورت","s":[3,2],"c":"دوري"}],"1_11":[{"d":"2026-09-09","h":"المقاولون العرب","a":"الأهلي","s":[1,1],"c":"دوري"},{"d":"2026-11-02","h":"الأهلي","a":"المقاولون العرب","s":[1,0],"c":"كأس"}],"1_12":[{"d":"2026-10-21","h":"الأهلي","a":"القناة","s":[3,3],"c":"دوري"}],"1_12723":[{"d":"2026-12-24","h":"سيراميكا كليوباترا","a":"الأهلي","s":[2,2],"c":"دوري"}],"1_12724":[{"d":"2026-10-29","h":"مودرن سبورت","a":"الأهلي","s":[0,1],"c":"دوري"}],"1_13":[{"d":"2026-12-28","h":"الأهلي","a":"الاتحاد السكندري","s":[3,0],"c":"دوري"}],"1_1451":[{"d":"2026-11-23","h":"الأهلي","a":"بيراميدز","s":[0,2],"c":"دوري"}],"1_150":[{"d":"2026-08-23","h":"الأهلي","a":"الشرقية إنبي","s":[3,2],"c":"دوري"}],"1_1683":[{"d":"2026-08-28","h":"زد","a":"الأهلي","s":[0,2],"c":"دوري"}],"1_2":[{"d":"2026-10-11","h":"الزمالك","a":"الأهلي","s":[0,2],"c":"دوري"}],"1_610":[{"d":"2026-10-07","h":"بترول أسيوط","a":"الأهلي","s":[0,5],"c":"كأس"},{"d":"2026-12-14","h":"الأهلي","a":"بترول أسيوط","s":[4,1],"c":"دوري"}],"1_7":[{"d":"2026-12-10","h":"غزل المحلة","a":"الأهلي","s":[1,2],"c":"دوري"}],"1_812":[{"d":"2026-09-15","h":"الأهلي","a":"أبو قير للأسمدة","s":[2,0],"c":"دوري"}],"1_860":[{"d":"2026-09-03","h":"الأهلي","a":"سموحة","s":[1,0],"c":"دوري"}],"2188_12723":[{"d":"2026-09-14","h":"سيراميكا كليوباترا","a":"البنك الأهلي","s":[2,0],"c":"دوري"}],"2188_12724":[{"d":"2026-10-08","h":"مودرن سبورت","a":"البنك الأهلي","s":[2,0],"c":"كأس"}],"2_1016":[{"d":"2026-11-02","h":"وادي دجلة","a":"الزمالك","s":[1,0],"c":"كأس"}],"2_11":[{"d":"2026-10-28","h":"الزمالك","a":"المقاولون العرب","s":[2,1],"c":"دوري"}],"2_13":[{"d":"2026-08-21","h":"الزمالك","a":"الاتحاد السكندري","s":[0,0],"c":"دوري"}],"2_1451":[{"d":"2026-12-27","h":"بيراميدز","a":"الزمالك","s":[1,0],"c":"دوري"}],"2_1683":[{"d":"2026-10-07","h":"الزمالك","a":"زد","s":[0,3],"c":"كأس"}],"2_2188":[{"d":"2026-08-26","h":"البنك الأهلي","a":"الزمالك","s":[0,3],"c":"دوري"}],"2_304":[{"d":"2026-12-23","h":"الزمالك","a":"طلائع الجيش","s":[1,0],"c":"دوري"}],"2_610":[{"d":"2026-10-20","h":"بترول أسيوط","a":"الزمالك","s":[0,1],"c":"دوري"}],"2_617":[{"d":"2026-11-23","h":"الجونة","a":"الزمالك","s":[1,2],"c":"دوري"}],"2_653":[{"d":"2026-08-31","h":"الزمالك","a":"م.السـويس بتروجت","s":[2,1],"c":"دوري"}],"2_7":[{"d":"2026-09-16","h":"غزل المحلة","a":"الزمالك","s":[0,1],"c":"دوري"}],"2_8":[{"d":"2026-12-09","h":"الزمالك","a":"المصري","s":[1,1],"c":"دوري"}],"2_812":[{"d":"2026-09-08","h":"الزمالك","a":"أبو قير للأسمدة","s":[2,0],"c":"دوري"}],"2_860":[{"d":"2026-12-14","h":"سموحة","a":"الزمالك","s":[1,0],"c":"دوري"}],"304_1016":[{"d":"2026-12-08","h":"طلائع الجيش","a":"وادي دجلة","s":[1,1],"c":"دوري"}],"304_12723":[{"d":"2026-12-29","h":"طلائع الجيش","a":"سيراميكا كليوباترا","s":[1,1],"c":"دوري"}],"304_12724":[{"d":"2026-11-25","h":"طلائع الجيش","a":"مودرن سبورت","s":[0,0],"c":"دوري"}],"304_1451":[{"d":"2026-10-20","h":"طلائع الجيش","a":"بيراميدز","s":[1,4],"c":"دوري"}],"304_1683":[{"d":"2026-09-01","h":"طلائع الجيش","a":"زد","s":[0,1],"c":"دوري"},{"d":"2026-11-04","h":"زد","a":"طلائع الجيش","s":[0,0],"c":"كأس"}],"304_2188":[{"d":"2026-10-13","h":"البنك الأهلي","a":"طلائع الجيش","s":[3,0],"c":"دوري"}],"304_653":[{"d":"2026-08-26","h":"م.السـويس بتروجت","a":"طلائع الجيش","s":[2,3],"c":"دوري"}],"304_860":[{"d":"2026-09-14","h":"طلائع الجيش","a":"سموحة","s":[0,1],"c":"دوري"}],"610_1016":[{"d":"2026-12-29","h":"وادي دجلة","a":"بترول أسيوط","s":[1,1],"c":"دوري"}],"610_12724":[{"d":"2026-09-15","h":"بترول أسيوط","a":"مودرن سبورت","s":[0,2],"c":"دوري"}],"610_1683":[{"d":"2026-12-10","h":"بترول أسيوط","a":"زد","s":[0,2],"c":"دوري"}],"610_2188":[{"d":"2026-08-31","h":"بترول أسيوط","a":"البنك الأهلي","s":[0,1],"c":"دوري"}],"610_617":[{"d":"2026-10-30","h":"بترول أسيوط","a":"الجونة","s":[1,1],"c":"دوري"}],"610_653":[{"d":"2026-08-22","h":"بترول أسيوط","a":"م.السـويس بتروجت","s":[1,1],"c":"دوري"}],"610_812":[{"d":"2026-10-13","h":"أبو قير للأسمدة","a":"بترول أسيوط","s":[1,2],"c":"دوري"}],"610_860":[{"d":"2026-08-26","h":"سموحة","a":"بترول أسيوط","s":[0,0],"c":"دوري"}],"617_12724":[{"d":"2026-08-23","h":"الجونة","a":"مودرن سبورت","s":[1,1],"c":"دوري"}],"617_1451":[{"d":"2026-09-09","h":"بيراميدز","a":"الجونة","s":[1,0],"c":"دوري"}],"617_2188":[{"d":"2026-12-08","h":"البنك الأهلي","a":"الجونة","s":[3,0],"c":"دوري"}],"617_653":[{"d":"2026-09-16","h":"الجونة","a":"م.السـويس بتروجت","s":[1,2],"c":"دوري"}],"617_812":[{"d":"2026-12-15","h":"الجونة","a":"أبو قير للأسمدة","s":[1,1],"c":"دوري"}],"617_860":[{"d":"2026-10-19","h":"الجونة","a":"سموحة","s":[0,2],"c":"دوري"}],"653_1016":[{"d":"2026-10-13","h":"م.السـويس بتروجت","a":"وادي دجلة","s":[2,2],"c":"دوري"}],"653_12723":[{"d":"2026-10-21","h":"سيراميكا كليوباترا","a":"م.السـويس بتروجت","s":[2,0],"c":"دوري"}],"653_12724":[{"d":"2026-12-24","h":"م.السـويس بتروجت","a":"مودرن سبورت","s":[0,1],"c":"دوري"}],"653_1451":[{"d":"2026-12-10","h":"م.السـويس بتروجت","a":"بيراميدز","s":[0,2],"c":"دوري"}],"653_1683":[{"d":"2026-12-14","h":"زد","a":"م.السـويس بتروجت","s":[5,2],"c":"دوري"}],"653_812":[{"d":"2026-12-02","h":"م.السـويس بتروجت","a":"أبو قير للأسمدة","s":[0,2],"c":"كأس"}],"653_860":[{"d":"2026-10-31","h":"م.السـويس بتروجت","a":"سموحة","s":[1,1],"c":"دوري"}],"7_11":[{"d":"2026-12-22","h":"غزل المحلة","a":"المقاولون العرب","s":[1,1],"c":"دوري"}],"7_12723":[{"d":"2026-12-02","h":"سيراميكا كليوباترا","a":"غزل المحلة","s":[3,0],"c":"كأس"}],"7_12724":[{"d":"2026-08-27","h":"مودرن سبورت","a":"غزل المحلة","s":[2,0],"c":"دوري"}],"7_13":[{"d":"2026-10-21","h":"غزل المحلة","a":"الاتحاد السكندري","s":[2,1],"c":"دوري"}],"7_1451":[{"d":"2026-08-22","h":"غزل المحلة","a":"بيراميدز","s":[0,3],"c":"دوري"}],"7_150":[{"d":"2026-09-01","h":"غزل المحلة","a":"الشرقية إنبي","s":[0,0],"c":"دوري"}],"7_2188":[{"d":"2026-09-07","h":"البنك الأهلي","a":"غزل المحلة","s":[3,1],"c":"دوري"}],"7_617":[{"d":"2026-12-28","h":"الجونة","a":"غزل المحلة","s":[0,1],"c":"دوري"}],"7_653":[{"d":"2026-11-25","h":"غزل المحلة","a":"م.السـويس بتروجت","s":[2,0],"c":"دوري"}],"7_8":[{"d":"2026-12-16","h":"المصري","a":"غزل المحلة","s":[2,2],"c":"دوري"}],"7_812":[{"d":"2026-10-08","h":"غزل المحلة","a":"أبو قير للأسمدة","s":[1,1],"c":"كأس"},{"d":"2026-10-31","h":"أبو قير للأسمدة","a":"غزل المحلة","s":[0,1],"c":"دوري"}],"7_860":[{"d":"2026-10-12","h":"سموحة","a":"غزل المحلة","s":[1,0],"c":"دوري"}],"812_1016":[{"d":"2026-12-22","h":"أبو قير للأسمدة","a":"وادي دجلة","s":[0,0],"c":"دوري"}],"812_12723":[{"d":"2026-11-03","h":"أبو قير للأسمدة","a":"سيراميكا كليوباترا","s":[0,2],"c":"كأس"}],"812_1451":[{"d":"2026-08-27","h":"بيراميدز","a":"أبو قير للأسمدة","s":[2,0],"c":"دوري"}],"812_1683":[{"d":"2026-11-24","h":"زد","a":"أبو قير للأسمدة","s":[0,0],"c":"دوري"}],"812_2188":[{"d":"2026-08-21","h":"أبو قير للأسمدة","a":"البنك الأهلي","s":[1,0],"c":"دوري"}],"812_860":[{"d":"2026-12-10","h":"أبو قير للأسمدة","a":"سموحة","s":[1,0],"c":"دوري"}],"860_12723":[{"d":"2026-09-08","h":"سموحة","a":"سيراميكا كليوباترا","s":[0,2],"c":"دوري"}],"860_1451":[{"d":"2026-11-03","h":"سموحة","a":"بيراميدز","s":[0,1],"c":"كأس"},{"d":"2026-12-23","h":"سموحة","a":"بيراميدز","s":[0,0],"c":"دوري"}],"860_1683":[{"d":"2026-12-29","h":"زد","a":"سموحة","s":[1,0],"c":"دوري"}],"860_2188":[{"d":"2026-11-24","h":"سموحة","a":"البنك الأهلي","s":[1,1],"c":"دوري"},{"d":"2026-12-01","h":"البنك الأهلي","a":"سموحة","s":[1,1],"c":"كأس"}],"8_11":[{"d":"2026-08-27","h":"المقاولون العرب","a":"المصري","s":[2,3],"c":"دوري"}],"8_12":[{"d":"2026-10-11","h":"القناة","a":"المصري","s":[1,1],"c":"دوري"}],"8_12723":[{"d":"2026-10-07","h":"سيراميكا كليوباترا","a":"المصري","s":[0,1],"c":"كأس"}],"8_12724":[{"d":"2026-12-29","h":"مودرن سبورت","a":"المصري","s":[0,0],"c":"دوري"}],"8_13":[{"d":"2026-09-15","h":"المصري","a":"الاتحاد السكندري","s":[0,2],"c":"دوري"}],"8_1451":[{"d":"2026-08-31","h":"المصري","a":"بيراميدز","s":[0,1],"c":"دوري"}],"8_2188":[{"d":"2026-10-28","h":"البنك الأهلي","a":"المصري","s":[1,1],"c":"دوري"}],"8_610":[{"d":"2026-11-24","h":"المصري","a":"بترول أسيوط","s":[2,0],"c":"دوري"}],"8_617":[{"d":"2026-12-23","h":"المصري","a":"الجونة","s":[5,2],"c":"دوري"}],"8_653":[{"d":"2026-09-07","h":"م.السـويس بتروجت","a":"المصري","s":[2,1],"c":"دوري"},{"d":"2026-11-04","h":"المصري","a":"م.السـويس بتروجت","s":[0,0],"c":"كأس"}],"8_812":[{"d":"2026-10-19","h":"المصري","a":"أبو قير للأسمدة","s":[1,1],"c":"دوري"}],"8_860":[{"d":"2026-08-22","h":"المصري","a":"سموحة","s":[1,0],"c":"دوري"}]}};
async function xd(){
 if(XDB)return;XDB=1;
 try{await xd2()}catch(e){}finally{XDB=0}
}
async function xd2(){
 var st=null;try{st=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch(e){return}
 if(!st||!st.detail||!/^egy/.test(st.detail.slug||''))return;
 var id=String(st.detail.id||'').replace(/^epl/,'');
 if(!id||document.getElementById('xdi'))return;
 var raw=null;for(var k in RAW){var f=(RAW[k]||[]).filter(function(e){return String(e.id)===id});if(f.length){raw=f[0];break}}
 if(!raw){
  var cf=CF[st.detail.slug]||null,comp=cf?cf[0]:3,n0=Date.now();
  for(var i=-2;i<=2&&!raw;i++){
   try{var arr=await fetch(EP+'Auth/'+comp+'/matches/'+new Date(n0+i*864e5).toISOString().slice(0,10)).then(function(r){return r.json()});
   var f2=(arr||[]).filter(function(e){return String(e.id)===id});if(f2.length)raw=f2[0];}catch(e){}
  }
 }
 if(!raw)return;
 if(document.getElementById('xdi'))return;
 var rows=[];
 if(raw.stadiumName)rows.push(['الملعب',String(raw.stadiumName).replace(/\s*\(.*?\)\s*$/,'')]);
 if(raw.refereeName)rows.push(['الحكم',raw.refereeName]);
 if(raw.roundName)rows.push(['الجولة',raw.roundName]);
 if(raw.homeTeamFormationName||raw.awayTeamFormationName)rows.push(['التشكيل',(raw.homeTeamFormationName||'-')+' / '+(raw.awayTeamFormationName||'-')]);
 var esc=function(s){return String(s).replace(/[<>&]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;'}[c]})};
 var FJ=await frm();
 var secs='';
 if(rows.length)secs+='<div class="hh" style="margin-top:14px"><b>بيانات المباراة</b></div><div style="padding:0 12px"><div style="background:#1b1e2b;border-radius:12px;padding:4px 12px">'+rows.map(function(r){return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px"><span style="opacity:.65">'+esc(r[0])+'</span><span style="font-weight:600;text-align:left">'+esc(r[1])+'</span></div>'}).join('')+'</div><div class="empty" style="font-size:12px;padding:8px 2px">المصدر: رابطة الأندية المصرية المحترفة</div></div>';
 if(FJ&&FJ.teams){
  var bdg=function(r){var m={W:['ف','#16a34a'],D:['ت','#6b7280'],L:['خ','#dc2626']}[r];return '<span style="width:22px;height:22px;border-radius:50%;background:'+m[1]+';color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">'+m[0]+'</span>'};
  var frow=function(tid){var t=FJ.teams[String(tid)];if(!t||!t.f||!t.f.length)return '';var b=t.f.map(function(g){return '<span title="'+esc(g.d+' · '+g.opp+' · '+g.s[0]+'-'+g.s[1]+' · '+g.c)+'">'+bdg(g.r)+'</span>'}).join('');return '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;font-size:14px"><span style="font-weight:600">'+esc(t.n)+'</span><span style="display:inline-flex;gap:5px;direction:ltr">'+b+'</span></div>'};
  var fs=frow(raw.homeTeamId)+frow(raw.awayTeamId);
  if(fs)secs+='<div class="hh" style="margin-top:14px"><b>آخر 5 مباريات</b></div><div style="padding:0 12px"><div style="background:#1b1e2b;border-radius:12px;padding:4px 12px">'+fs+'</div></div>';
  var kk=[String(raw.homeTeamId),String(raw.awayTeamId)].sort().join('_'),hh2=(FJ.h2h&&FJ.h2h[kk])||[];
  var hx=hh2.length?hh2.map(function(g){return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:13px"><span style="opacity:.65">'+esc(g.d+' · '+g.c)+'</span><span style="font-weight:600">'+esc(g.h)+' '+g.s[0]+' - '+g.s[1]+' '+esc(g.a)+'</span></div>'}).join(''):'<div style="padding:10px 0;font-size:13px;opacity:.65">لا توجد مواجهات سابقة هذا الموسم</div>';
  secs+='<div class="hh" style="margin-top:14px"><b>المواجهات المباشرة هذا الموسم</b></div><div style="padding:0 12px"><div style="background:#1b1e2b;border-radius:12px;padding:4px 12px">'+hx+'</div></div>';
 }
 if(!secs)return;
 var el=document.createElement('div');el.id='xdi';
 el.innerHTML=secs;
 var M2=document.getElementById('main');if(M2)M2.appendChild(el);
}

new MutationObserver(function(){tag();tnm();vlgo();xd()}).observe(document.documentElement,{childList:true,subtree:true});
})();

;(function(){
try{
var sty=document.createElement('style');
sty.textContent='.bdg.pre{background:transparent!important;color:#4d97ff!important;border:1px solid #4d97ff;box-sizing:border-box}#trfbar{padding:8px 12px 0}#trfem{padding:24px 12px;text-align:center;opacity:.7}';
document.head.appendChild(sty);
var TR=/انتقال|الانتقال|صفقة|تعاقد|التعاقد|ينضم|انضمام|ينتقل|يرحل|رحيل|إعارة|يعار|الميركاتو|يضم|تجديد عقد|transfer|signs?\b|signing|loan|deal/i;
var mode=0,busy=false;
function ap(){
 if(busy)return;busy=true;
 try{
  var m=document.getElementById('main');if(!m)return;
  var t;try{t=tab}catch(e){return}
  var items=m.querySelectorAll('.news[data-n]'),bar=document.getElementById('trfbar');
  if((t!=='news'&&t!=='egypt')||!items.length){if(bar)bar.remove();return}
  if(!bar){bar=document.createElement('div');bar.id='trfbar';bar.className='chips';m.insertBefore(bar,m.firstChild)}
  var h='<button class="chip'+(mode?'':' on')+'" data-trf="0">كل الأخبار</button><button class="chip'+(mode?' on':'')+'" data-trf="1">الانتقالات</button>';
  if(bar.dataset.h!==h){bar.innerHTML=h;bar.dataset.h=h}
  var shown=0;
  items.forEach(function(el){var n;try{n=NW[el.dataset.n]}catch(e){}var tx=n?((n.title||'')+' '+(n.body||'')):el.textContent;var ok=!mode||TR.test(tx);el.style.display=ok?'':'none';if(ok)shown++});
  var em=document.getElementById('trfem');
  if(mode&&!shown){if(!em){em=document.createElement('div');em.id='trfem';em.textContent='لا توجد أخبار انتقالات حاليا';bar.after(em)}}else if(em)em.remove();
 }finally{busy=false}
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-trf]');
 if(b){mode=+b.dataset.trf;ap();return}
 if(e.target.closest&&e.target.closest('[data-tab]'))mode=0;
});
new MutationObserver(function(){ap()}).observe(document.getElementById('main')||document.documentElement,{childList:true});
}catch(e){}
})();

;(function(){
try{
if(!window.VX)return;
VX.l=function(slug){
 var c=({'egy.lc':1673})[slug];if(!c)return Promise.resolve(null);
 return fetch('https://egypl-api.azurewebsites.net/Auth/'+c+'/Scorrer').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(a){
  if(!a||!a.length)return null;
  var g=a.filter(function(x){return x&&x.name&&x.goals>0}).sort(function(x,y){return y.goals-x.goals||x.played-y.played}).slice(0,25).map(function(x){return{id:'',name:x.name,team:x.teamName||'',logo:'',photo:'',value:x.goals,matches:x.played}});
  return{year:0,goals:g,assists:[]};
 }).catch(function(){return null});
};
}catch(e){}
})();
;(function(){
try{
var API='https://webws.365scores.com/web/',Q='appTypeId=5&langId=27&timezoneName=Africa/Cairo&userCountryId=21',CUP={'egy.lc':7808,'egy.1':6994};
var gl={},glT={},gc={},mid=null,busy=0,sty=document.createElement('style');
sty.textContent='#xc365 .cx{background:var(--card);border-radius:12px;padding:6px 12px;margin:0 12px}#xc365 .er{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(128,128,128,.18);font-size:13px}#xc365 .er:last-child{border-bottom:0}#xc365 .et{min-width:34px;opacity:.65;direction:ltr;text-align:center}#xc365 .en{flex:1}#xc365 .en small{display:block;opacity:.6;font-size:11px}#xc365 .lh{font-weight:700;padding:8px 0 4px;font-size:14px}#xc365 .lr{display:flex;gap:8px;padding:5px 0;font-size:13px;border-bottom:1px solid rgba(128,128,128,.12)}#xc365 .lr b{min-width:22px;opacity:.7;direction:ltr;text-align:center}#xc365 .lr small{opacity:.6;margin-inline-start:auto}#xc365 .sr{padding:7px 0;font-size:13px}#xc365 .sv{display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px}#xc365 .sv span:nth-child(2){font-weight:400;opacity:.75}#xc365 .sb{display:flex;height:5px;gap:3px;direction:ltr}#xc365 .sb i{display:block;border-radius:3px;background:rgba(128,128,128,.35)}#xc365 .sb i.w{background:var(--red)}#xc365 .src{text-align:center;font-size:11px;opacity:.55;padding:8px 12px}';
document.head.appendChild(sty);
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function J(u){return fetch(API+u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function nz(s){return String(s||'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[^\u0600-\u06FFa-z0-9 ]/gi,' ').toLowerCase().replace(/\s+/g,' ').trim()}
var STOP={'نادي':1,'فريق':1,'منتخب':1,'sc':1,'fc':1};
function tk(s){return nz(s).split(' ').map(function(w){return w.replace(/^ال/,'')}).filter(function(w){return w.length>1&&!STOP[w]})}
function ov(a,b){var A=tk(a),B=tk(b);return A.some(function(w){return B.indexOf(w)>=0})}
function games(cp){
 if(gl[cp]&&Date.now()-glT[cp]<9e4)return Promise.resolve(gl[cp]);
 var c='&competitions='+cp+'&showOdds=false&games=60';
 return Promise.all(['games/results/?','games/fixtures/?','games/current/?'].map(function(p){return J(p+Q+c).then(function(d){return d.games||[]}).catch(function(){return[]})})).then(function(r){var m={};r.forEach(function(a){a.forEach(function(g){m[g.id]=g})});gl[cp]=Object.keys(m).map(function(k){return m[k]});glT[cp]=Date.now();return gl[cp]});
}
function find(m,L){
 var t=Date.parse(m.date),b=null,bd=1e18;
 L.forEach(function(g){
  var h=g.homeCompetitor.name,a=g.awayCompetitor.name;
  var ok=(ov(m.home.name,h)&&ov(m.away.name,a))||(ov(m.home.name,a)&&ov(m.away.name,h));
  if(!ok)return;
  var d=isFinite(t)?Math.abs(Date.parse(g.startTime)-t):0;
  if(d<bd){bd=d;b=g}
 });
 return (b&&(!isFinite(t)||bd<2*864e5))?b:null;
}
function det(id){
 var c=gc[id];if(c&&Date.now()-c.t<(c.fin?6e5:2e4))return c.p;
 var p=Promise.all([J('game/?'+Q+'&gameId='+id+'&topBookmaker=0'),J('game/stats/?'+Q+'&games='+id).catch(function(){return null})]).then(function(r){var g=r[0].game;if(gc[id])gc[id].fin=/انتهت|بعد/.test(g.statusText||'');return{g:g,s:r[1]}});
 gc[id]={t:Date.now(),p:p,fin:0};
 p.catch(function(){delete gc[id]});
 return p;
}
function html(o){
 var g=o.g,H=g.homeCompetitor,A=g.awayCompetitor,mem={};
 (g.members||[]).forEach(function(x){mem[x.id]=x});
 function nm(id){var x=mem[id];return x?(x.name||x.shortName||''):''}
 function team(id){return id===H.id?H.name:id===A.id?A.name:''}
 var out='';
 var ev=(g.events||[]).slice().sort(function(a,b){return (a.gameTime-b.gameTime)||((a.order||0)-(b.order||0))});
 var rows=ev.map(function(e){
  var t=e.eventType||{},ic='',tx='',p=nm(e.playerId),x2=e.extraPlayers&&e.extraPlayers[0]?nm(e.extraPlayers[0]):'';
  if(t.id===1){var sub=t.subTypeName||'';ic='⚽';tx=p+(/عكس/.test(sub)?' (عكسي)':/جزاء/.test(sub)?' (ركلة جزاء)':'');if(x2&&!/عكس/.test(sub))tx+='<small>صناعة: '+esc(x2)+'</small>';}
  else if(t.id===2){ic='🟨';tx=p}
  else if(t.id===3){ic='🟥';tx=p}
  else if(t.id===1000){ic='🔁';tx=p?('دخل: '+p):'تبديل';if(x2)tx+='<small>خرج: '+esc(x2)+'</small>';}
  else return '';
  if(!p&&t.id!==1000)return '';
  var tt=t.id===1&&1?esc(tx).replace(/&lt;small&gt;/g,'<small>').replace(/&lt;\/small&gt;/g,'</small>'):tx;
  return '<div class="er"><span class="et">'+esc(e.gameTimeDisplay||e.gameTime+"'")+'</span><span>'+ic+'</span><span class="en">'+fix(tx,p,x2,t)+'<small>'+esc(team(e.competitorId))+'</small></span></div>';
 }).filter(Boolean);
 function fix(tx,p,x2,t){
  if(t.id===1){var sub=t.subTypeName||'';return esc(p)+(/عكس/.test(sub)?' (عكسي)':/جزاء/.test(sub)?' (ركلة جزاء)':'')+(x2&&!/عكس/.test(sub)?'<small>صناعة: '+esc(x2)+'</small>':'')}
  if(t.id===1000)return (p?'دخل: '+esc(p):'تبديل')+(x2?'<small>خرج: '+esc(x2)+'</small>':'');
  return esc(p);
 }
 if(rows.length)out+='<div class="hh" style="margin-top:14px"><b>أحداث المباراة</b></div><div class="cx">'+rows.join('')+'</div>';
 function lu(C){
  var L=C.lineups;if(!L||!L.members||!L.members.length)return '';
  var st=L.members.filter(function(m){return m.status===1}),sb=L.members.filter(function(m){return m.status===2});
  if(!st.length)return '';
  function row(m){var x=mem[m.id]||{};return '<div class="lr"><b>'+esc(x.jerseyNumber!=null?x.jerseyNumber:'')+'</b><span>'+esc(x.name||x.shortName||'')+'</span><small>'+esc((m.position&&m.position.name)||'')+'</small></div>'}
  return '<div class="lh">'+esc(C.name)+(L.formation?' · '+esc(L.formation):'')+'</div>'+st.map(row).join('')+(sb.length?'<div class="lh" style="font-size:12px;opacity:.75">البدلاء</div>'+sb.map(row).join(''):'');
 }
 var lh=lu(H),la=lu(A);
 if(lh||la)out+='<div class="hh" style="margin-top:14px"><b>التشكيلة</b></div><div class="cx">'+lh+(lh&&la?'<div style="height:10px"></div>':'')+la+'</div>';
 var S=o.s&&o.s.statistics;
 if(S&&S.length){
  var by={},ord=[];
  S.forEach(function(s){if(!by[s.id]){by[s.id]={n:s.name,o:s.order||0,v:{}};ord.push(s.id)}by[s.id].v[s.competitorId]=s.value});
  var sr=ord.map(function(k){return by[k]}).filter(function(r){return r.v[H.id]!=null&&r.v[A.id]!=null}).sort(function(a,b){return a.o-b.o}).slice(0,14).map(function(r){
   var a=parseFloat(r.v[H.id])||0,b=parseFloat(r.v[A.id])||0,t=a+b,pa=t?a/t*100:50;
   return '<div class="sr"><div class="sv"><span>'+esc(r.v[H.id])+'</span><span>'+esc(r.n)+'</span><span>'+esc(r.v[A.id])+'</span></div><div class="sb"><i class="'+(a>=b?'w':'')+'" style="width:'+pa+'%"></i><i class="'+(b>a?'w':'')+'" style="width:'+(100-pa)+'%"></i></div></div>';
  });
  if(sr.length)out+='<div class="hh" style="margin-top:14px"><b>إحصائيات المباراة</b></div><div class="cx"><div class="sv" style="padding-top:8px"><span>'+esc(H.name)+'</span><span></span><span>'+esc(A.name)+'</span></div>'+sr.join('')+'</div>';
 }
 if(!out)return '';
 return out+'<div class="src">المصدر: 365Scores</div>';
}
function put(h){
 var M=document.getElementById('main');if(!M)return;
 var el=document.getElementById('xc365');
 if(!h){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='xc365';var x=document.getElementById('xdi');if(x)M.insertBefore(el,x);else M.appendChild(el)}
 if(el.dataset.h!==h){el.innerHTML=h;el.dataset.h=h}
 [].forEach.call(M.children,function(c){
  var t=c.textContent||'',hid=0;
  if(/^\s*المصدر لا يوفر أحداث/.test(t)&&h.indexOf('أحداث المباراة')>=0)hid=1;
  else if(/^\s*التشكيل غير متاح/.test(t)&&h.indexOf('<b>التشكيلة')>=0)hid=1;
  else if(/تفاصيل المباراة غير متاحة/.test(t)&&c.className==='empty')hid=1;
  if(hid){c.style.display='none';var p=c.previousElementSibling;if(p&&p.className==='lg')p.style.display='none'}
 });
}
async function run(){
 if(busy)return;busy=1;
 try{
  var d;try{d=detail}catch(e){d=null}
  if(!d||!CUP[d.slug]){put('');mid=null;return}
  var key=d.slug+'|'+d.id,m;try{m=MM[key]}catch(e){m=null}
  if(!m||!m.home||!m.away){return}
  var id=mid&&mid.k===key?mid.id:null;
  if(!id){var g=find(m,await games(CUP[d.slug]));if(!g)return;id=g.id;mid={k:key,id:id}}
  var o=await det(id);
  var d2;try{d2=detail}catch(e){d2=null}
  if(!d2||d2.slug+'|'+d2.id!==key)return;
  put(html(o));
 }catch(e){}finally{busy=0}
}
new MutationObserver(function(){run()}).observe(document.getElementById('main')||document.documentElement,{childList:true});
setInterval(function(){run()},20000);
run();
window.X365={games:games,find:find,det:det,ov:ov,CUP:CUP};
}catch(e){}
})();

;(function(){
try{
if(!window.VX||!VX.m||!window.X365)return;
var X=X365,old=VX.m,rd=0;
function goalsOf(m,s){
 return X.games(X.CUP[s]).then(function(L){
  var g=X.find(m,L);if(!g)return null;
  return X.det(g.id).then(function(o){
   var G=o.g,H=G.homeCompetitor,A=G.awayCompetitor;
   var st=X.ov(m.home.name,H.name)&&X.ov(m.away.name,A.name);
   var mem={};(G.members||[]).forEach(function(x){mem[x.id]=x});
   var out=[];
   (G.events||[]).slice().sort(function(a,b){return (a.gameTime-b.gameTime)||((a.order||0)-(b.order||0))}).forEach(function(e){
    var t=e.eventType||{};if(t.id!==1)return;
    var sub=t.subTypeName||'';if(/ترجيح/.test(sub))return;
    var p=mem[e.playerId];if(!p)return;
    var side=e.competitorId===H.id?(st?m.home:m.away):e.competitorId===A.id?(st?m.away:m.home):null;if(!side)return;
    out.push({team:side.id,pid:'',player:p.name||p.shortName||'',minute:String(Math.round(e.gameTime))+(e.addedTime>0?'+'+e.addedTime:''),own:/عكس/.test(sub)});
   });
   return out;
  });
 }).catch(function(){return null});
}
VX.m=async function(s,q){
 var r=await old(s,q);
 if(!r||!X.CUP[s])return r;
 try{
  var jobs=r.filter(function(m){return m.status!=='upcoming'&&((m.home.score||0)+(m.away.score||0))>0}).map(function(m){
   return goalsOf(m,s).then(function(gs){if(gs&&gs.length){m.goals=gs;return 1}return 0});
  });
  if(!jobs.length)return r;
  var all=Promise.all(jobs);
  var res=await Promise.race([all,new Promise(function(x){setTimeout(function(){x(null)},4500)})]);
  if(res===null)all.then(function(){try{if(typeof drawList==='function'&&typeof allDay!=='undefined'&&tab==='matches'&&!detail)drawList()}catch(e){}});
 }catch(e){}
 return r;
};
}catch(e){}
})();
// transfers tab (trf)
(function(){
try{
function trfCss(){var s=document.createElement('style');s.textContent='.tfhead{margin:16px 16px 4px;font-size:19px;font-weight:800}.tfsrc{margin:0 16px 10px;color:var(--mut);font-size:12px}.tfc{background:var(--card);margin:10px 16px;border-radius:14px;padding:4px 12px 8px}.tfh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 2px 8px;font-weight:800;font-size:15px;border-bottom:1px solid rgba(128,128,150,.25)}.tfh small{color:var(--mut);font-weight:600;font-size:12px}.tfr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 2px;font-size:14px}.tfr+.tfr{border-top:1px solid rgba(128,128,150,.12)}.tfr b{font-weight:600}.tfr small{color:var(--mut);font-size:12.5px;text-align:left;max-width:55%}.tfn{padding:8px 2px;font-size:13px;color:var(--mut)}html[data-theme=light] .tfc{background:#fff}';document.head.appendChild(s)}
function trfH(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function trfRender(){var M=document.getElementById('main');M.innerHTML='<div class="empty">جاري التحميل...</div>';
fetch('transfers.json?x='+Date.now()).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
var h='<div class="tfhead">الانتقالات</div><div class="tfsrc">'+trfH(j.season||'')+' · '+trfH(j.credit||'')+'</div>';
(j.groups||[]).forEach(function(g){h+='<div class="tfc"><div class="tfh"><span>'+trfH(g.club)+'</span><small>'+((g.items&&g.items.length)||'')+'</small></div>';
if(g.note)h+='<div class="tfn">'+trfH(g.note)+'</div>';
(g.items||[]).forEach(function(it){h+='<div class="tfr"><b>'+trfH(it.p)+'</b><small>من '+trfH(it.from)+'</small></div>'});
h+='</div>'});
M.innerHTML=h||'<div class="empty">لا توجد بيانات</div>'}).catch(function(){M.innerHTML='<div class="empty">تعذر التحميل</div>'})}
function trfGo(){try{window.SHOWALL=false;article=null;detail=null;lg=null;player=null;club=null;grpIdx=0;hist=[];tab='transfers'}catch(e){}
document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.tab==='transfers')});
var l=document.getElementById('lsel');if(l)l.style.display='none';var q=document.getElementById('q');if(q&&q.parentNode)q.parentNode.style.display='none';var ld=document.getElementById('lead');if(ld)ld.style.display='none';
scrollTo(0,0);trfRender()}
function trfInit(){var nav=document.querySelector('nav');
if(!nav)return false;if(nav.querySelector('[data-tab=transfers]'))return true;var b=document.createElement('button');b.dataset.tab='transfers';b.textContent='الانتقالات';nav.insertBefore(b,nav.querySelector('a.fb')||null);
b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();trfGo()},true);return true}
function trfBoot(n){if(trfInit())return;if((n||0)<80)setTimeout(function(){trfBoot((n||0)+1)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){trfBoot()});else trfBoot();
addEventListener('load',function(){trfBoot()});
trfCss();
}catch(e){}
})();

;(function(){
try{
function rtgCss(){var s=document.createElement('style');s.textContent='.rtghead{margin:16px 16px 4px;font-size:19px;font-weight:800}.rtgsrc{margin:0 16px 10px;color:var(--mut);font-size:12px}.rtgc{background:var(--card);margin:10px 16px;border-radius:14px;padding:4px 12px}.rtgr{display:flex;align-items:center;gap:10px;padding:9px 2px;font-size:14px}.rtgr+.rtgr{border-top:1px solid rgba(128,128,150,.12)}.rtgr img{width:40px;height:40px;border-radius:50%;background:rgba(128,128,150,.15)}.rtgk{min-width:26px;text-align:center;color:var(--mut);font-weight:700;font-size:13px}.rtgn{flex:1;min-width:0}.rtgn b{display:block;font-weight:700;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rtgn small{color:var(--mut);font-size:12.5px}.rtgv{background:var(--red);color:#fff;font-weight:800;font-size:13.5px;border-radius:9px;padding:4px 8px;min-width:44px;text-align:center}html[data-theme=light] .rtgc{background:#fff}';document.head.appendChild(s)}
function rtgH(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rtgRender(){var M=document.getElementById('main');M.innerHTML='<div class="empty">جاري التحميل...</div>';
fetch('ratings.json?x='+Date.now()).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
var h='<div class="rtghead">تقييمات اللاعبين</div><div class="rtgsrc">الدوري المصري 2026/2027 · المصدر: '+rtgH(j.src||'FotMob')+'</div>';
h+='<div class="rtgc">';
(j.players||[]).forEach(function(p){h+='<div class="rtgr"><span class="rtgk">'+p.rank+'</span><img loading="lazy" src="'+rtgH(p.img)+'" alt="" onerror="this.style.visibility='+"'hidden'"+'"><span class="rtgn"><b>'+rtgH(p.name)+'</b><small>'+rtgH(p.team)+(p.motm?' · أفضل لاعب في المباراة '+p.motm+' مرات':'')+'</small></span><span class="rtgv">'+Number(p.rating).toFixed(2)+'</span></div>'});
h+='</div>';
M.innerHTML=h||'<div class="empty">لا توجد بيانات</div>'}).catch(function(){M.innerHTML='<div class="empty">تعذر التحميل</div>'})}
function rtgGo(){try{window.SHOWALL=false;article=null;detail=null;lg=null;player=null;club=null;grpIdx=0;hist=[];tab='ratings'}catch(e){}
document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.tab==='ratings')});
var l=document.getElementById('lsel');if(l)l.style.display='none';var q=document.getElementById('q');if(q&&q.parentNode)q.parentNode.style.display='none';var ld=document.getElementById('lead');if(ld)ld.style.display='none';
scrollTo(0,0);rtgRender()}
function rtgInit(){var nav=document.querySelector('nav');
if(!nav)return false;if(nav.querySelector('[data-tab=ratings]'))return true;var b=document.createElement('button');b.dataset.tab='ratings';b.textContent='التقييمات';nav.insertBefore(b,nav.querySelector('a.fb')||null);
b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();rtgGo()},true);return true}
function rtgBoot(n){if(rtgInit())return;if((n||0)<80)setTimeout(function(){rtgBoot((n||0)+1)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){rtgBoot()});else rtgBoot();
addEventListener('load',function(){rtgBoot()});
rtgCss();
}catch(e){}
})();

;(function(){try{var s=document.createElement('style');s.textContent='html[data-theme=light] #xdi div[style*="#1b1e2b"]{background:#fff!important;border:1px solid rgba(16,20,40,.08)}html[data-theme=light] #xdi div[style*="255,255,255"]{border-bottom-color:rgba(16,20,40,.08)!important}';document.head.appendChild(s)}catch(e){}})();
/* VARO additions: favorites + live filter + nav icons (fx2) */
;(function(){
if(window.__vf2)return; window.__vf2=1;
var FK='varo_favs', ST='all', TM=null;
function favs(){try{var o=JSON.parse(localStorage.getItem(FK)||'{}');return (o&&typeof o==='object')?o:{}}catch(e){return {}}}
function saveF(o){try{localStorage.setItem(FK,JSON.stringify(o))}catch(e){}}
function curHash(){try{return JSON.parse(decodeURIComponent((location.hash||'').replace(/^#/,'')))||{}}catch(e){return {}}}
var STAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>';
var DOT='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>';
var IC={
matches:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.4l4 2.9-1.5 4.7h-5L8 10.3z"/><path d="M12 3.1v4.3M20.4 9.6l-4.4.7M18.3 19.5l-2.3-3.5M5.7 19.5l2.3-3.5M3.6 9.6l4.4.7"/></svg>',
leagues:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v4.4a4 4 0 0 1-8 0z"/><path d="M8 5.6H5.6v1.7a3.1 3.1 0 0 0 3.1 3.1"/><path d="M16 5.6h2.4v1.7a3.1 3.1 0 0 1-3.1 3.1"/><path d="M12 12.4V16"/><path d="M9 20h6"/><path d="M10.2 16h3.6l.7 4H9.5z"/></svg>',
standings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20v-6.5M12 20V4.5M19 20v-3.5"/></svg>',
news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.6" y="5" width="16.8" height="14" rx="2.4"/><path d="M7.4 9.4h9.2M7.4 12.8h9.2M7.4 16.2h5.4"/></svg>',
indoor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3.2 12h17.6M12 3.2v17.6"/><path d="M6.2 6.5c2.9 2.6 2.9 8.4 0 11M17.8 6.5c-2.9 2.6-2.9 8.4 0 11"/></svg>',
transfers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.4h12.6l-3-3"/><path d="M20 15.6H7.4l3 3"/></svg>',
ratings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>'
};
var cs=document.createElement('style');
cs.textContent=[
'#vfbar{display:flex;gap:8px;padding:8px 12px 0;overflow-x:auto;scrollbar-width:none}',
'#vfbar::-webkit-scrollbar{display:none}',
'#vfbar button{white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid rgba(128,128,150,.22);border-radius:999px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:34px}',
'#vfbar button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:800;box-shadow:none}',
'#vfbar button svg{width:12px;height:12px;flex:none}',
'#vfempty{text-align:center;color:var(--mut);padding:34px 18px;font-size:14px;line-height:1.9}',
'.vfstar{position:absolute;inset-inline-end:12px;top:12px;background:var(--card);color:var(--tx);border:1px solid rgba(128,128,150,.28);border-radius:999px;padding:0 12px;font:inherit;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:32px;cursor:pointer}',
'.vfstar.on{background:var(--red);border-color:var(--red);color:#fff}',
'.vfstar svg{width:14px;height:14px;flex:none}',
'.pc{position:relative}',
'nav button{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10.5px!important;padding:7px 1px!important;line-height:1.1}',
'nav button svg{width:19px;height:19px}',
'nav a.fb{flex:0 0 40px!important}'
].join('');
document.head.appendChild(cs);
function navIcons(){
  document.querySelectorAll('nav button[data-tab]').forEach(function(b){
    if(b.dataset.vfi)return; var ic=IC[b.dataset.tab]; if(!ic)return;
    b.dataset.vfi='1'; b.insertAdjacentHTML('afterbegin',ic);
  });
}
function buildBar(){
  var M=document.getElementById('main'); if(!M)return;
  var dbar=M.querySelector('.dbar'), bar=document.getElementById('vfbar');
  if(!dbar){ if(bar)bar.remove(); ST='all'; return }
  if(!bar){ bar=document.createElement('div'); bar.id='vfbar' }
  if(bar.previousElementSibling!==dbar) dbar.insertAdjacentElement('afterend',bar);
  var h='<button type="button" data-vf="fav" class="'+(ST==='fav'?'on':'')+'">'+STAR+' المفضلة</button><button type="button" data-vf="live" class="'+(ST==='live'?'on':'')+'">'+DOT+' مباشر الآن</button>';
  if(bar.innerHTML!==h) bar.innerHTML=h;
}
function apply(){
  var M=document.getElementById('main'); if(!M)return;
  var F=favs(), nodes=[].slice.call(M.querySelectorAll('.lg,.m[data-m]')), shown=0, curH=null, visH={};
  nodes.forEach(function(el){
    if(el.classList.contains('lg')){ if(!el.dataset.vfh)el.dataset.vfh='h'+(Math.random().toString(36).slice(2)); curH=el; return }
    var vis=true;
    if(ST==='live'){ vis=el.classList.contains('live') }
    else if(ST==='fav'){ vis=[].slice.call(el.querySelectorAll('.t[data-t]')).some(function(t){return F[t.getAttribute('data-t')]}) }
    el.style.display=vis?'':'none';
    if(vis){ shown++; if(curH)visH[curH.dataset.vfh]=1 }
  });
  nodes.forEach(function(el){ if(el.classList.contains('lg')) el.style.display=visH[el.dataset.vfh]?'':'none' });
  var em=document.getElementById('vfempty');
  if(ST!=='all'&&!shown){
    if(!em){ em=document.createElement('div'); em.id='vfempty'; }
    em.textContent=ST==='live'?'لا مباريات مباشرة الآن':'لا مباريات لفرقك المفضلة في هذا اليوم';
    if(!em.parentNode)M.appendChild(em); em.style.display='';
  } else if(em) em.style.display='none';
}
function clubStar(){
  var M=document.getElementById('main'); if(!M)return;
  var pc=M.querySelector('.pc'); if(!pc||pc.querySelector('.vfstar'))return;
  var h=curHash(), c=h&&h.club; if(!c||!c.slug||!c.id)return;
  var k=c.slug+'|'+c.id, nm=((pc.querySelector('h2')||{}).textContent||'').trim(), on=!!favs()[k];
  var b=document.createElement('button');
  b.type='button'; b.className='vfstar'+(on?' on':''); b.setAttribute('data-vfk',k); b.setAttribute('data-vfn',nm);
  b.innerHTML=STAR+(on?' في المفضلة':' أضف للمفضلة');
  pc.appendChild(b);
}
function render(){ navIcons(); buildBar(); clubStar(); apply(); }
function run(){ clearTimeout(TM); TM=setTimeout(render,90) }
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-vf],.vfstar'):null; if(!t)return;
  if(t.hasAttribute('data-vf')){
    var v=t.getAttribute('data-vf'); ST=(ST===v?'all':v); buildBar(); apply(); return;
  }
  var k=t.getAttribute('data-vfk'); if(!k)return;
  var o=favs(); if(o[k])delete o[k]; else o[k]=t.getAttribute('data-vfn')||k; saveF(o);
  var on=!!o[k]; t.className='vfstar'+(on?' on':''); t.innerHTML=STAR+(on?' في المفضلة':' أضف للمفضلة');
},true);
addEventListener('hashchange',function(){ ST='all'; run() },true);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();
/* VARO additions 2: match tabs, more-nav, last-5 form column, install button fix */
;(function(){
if(window.__vf3)return; window.__vf3=1;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function H(){try{return JSON.parse(decodeURIComponent((location.hash||'').replace(/^#/,'')))||{}}catch(e){return {}}}
var IC={
 transfers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.4h12.6l-3-3"/><path d="M20 15.6H7.4l3 3"/></svg>',
 ratings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>'
};
var cs=document.createElement('style');
cs.textContent=[
'nav button[data-tab=transfers],nav button[data-tab=ratings]{display:none!important}',
'#vmoreBtn svg{width:19px;height:19px}',
'#vmt{position:sticky;z-index:4;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 12px;background:var(--bg);border-bottom:1px solid rgba(128,128,150,.16)}',
'#vmt::-webkit-scrollbar{display:none}',
'#vmt button{white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid rgba(128,128,150,.2);border-radius:999px;padding:0 12px;font:inherit;font-size:12.5px;font-weight:700;min-height:32px;box-shadow:none}',
'#vmt button.on{background:var(--red);border-color:var(--red);color:#fff;font-weight:800}',
'#vmore{position:fixed;inset-inline:0;bottom:calc(66px + env(safe-area-inset-bottom));max-width:520px;margin-inline:auto;z-index:60;background:var(--card);border:1px solid rgba(128,128,150,.25);border-radius:18px;margin:0 10px;padding:8px 12px 10px;display:none;box-shadow:0 -10px 30px rgba(0,0,0,.35)}',
'#vmore.on{display:block}',
'#vmore b{display:block;padding:8px 6px 8px;font-size:12.5px;color:var(--mut)}',
'#vmore button{display:flex;align-items:center;gap:10px;width:100%;background:transparent;border:0;color:var(--tx);font:inherit;font-size:15px;font-weight:700;padding:13px 8px;border-radius:12px}',
'#vmore button+button{border-top:1px solid rgba(128,128,150,.14)}',
'#vmore svg{width:18px;height:18px;color:var(--red)}',
'.sxr .xn{flex-wrap:wrap}',
'.vf5{display:flex;gap:3px;flex-basis:100%;margin:3px 0 0}',
'.vf5 i{width:7px;height:7px;border-radius:50%;background:#5a5c6b;display:inline-block}',
'.vf5 i.w{background:#2fbf71}.vf5 i.l{background:#e53935}',
'#vi{inset-inline-start:auto!important;left:auto!important;right:12px!important;transform:none!important;bottom:calc(84px + env(safe-area-inset-bottom))!important;padding:8px 12px!important;font-size:13px!important;display:inline-flex;align-items:center;gap:8px;max-width:62vw}',
'#vi .vx{background:rgba(255,255,255,.28);border-radius:50%;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;flex:none}'
].join('');
document.head.appendChild(cs);

/* ---------- 1. more-nav ---------- */
function moreNav(){
  var nav=document.querySelector('nav'); if(!nav)return;
  var b=document.getElementById('vmoreBtn');
  if(!b){
    b=document.createElement('button'); b.id='vmoreBtn'; b.type='button'; b.innerHTML=IC.more+'<span>المزيد</span>';
    var ind=nav.querySelector('button[data-tab=indoor]');
    if(ind&&ind.nextSibling)nav.insertBefore(b,ind.nextSibling); else nav.appendChild(b);
    b.addEventListener('click',function(e){e.preventDefault();toggleMore();});
  }
  var cur=document.querySelector('nav button.on');
  b.classList.toggle('on',!!(cur&&(cur.dataset.tab==='transfers'||cur.dataset.tab==='ratings')));
}
function toggleMore(force){
  var s=document.getElementById('vmore');
  if(!s){
    s=document.createElement('div'); s.id='vmore';
    s.innerHTML='<b>المزيد</b><button type="button" data-vgoto="transfers">'+IC.transfers+'<span>الانتقالات</span></button><button type="button" data-vgoto="ratings">'+IC.ratings+'<span>التقييمات</span></button>';
    document.body.appendChild(s);
    s.addEventListener('click',function(e){
      var t=e.target.closest('[data-vgoto]'); if(!t)return;
      var tab=t.getAttribute('data-vgoto'); s.classList.remove('on');
      var btn=document.querySelector('nav button[data-tab='+tab+']'); if(btn)btn.click();
    });
  }
  s.classList.toggle('on',force===undefined?!s.classList.contains('on'):!!force);
}

/* ---------- 2. match page tabs ---------- */
function matchTabs(){
  var M=document.getElementById('main'); if(!M)return;
  var bar=document.getElementById('vmt');
  var back=M.querySelector('[data-back]');
  var ttl=null; if(back&&back.parentElement&&back.parentElement!==M){ var bc=back.parentElement.children; for(var q=0;q<bc.length;q++){ if(bc[q].tagName==='B'){ ttl=bc[q]; break } } }
  var secs=[].slice.call(M.querySelectorAll('.lg')).filter(function(e){return e.textContent.trim().length>0});
  if(!back||secs.length<2){ if(bar)bar.remove(); if(ttl&&ttl.style.display==='none')ttl.style.display=''; return }
  if(!bar){ bar=document.createElement('div'); bar.id='vmt' }
  if(bar.previousElementSibling!==back) back.insertAdjacentElement('afterend',bar);
  var labels=secs.map(function(e){return e.textContent.trim().replace(/\s+/g,' ')});
  var sig=labels.join('|');
  if(bar.dataset.sig!==sig){
    bar.dataset.sig=sig;
    bar.innerHTML='<button type="button" data-vs="-1">كل المباريات</button>'+labels.map(function(t,i){return '<button type="button" data-vs="'+i+'">'+esc(t.length>24?t.slice(0,24)+'…':t)+'</button>'}).join('');
    var bs=bar.querySelectorAll('button'); if(bs[0])bs[0].classList.add('on');
  }
  var hd=document.querySelector('header'); var hh=hd?Math.round(hd.getBoundingClientRect().height):0;
  bar.style.top=hh+'px';
  bar.dataset.hh=hh;
  if(ttl)ttl.style.display='none';
}
function tabGo(i){
  var M=document.getElementById('main'); if(!M)return;
  var bar=document.getElementById('vmt'); var off=(parseInt(bar?bar.dataset.hh:0,10)||0)+(bar?bar.getBoundingClientRect().height:0)+6;
  if(i<0){
    var bk=M.querySelector('[data-back]');
    var y0=bk?bk.getBoundingClientRect().top+window.scrollY-off:0;
    window.scrollTo({top:Math.max(0,y0),behavior:'smooth'});
    if(bar){ bar.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k===0)}) }
    return;
  }
  var secs=[].slice.call(M.querySelectorAll('.lg')).filter(function(e){return e.textContent.trim().length>0});
  var el=secs[i]; if(!el)return;
  var y=el.getBoundingClientRect().top+window.scrollY-off;
  window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
  if(bar){ bar.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k===i+1)}) }
}

/* ---------- 3. last-5 form inside standings rows ---------- */
var F5={};
function lgCode(){
  var h=H(); var lg=(h.lg||'').toString();
  if(/^[a-z]{2,4}\.\d+$/.test(lg))return lg;
  var nm=((document.querySelector('#lsel .ddt')||{}).textContent||'').trim();
  if(!nm)return '';
  try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k.indexOf('varo_ld')!==0)continue; var d=JSON.parse(localStorage.getItem(k)||'{}'); var n2=d&&d.d&&d.d.n; if(n2&&nm){var a1=n2.trim(),b1=nm.trim();if(a1===b1||a1.indexOf(b1)===0||b1.indexOf(a1)===0)return k.slice(7)} } }catch(e){}
  return '';
}
function formCol(){
  var M=document.getElementById('main'); if(!M)return;
  var blocks=[].slice.call(M.querySelectorAll('.sx')).filter(function(b){return b.querySelectorAll('.sxr').length>2&&!b.dataset.vf5});
  if(!blocks.length)return;
  var rows=[];
  blocks.forEach(function(b){b.dataset.vf5='1'; [].slice.call(b.querySelectorAll('.sxr')).forEach(function(r){if(!r.classList.contains('sxh'))rows.push(r)})});
  if(!rows.length)return;
  var lg=lgCode(); if(!lg)return;
    var paint=function(map){
    rows.forEach(function(r){
      var b=r.querySelector('.xn b')||r.querySelector('.xn'); if(!b)return;
      var nm=(b.textContent||'').trim();
      var f=map[nm]||map[nm.replace(/\s+/g,' ')]||null;
      var sp=r.querySelector('.vf5');
      if(!sp){ sp=document.createElement('span'); sp.className='vf5'; b.insertAdjacentElement('afterend',sp) }
      if(f&&f.length){ sp.innerHTML=f.slice(0,5).map(function(x){var c=x==='W'?'w':(x==='L'?'l':'');return '<i class="'+c+'" title="'+(x==='W'?'فوز':(x==='D'?'تعادل':'خسارة'))+'"></i>'}).join('') }
      else { sp.innerHTML='' }
    });
  };
  if(F5[lg]){ paint(F5[lg]); return }
  var yr=new Date().getFullYear();
  fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+lg+'/scoreboard?dates='+yr+'&limit=1000')
    .then(function(r){return r.ok?r.json():null})
    .then(function(j){
      if(!j||!j.events)return;
      var map={};
      j.events.slice().sort(function(a,b){return Date.parse(b.date||0)-Date.parse(a.date||0)}).forEach(function(ev){
        var comp=(ev.competitions&&ev.competitions[0])||{}; var st2=comp.status||{};
        if(!(st2.type&&st2.type.completed))return;
        var cs2=comp.competitors||[]; if(cs2.length<2)return;
        var w=cs2[0].winner===true?0:(cs2[1].winner===true?1:-1);
        cs2.forEach(function(c,i){
          var tm=c.team||{}; var names=[tm.displayName,tm.shortDisplayName,tm.name,tm.abbreviation].filter(Boolean);
          if(!names.length)return;
          var res=w===-1?'D':(i===w?'W':'L');
          names.forEach(function(nm){ (map[nm]=map[nm]||[]).push(res) });
        });
      });
      F5[lg]=map; paint(map);
    }).catch(function(){});
}

/* ---------- 4. install button ---------- */
function fixInstall(){
  var b=document.getElementById('vi');
  if(!b||b.dataset.vfx)return;
  b.dataset.vfx='1';
  if(!b.querySelector('.vx')){
    var x=document.createElement('span'); x.className='vx'; x.textContent='×';
    x.addEventListener('click',function(e){e.stopPropagation();try{localStorage.vi='1'}catch(_){} b.remove();});
    b.appendChild(x);
  }
}

function render(){ moreNav(); matchTabs(); formCol(); fixInstall(); }
var T=null;
function run(){ clearTimeout(T); T=setTimeout(render,120) }
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-vs]'):null;
  if(t){ tabGo(parseInt(t.getAttribute('data-vs'),10)||0); return }
  var s=document.getElementById('vmore');
  if(s&&s.classList.contains('on')&&!e.target.closest('#vmore')&&!e.target.closest('#vmoreBtn')) s.classList.remove('on');
},true);
addEventListener('hashchange',function(){ var s=document.getElementById('vmore'); if(s)s.classList.remove('on'); run() },true);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();

/* auto update: pick up new service worker without a manual reload */
;(function(){ if(window.__vua)return; window.__vua=1; if(!('serviceWorker' in navigator))return;
var hadCtl=!!navigator.serviceWorker.controller, done=false;
navigator.serviceWorker.addEventListener('controllerchange',function(){ if(done)return; if(!hadCtl){ hadCtl=true; return } done=true; location.reload() });
function chk(){ try{ navigator.serviceWorker.getRegistration().then(function(r){ if(r&&r.update) r.update().catch(function(){}) }).catch(function(){}) }catch(e){} }
addEventListener('load',function(){ setTimeout(chk,2500) });
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') chk() });
})();

/* live auto-refresh: keep live scores and minutes current without a reload */
;(function(){ if(window.__vup)return; window.__vup=1;
var IV=60000, busy=false;
function today(){ var d=new Date(); return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0') }
function wants(){ try{ var M=document.getElementById('main'); return !!(M&&(M.querySelector('.m.live')||M.classList.contains('vflive'))) }catch(e){ return false } }
function sig(v){ var o=[]; (v||[]).forEach(function(g){ (g.matches||[]).forEach(function(m){ if(m.status==='live') o.push(m.id+':'+(m.home&&m.home.score)+'-'+(m.away&&m.away.score)+':'+m.clock) }) }); return o.sort().join('|') }
async function tick(){
  if(document.hidden||busy) return;
  if(!wants()) return;
  if(typeof matchesOf!=='function'||typeof render!=='function') return;
  var key=today(), c=window._mcR&&window._mcR[key];
  if(!c||!c.v) return;
  var slugs=c.v.filter(function(g){ return (g.matches||[]).some(function(m){ return m.status==='live' }) }).map(function(g){ return g.league.slug });
  if(!slugs.length) return;
  busy=true;
  try{
    var out=await Promise.all(slugs.map(function(s){ return matchesOf(s,key).catch(function(){ return null }) }));
    var map={}; slugs.forEach(function(s,i){ if(out[i]&&out[i].length) map[s]=out[i] });
    if(Object.keys(map).length){
      var cur=window._mcR&&window._mcR[key]; if(!cur||!cur.v)return; cur.v.forEach(function(g){ if(map[g.league.slug]) g.matches=map[g.league.slug] });
      
      var s2=sig(cur.v);
      if(s2!==window.__vsig){ window.__vsig=s2; window.SILENT=true; try{ await Promise.resolve(render()) } finally { window.SILENT=false } }
    }
  }catch(e){ window.SILENT=false }
  finally{ busy=false }
}
setInterval(tick, IV);
document.addEventListener('visibilitychange',function(){ if(!document.hidden) setTimeout(tick,900) });
})();

/* keep the chosen filter chip across auto re-renders */
;(function(){ if(window.__vfbk)return; window.__vfbk=1;
var want=null, skip=0;
function active(){ var b=document.querySelector('#vfb button.on'); return b?(b.getAttribute('data-vfb')||''):null }
document.addEventListener('click',function(e){ try{ var b=e.target.closest&&e.target.closest('#vfb button'); if(b){ want=b.getAttribute('data-vfb')||''; skip=Date.now()+900 } }catch(_){} },true);
function check(){ if(!want||want==='all')return; if(Date.now()<skip)return; if(active()===want)return; var b=document.querySelector('#vfb button[data-vfb="'+want+'"]'); if(b){ skip=Date.now()+900; b.click() } }
setInterval(check,1500);
})();
;(function(){
if(!window.VX)return;
var EP='https://egypl-api.azurewebsites.net/',LIB='https://library.egyptianproleague.com/',AUTH={'egy.1':1,'egy.lc':3},tl=null,TC={};
function tlogos(){return tl||(tl=fetch(EP+'Teams?PageSize=40').then(function(r){return r.json()}).then(function(j){var m={};(j.items||[]).forEach(function(t){if(t&&t.externalId!=null)m[String(t.externalId)]={n:t.name||'',l:t.logo?LIB+t.logo:''}});return m}).catch(function(){tl=null;return {}}))}
function stt(m){var c=(m.currentMatchStatus||{}).matchStatusName||'';if(!c){var h=(m.matchStatusHistory||[]),s=h.length?h[h.length-1]:null;c=s?(s.matchStatusName||''):'';}
if(/انتهت|ركلات/.test(c))return 'finished';
if(/لم تبدأ|مؤجل|تأجل|ملغ|قليل|بعد/.test(c))return 'upcoming';
return c?'live':'upcoming';}
VX.t=async function(s,id){
var a=AUTH[s];if(!a)return null;
var k=s+'|'+id,c=TC[k];if(c&&Date.now()-c.t<600000)return c.v;
try{
var lm=await tlogos(),res={},q=[];
for(var d=-21;d<=7;d++)q.push(d);
var w=async function(){while(q.length){var dd=q.shift(),dt=new Date(Date.now()+dd*864e5),iso=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
try{var j=await fetch(EP+'Auth/'+a+'/matches/'+iso).then(function(r){return r.json()});(j||[]).forEach(function(m){if(m&&m.id!=null)res[m.id]=m});}catch(e){} }};
await Promise.all([w(),w(),w(),w(),w(),w()]);
var out=[],nm='';
Object.keys(res).forEach(function(kk){var m=res[kk];
if(String(m.homeTeamId)!==String(id)&&String(m.awayTeamId)!==String(id))return;
var ss=stt(m),hid=String(m.homeTeamId),aid=String(m.awayTeamId);
if(!nm)nm=hid===String(id)?(m.homeTeamName||''):(m.awayTeamName||'');
out.push({id:m.id,date:m.date,status:ss,clock:'',comp:m.championshipName||'',
home:{id:m.homeTeamId,name:m.homeTeamName||'?',logo:(lm[hid]||{}).l||'',score:ss==='upcoming'?null:(m.homeScore==null?null:Number(m.homeScore)),so:null},
away:{id:m.awayTeamId,name:m.awayTeamName||'?',logo:(lm[aid]||{}).l||'',score:ss==='upcoming'?null:(m.awayScore==null?null:Number(m.awayScore)),so:null}});
});
if(!out.length)return null;
out.sort(function(x,y){return new Date(y.date)-new Date(x.date)});
var v={name:nm,logo:(lm[String(id)]||{}).l||'',matches:out};TC[k]={t:Date.now(),v:v};return v;
}catch(e){return null}
};
})();

/* VARO: Egyptian match enrichment (lineups, goals, venue, referee, coaches)
   Source: 365Scores public web API + Egyptian Pro League API.
   Loaded after fx.js; renders only on egy.* match detail pages. */
(function () {
  if (window.__EGXR) return; window.__EGXR = 1;
  var EP = 'https://egypl-api.azurewebsites.net/';
  var S365 = 'https://webws.365scores.com/web/';
  var TZ = '&langId=27&timezoneName=Africa/Cairo&appTypeId=5';
  var MEM = {};           // matchKey -> rendered
  var CACHE = {};         // matchKey -> rendered html (restored after a re-render)
  var LEAGUE = {};        // id -> league match row
  var GAME = {};          // id -> 365 game
  var BUSY = {};

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^a-z\u0621-\u064A0-9]/g, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[<>&"]/g, function (c) {
      return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c];
    });
  }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function dmy(d) {
    var p = function (n) { return String(n).length < 2 ? '0' + n : String(n); };
    return p(d.getUTCDate()) + '/' + p(d.getUTCMonth() + 1) + '/' + d.getUTCFullYear();
  }
  function jget(u) {
    return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function state() {
    try { return JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { return null; }
  }
  function key() {
    var st = state();
    if (!st || !st.detail || !/^egy/.test(st.detail.slug || '')) return null;
    var id = String(st.detail.id || '').replace(/^epl/, '');
    if (!/^\d+$/.test(id)) return null;
    return { slug: st.detail.slug, id: id };
  }

  // ---- league match row (has coach, stadium, referee, formations) ----
  function leagueRow(id) {
    if (LEAGUE[id]) return Promise.resolve(LEAGUE[id]);
    var days = [0, -1, 1, -2, 2, -3, -4, -5, -6, -7, -8];
    var pick = null;
    return Promise.all(days.map(function (off) {
      var day = new Date(Date.now() + off * 864e5);
      return jget(EP + 'Auth/1/matches/' + iso(day)).then(function (arr) {
        (arr || []).forEach(function (m) { if (String(m.id) === String(id) && !pick) pick = m; });
      }).catch(function () { });
    })).then(function () { if (pick) LEAGUE[id] = pick; return pick; });
  }

  // ---- 365 game for a league row ----
  function gameFor(row) {
    if (!row) return Promise.resolve(null);
    var day = new Date(row.date + (String(row.date).length <= 18 ? 'Z' : ''));
    // league API dates are Cairo local without offset: rebuild as Cairo noon
    var guess = new Date(String(row.date).replace(' ', 'T') + '+02:00');
    if (!isNaN(guess)) day = guess;
    var names = [norm(row.homeTeamName), norm(row.awayTeamName)];
    function scan(offset) {
      var d = new Date(day.getTime() + offset * 864e5);
      return jget(S365 + 'games/allscores/?appTypeId=5&langId=27&timezoneName=Africa/Cairo&sports=1&startDate=' + dmy(d) + '&endDate=' + dmy(d))
        .then(function (j) {
          var comps = {};
          (j.competitions || []).forEach(function (c) { comps[c.id] = c; });
          var comp = null, best = null;
          (j.games || []).forEach(function (g) {
            var c = comps[g.competitionId] || {};
            if (!/مصر|السوبر المصري|كأس مصر/.test((c.name || '') + ' ' + (g.competitionDisplayName || ''))) return;
            var hn = norm((g.homeCompetitor || {}).name), an = norm((g.awayCompetitor || {}).name);
            if (hn && an && ((hn === names[0] && an === names[1]) || (hn === names[1] && an === names[0]))) best = g;
          });
          return best;
        }).catch(function () { return null; });
    }
    return scan(0).then(function (g) { return g || scan(-1); }).then(function (g) { return g || scan(1); })
      .then(function (g) { return g ? jget(S365 + 'game/?gameId=' + g.id + TZ) : null; })
      .then(function (j) { return j && j.game ? j.game : null; });
  }

  // ---- rendering ----
  function members(game) {
    var map = {};
    (game.members || []).forEach(function (m) { map[String(m.id)] = m; });
    return map;
  }
  function sideOf(game, compId) {
    var h = game.homeCompetitor, a = game.awayCompetitor;
    if (String(h.id) === String(compId)) return 'home';
    if (String(a.id) === String(compId)) return 'away';
    return '';
  }
  function lineupBlock(game) {
    var mm = members(game), out = '';
    [['home', game.homeCompetitor], ['away', game.awayCompetitor]].forEach(function (pair) {
      var c = pair[1], lu = c.lineups || {}, ms = lu.members || [];
      if (!ms.length) return;
      var st = ms.filter(function (m) { return (m.statusText || '') === 'Starting' || m.status === 1; });
      var sub = ms.filter(function (m) { return st.indexOf(m) < 0; });
      var row = function (m) {
        var p = mm[String(m.id)] || {};
        var pos = (m.position && (m.position.name || m.position.shortName)) || '';
        return '<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px">' +
          '<span style="min-width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.08);display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">' + esc(p.jerseyNumber || '') + '</span>' +
          '<span style="font-weight:600">' + esc(p.name || '') + '</span>' +
          '<span style="margin-inline-start:auto;opacity:.6;font-size:12px">' + esc(pos) + '</span></div>';
      };
      out += '<div class="hh" style="margin-top:14px"><b>' + esc(c.name) + (lu.formation ? ' (' + esc(lu.formation) + ')' : '') + '</b></div>' +
        '<div style="padding:0 12px"><div style="background:var(--card,#1b1e2b);border-radius:12px;padding:4px 12px">' +
        st.map(row).join('') +
        (sub.length ? '<div style="padding:10px 0 2px;opacity:.65;font-size:12px">البدلاء</div>' + sub.map(row).join('') : '') +
        '</div></div>';
    });
    return out;
  }
  function goalsBlock(game) {
    var mm = members(game);
    var evs = (game.events || []).filter(function (e) {
      var n = ((e.eventType || {}).name) || '';
      return /هدف|هدف في مرماه|penalty|goal/i.test(n) && !/ملغ|ألغ/i.test(n);
    });
    if (!evs.length) return '';
    var rows = evs.map(function (e) {
      var p = mm[String(e.playerId)] || {};
      var side = sideOf(game, e.competitorId);
      var team = side === 'home' ? game.homeCompetitor.name : side === 'away' ? game.awayCompetitor.name : '';
      var own = /مرماه/.test(((e.eventType || {}).name) || '');
      return '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px">' +
        '<span style="font-weight:600">' + esc(p.name || '') + (own ? ' (في مرماه)' : '') + '</span>' +
        '<span style="opacity:.7;font-size:13px">' + esc(e.gameTimeDisplay || '') + ' · ' + esc(team) + '</span></div>';
    }).join('');
    return '<div class="hh" style="margin-top:14px"><b>الأهداف</b></div><div style="padding:0 12px"><div style="background:var(--card,#1b1e2b);border-radius:12px;padding:4px 12px">' + rows + '</div></div>';
  }
  function infoBlock(row) {
    if (!row) return '';
    var items = [];
    if (row.homeTeamCoachName) items.push(['مدرب ' + row.homeTeamName, row.homeTeamCoachName]);
    if (row.awayTeamCoachName) items.push(['مدرب ' + row.awayTeamName, row.awayTeamCoachName]);
    if (!items.length) return '';
    return '<div class="hh" style="margin-top:14px"><b>المدربون</b></div><div style="padding:0 12px"><div style="background:var(--card,#1b1e2b);border-radius:12px;padding:4px 12px">' +
      items.map(function (r) {
        return '<div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px"><span style="opacity:.65">' + esc(r[0]) + '</span><span style="font-weight:600">' + esc(r[1]) + '</span></div>';
      }).join('') + '</div></div>';
  }

  function clearEmpties(root, hasLineup, hasGoals) {
    [].slice.call(root.querySelectorAll('.empty')).forEach(function (el) {
      var t = el.textContent || '';
      var lineupMsg = /التشكيل غير متاح من المصدر|التشكيل لم يُعلن بعد/.test(t);
      var eventsMsg = /المصدر لا يوفر أحداث هذه المباراة/.test(t);
      if ((lineupMsg && hasLineup) || (eventsMsg && hasGoals)) el.style.display = 'none';
    });
  }

  var TRIES = {};
  function render() {
    var k = key();
    if (!k) return;
    if (BUSY[k.id]) return;
    var main = document.getElementById('main');
    if (!main) return;
    if (CACHE[k.id] != null) {
      if (!document.getElementById('egx-' + k.id)) {
        var elc = document.createElement('div');
        elc.id = 'egx-' + k.id;
        elc.innerHTML = CACHE[k.id];
        main.appendChild(elc);
        clearEmpties(main, CACHE['L' + k.id] === 1, CACHE['G' + k.id] === 1);
      }
      return;
    }
    BUSY[k.id] = 1;
    TRIES[k.id] = (TRIES[k.id] || 0) + 1;
    var attempt = TRIES[k.id];
    leagueRow(k.id).then(function (row) {
      return Promise.all([Promise.resolve(row), row ? gameFor(row) : Promise.resolve(null)]);
    }).then(function (res) {
      var row = res[0], game = res[1];
      var main2 = document.getElementById('main');
      if (!main2) { BUSY[k.id] = 0; return; }
      if (!game && !row) {
        BUSY[k.id] = 0;
        if (attempt < 3) setTimeout(function () { MEM[k.id] = 0; render(); }, 4000 * attempt);
        return;
      }
      var gHtml = game ? goalsBlock(game) : '';
      var lHtml = game ? lineupBlock(game) : '';
      var html = gHtml + lHtml + infoBlock(row);
      if (game && game.venue && game.venue.name) {
        html += '<div class="hh" style="margin-top:14px"><b>الملعب</b></div><div style="padding:0 12px"><div style="background:var(--card,#1b1e2b);border-radius:12px;padding:4px 12px"><div style="padding:9px 0;font-size:14px">' + esc(game.venue.name) + '</div></div></div>';
      }
      if (!html) { BUSY[k.id] = 0; return; }
      var el = document.createElement('div');
      el.id = 'egx-' + k.id;
      el.innerHTML = html;
      main2.appendChild(el);
      clearEmpties(main2, !!lHtml, !!gHtml);
      CACHE[k.id] = html; CACHE['L' + k.id] = lHtml ? 1 : 0; CACHE['G' + k.id] = gHtml ? 1 : 0;
      BUSY[k.id] = 0;
    }).catch(function () {
      BUSY[k.id] = 0;
      if (attempt < 3) setTimeout(function () { render(); }, 4000 * attempt);
    });
  }

  new MutationObserver(function () { try { render(); } catch (e) { } })
    .observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('hashchange', function () { setTimeout(render, 400); });
  window.addEventListener('popstate', function () { setTimeout(render, 600); });
  setTimeout(render, 600);
  setInterval(function () { try { render(); } catch (e) { } }, 2500);
})();
