(() => {
if(window.__nexoraWeatherThemeLoaded)return;window.__nexoraWeatherThemeLoaded=true;
let place={lat:35.816,lon:128.532,name:"대구 본사 기준"},weather=null,sunrise=null,sunset=null,phase="day",preview="auto",last=0;
const style=document.createElement("style");
style.textContent=`
#nx-sky{position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity 1.5s;background:linear-gradient(180deg,#10152f,#24204b 58%,#40294f)}body.nx-rain #nx-sky{z-index:9990;opacity:1;background:linear-gradient(180deg,rgba(17,43,75,.24),rgba(30,62,96,.18));}
body.nx-night #nx-sky,body.nx-dusk #nx-sky,body.nx-dawn #nx-sky{opacity:1}
#nx-sky canvas{width:100%;height:100%}
html:has(body.nx-night){background:#0b1024}html:has(body.nx-dusk){background:#fff7f4}html:has(body.nx-dawn){background:#f6f5ff}body.nx-night,body.nx-dusk,body.nx-dawn{background:transparent!important;}body.nx-night{color:#f2f0ff!important;color-scheme:dark}
body.nx-night .nav,body.nx-night header,body.nx-night footer{background:rgba(13,17,39,.95)!important;color:#f2f0ff!important;border-color:#343957!important}
body.nx-night .hero,body.nx-night .section,body.nx-night main{background:transparent!important;color:#f2f0ff}
body.nx-night .card,body.nx-night .box,body.nx-night .panel{background:rgba(25,30,62,.92)!important;color:#f2f0ff!important;border-color:#41466b!important}
body.nx-night h1,body.nx-night h2,body.nx-night h3,body.nx-night h4,body.nx-night .logo{color:#f5f2ff!important}
body.nx-night p,body.nx-night li,body.nx-night .sub,body.nx-night .note{color:#c4c5dc!important}
body.nx-night input,body.nx-night textarea,body.nx-night select{background:#171d3b!important;color:#f5f2ff!important;border-color:#42486c!important}
body.nx-dusk #nx-sky{background:linear-gradient(180deg,#f4a77e,#f3c1b1 58%,#d7a7c9)}body.nx-dawn #nx-sky{background:linear-gradient(180deg,#b8c6ee,#f4c4c4 58%,#f9e5c9)}body.nx-dawn .hero,body.nx-dawn .section{background:transparent!important}body.nx-dusk .nav,body.nx-dusk header{background:rgba(255,247,244,.94)!important}
body.nx-dusk .hero{background:linear-gradient(120deg,#fff0e9,#f6e7fa)!important}
#nx-weather-root{position:fixed;right:18px;bottom:18px;z-index:10050;font-family:Inter,Pretendard,"Noto Sans KR",sans-serif;color:#22233d}
#nx-weather-toggle{border:1px solid #ffffffa8;border-radius:999px;background:#ffffffdf;box-shadow:0 8px 30px #19164630;backdrop-filter:blur(15px);padding:10px 15px;display:flex;gap:9px;align-items:center;cursor:pointer;font-size:12px;font-weight:850;color:#252544}
#nx-weather-panel{display:none;position:absolute;right:0;bottom:55px;width:min(340px,calc(100vw - 32px));padding:18px;border:1px solid #ffffffa8;border-radius:19px;background:#fffffff2;box-shadow:0 18px 60px #14124138;backdrop-filter:blur(22px)}
#nx-weather-panel.open{display:block}.nxw-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.nxw-title{font-size:14px;font-weight:900}
.nxw-close{border:0;border-radius:50%;width:28px;height:28px;cursor:pointer}.nxw-now{display:flex;align-items:center;gap:13px;padding:13px;background:linear-gradient(120deg,#f4f2ff,#fff3f5);border-radius:14px}
.nxw-emoji{font-size:35px}.nxw-temp{font-size:27px;font-weight:900}.nxw-desc{font-size:11px;color:#6e7085;margin-top:3px}
.nxw-times{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}.nxw-time{padding:11px;border:1px solid #ecebf4;border-radius:12px}.nxw-time small{display:block;color:#85879a;font-size:10px;margin-bottom:5px}.nxw-time b{font-size:14px}
.nxw-place,.nxw-foot{font-size:10px;color:#85879a;line-height:1.6}.nxw-label{font-size:10px;font-weight:900;color:#77798d;margin:13px 0 7px}
.nxw-modes{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.nxw-modes button,.nxw-location{border:1px solid #e7e5f0;background:#fff;border-radius:9px;padding:8px 3px;font-size:10px;font-weight:750;cursor:pointer;color:#45465f}
.nxw-modes button.active{background:#6558e8;color:white;border-color:#6558e8}.nxw-actions{display:flex;gap:7px;margin:11px 0}.nxw-location{flex:1;padding:9px}
body.nx-night #nx-weather-toggle{background:#171d3be8;color:#f4f2ff;border-color:#7773a866}
body.nx-night #nx-weather-panel{background:#111630f5;color:#f3f1ff;border-color:#7773a866}
body.nx-night .nxw-now{background:linear-gradient(120deg,#29234f,#382743)}
body.nx-night .nxw-desc,body.nx-night .nxw-place,body.nx-night .nxw-label,body.nx-night .nxw-foot{color:#b8bad2}
body.nx-night .nxw-time,body.nx-night .nxw-modes button,body.nx-night .nxw-location{background:#202747;color:#eeeaff;border-color:#454b70}
@media(max-width:600px){#nx-weather-root{right:12px;bottom:12px}}
@media(prefers-reduced-motion:reduce){#nx-sky{transition:none}}
`;
document.head.appendChild(style);
const sky=document.createElement("div");sky.id="nx-sky";const canvas=document.createElement("canvas");sky.appendChild(canvas);document.body.appendChild(sky);
const ctx=canvas.getContext("2d");let w=0,h=0,stars=[],drops=[];
function resize(){let d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(110,Math.floor(w/10))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.4,a:.25+Math.random()*.65,p:Math.random()*6}));drops=Array.from({length:Math.min(320,Math.floor(w/4))},()=>({x:Math.random()*w,y:Math.random()*h,l:18+Math.random()*24,v:9+Math.random()*9}));}
function draw(){ctx.clearRect(0,0,w,h);if(["night","dusk","dawn"].includes(phase)){stars.forEach(s=>{s.p+=.012;ctx.globalAlpha=s.a*(.65+.35*Math.sin(s.p));ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill();s.y-=.2;if(s.y<0)s.y=h;});}if(phase==="rain"){ctx.lineWidth=1.25;drops.forEach(d=>{ctx.globalAlpha=.48;ctx.strokeStyle="#c5e2ff";ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-5,d.y+d.l);ctx.stroke();d.x-=1.4;d.y+=d.v;if(d.y>h){d.y=-d.l;d.x=Math.random()*w;}});}ctx.globalAlpha=1;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)requestAnimationFrame(draw);}
addEventListener("resize",resize);resize();draw();
const root=document.createElement("div");root.id="nx-weather-root";
root.innerHTML=`<section id="nx-weather-panel"><div class="nxw-head"><span class="nxw-title">NEXORA · SKY & TIME</span><button class="nxw-close">×</button></div><div class="nxw-now"><span class="nxw-emoji" id="nxw-emoji">☀️</span><div><div class="nxw-temp" id="nxw-temp">--°</div><div class="nxw-desc" id="nxw-desc">날씨 정보를 불러오는 중</div></div></div><div class="nxw-times"><div class="nxw-time"><small>일출</small><b id="nxw-rise">--:--</b></div><div class="nxw-time"><small>일몰</small><b id="nxw-set">--:--</b></div></div><div class="nxw-place" id="nxw-place">대구 본사 기준 · 한국 표준시</div><div class="nxw-label">테마 미리보기</div><div class="nxw-modes"><button data-mode="auto" class="active">자동</button><button data-mode="day">낮</button><button data-mode="dusk">노을</button><button data-mode="night">밤</button><button data-mode="rain">비</button></div><div class="nxw-actions"><button class="nxw-location" id="nxw-locate">내 위치로 보기</button><button class="nxw-location" id="nxw-reset">대구 기준</button></div><div class="nxw-foot">일출·일몰과 현재 날씨를 기준으로 화면 효과를 전환합니다. 미리보기는 이 브라우저에서만 적용됩니다.</div></section><button id="nx-weather-toggle"><span id="nxw-mini-icon">🌤️</span><span id="nxw-mini-text">날씨 · 시간</span></button>`;
document.body.appendChild(root);
const $=s=>root.querySelector(s),panel=$("#nx-weather-panel"),toggle=$("#nx-weather-toggle");
toggle.addEventListener("click",()=>panel.classList.toggle("open"));$(".nxw-close").addEventListener("click",()=>panel.classList.remove("open"));
root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{preview=b.dataset.mode;root.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("active",x===b));apply();}));
function fmt(s){return new Intl.DateTimeFormat("ko-KR",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Seoul"}).format(new Date(s));}
function desc(c){if(c===0)return["☀️","맑음"];if([1,2].includes(c))return["🌤️","대체로 맑음"];if(c===3)return["☁️","흐림"];if([45,48].includes(c))return["🌫️","안개"];if(c>=51&&c<=67||c>=80&&c<=82)return["🌧️","비"];if(c>=71&&c<=77||c>=85&&c<=86)return["❄️","눈"];if(c>=95)return["⛈️","뇌우"];return["🌤️","날씨 정보"];}
function apply(){if(preview!=="auto")phase=preview;else{let n=Date.now(),r=sunrise?.getTime(),s=sunset?.getTime();phase=!r||!s?"day":n<r-35*60000?"night":n<r+45*60000?"dawn":n<s-55*60000?"day":n<s+55*60000?"dusk":"night";if(weather&&weather.precipitation>0&&[51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(weather.weather_code))phase="rain";}
document.body.classList.remove("nx-day","nx-dawn","nx-dusk","nx-night","nx-rain");document.body.classList.add("nx-"+phase);
let icon={day:"☀️",dawn:"🌅",dusk:"🌇",night:"🌙",rain:"🌧️"}[phase];$("#nxw-mini-icon").textContent=icon;$("#nxw-mini-text").textContent={day:"낮의 Nexora",dawn:"새벽의 Nexora",dusk:"노을의 Nexora",night:"밤의 Nexora",rain:"비 내리는 Nexora"}[phase];}
async function load(){try{let url="https://api.open-meteo.com/v1/forecast?latitude="+place.lat+"&longitude="+place.lon+"&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FSeoul&forecast_days=1";let res=await fetch(url);if(!res.ok)throw Error();let d=await res.json();weather=d.current;sunrise=new Date(d.daily.sunrise[0]);sunset=new Date(d.daily.sunset[0]);let i=desc(weather.weather_code);$("#nxw-emoji").textContent=i[0];$("#nxw-temp").textContent=Math.round(weather.temperature_2m)+"°C";$("#nxw-desc").textContent=i[1]+" · 습도 "+weather.relative_humidity_2m+"% · 바람 "+Math.round(weather.wind_speed_10m)+"km/h";$("#nxw-rise").textContent=fmt(d.daily.sunrise[0]);$("#nxw-set").textContent=fmt(d.daily.sunset[0]);last=Date.now();}catch(e){$("#nxw-desc").textContent="날씨 연결 실패 · 기본 시간 테마 적용";}$("#nxw-place").textContent=place.name+" · 한국 표준시";apply();}
$("#nxw-locate").addEventListener("click",()=>{if(!navigator.geolocation)return alert("위치 기능을 지원하지 않는 브라우저입니다.");navigator.geolocation.getCurrentPosition(p=>{place={lat:p.coords.latitude,lon:p.coords.longitude,name:"현재 위치"};load();},()=>alert("위치 권한을 허용하지 않아 대구 기준을 유지합니다."));});
$("#nxw-reset").addEventListener("click",()=>{place={lat:35.816,lon:128.532,name:"대구 본사 기준"};load();});
load();setInterval(()=>{if(Date.now()-last>1800000)load();else apply();},60000);
})();