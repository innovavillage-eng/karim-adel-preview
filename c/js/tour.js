/* Homepage office tour: scroll through edited photos of the real office */
{
const {$,$$,RM}=KA;
const TT={
en:{k0:"Cairo · 41 Abdel Khalek Sarwat Street",t0:"Since 1939",s0:"An office in the heart of Cairo for more than eight decades.",hint:"Scroll to enter",
k1:"The building",t1:"Downtown Cairo",s1:"A historic building near the Old Opera Square.",
k2:"The entrance",t2:"Number 41",s2:"Every visit begins at a classic downtown doorway.",
k3:"The lift",t3:"Up to the second floor",s3:"The original Art Deco lift, restored.",
k4:"The lift rises through the years",
k5:"Second floor",t5:"Today",s5:"Karim Adel Law Office.",
k6:"Reception",t6:"Welcome",s6:"Clients from Egypt and abroad, served in five languages.",
k7:"The boardroom",t7:"Where it is decided",s7:"Disputes are prepared, contracts negotiated and deals closed here.",b1:"Book a consultation",b2:"Our expertise",
note:"Prototype · photos of the office, edited",
y:[[1939,"Dr. Saba Habashi founds the office as a pioneer in international business law."],[1947,"The first Egyptian, and the first from the Middle East, to pass the New York Bar Exam."],[1961,"His partner Adel Kamel takes over and steers the office through the socialist era."],[1974,"The first investment incentive law. Egypt opens again."],[2000,"Karim Adel Kamel takes the lead after training in Paris and New York."],[2015,"Dr. Christian Ule, a German attorney admitted in Frankfurt since 1995, joins the office."]]},
de:{k0:"Kairo · 41 Abdel Khalek Sarwat Straße",t0:"Seit 1939",s0:"Eine Kanzlei im Herzen Kairos seit mehr als acht Jahrzehnten.",hint:"Scrollen Sie hinein",
k1:"Das Gebäude",t1:"Downtown Kairo",s1:"Ein historisches Gebäude nahe dem alten Opernplatz.",
k2:"Der Eingang",t2:"Hausnummer 41",s2:"Jeder Besuch beginnt an einem klassischen Eingang in Downtown Kairo.",
k3:"Der Aufzug",t3:"In den zweiten Stock",s3:"Der originale Art-déco-Aufzug, restauriert.",
k4:"Der Aufzug fährt durch die Jahre",
k5:"Zweiter Stock",t5:"Heute",s5:"Kanzlei Karim Adel.",
k6:"Empfang",t6:"Willkommen",s6:"Mandanten aus Ägypten und dem Ausland, betreut in fünf Sprachen.",
k7:"Der Besprechungsraum",t7:"Hier wird entschieden",s7:"Hier werden Streitigkeiten vorbereitet, Verträge verhandelt und Transaktionen abgeschlossen.",b1:"Beratung vereinbaren",b2:"Unsere Expertise",
note:"Prototyp · bearbeitete Fotos der Kanzlei",
y:[[1939,"Dr. Saba Habashi gründet die Kanzlei als Pionier des internationalen Wirtschaftsrechts."],[1947,"Als erster Jurist aus Ägypten und dem Nahen Osten besteht er das New Yorker Anwaltsexamen."],[1961,"Sein Partner Adel Kamel übernimmt die Leitung und führt die Kanzlei durch die sozialistische Ära."],[1974,"Das erste Investitionsförderungsgesetz. Ägypten öffnet sich wieder."],[2000,"Karim Adel Kamel übernimmt die Leitung nach Stationen in Paris und New York."],[2015,"Dr. Christian Ule, seit 1995 in Frankfurt zugelassener deutscher Rechtsanwalt, tritt der Kanzlei bei."]]}};

/* scenes: photo, scroll range, zoom from and to, focal point in the photo */
const SC=[
 {k:'building-wide',r:[0,.12],z:[1,1.55],f:[.515,.78],m:{z:[1,1.5],f:[.515,.72]}},
 {k:'facade',r:[.12,.23],z:[1,1.3],f:[.5,.72],m:{z:[1,1.4],f:[.5,.85]}},
 {k:'gate',r:[.23,.34],z:[1,1.25],f:[.5,.56],m:{z:[1,1.1],f:[.56,.45]}},
 {k:'elevator-open',r:[.34,.44],z:[1,1.9],f:[.625,.62],m:{z:[1,1.9],f:[.625,.6]}},
 {k:'elevator-open',r:[.44,.66],z:[1.9,2.05],f:[.625,.62],ride:1,m:{z:[1.9,2.05],f:[.625,.6]}},
 {k:'door-tall',r:[.66,.77],z:[1.22,1],f:[.385,.55],sx:.5,m:{w:[.52,.68],f:[.535,.55]}},
 {k:'reception',r:[.77,.88],z:[1,1.08],f:[.55,.5],m:{z:[1.04,1],f:[.4,.5],pan:.16}},
 {k:'boardroom-deep',r:[.88,1],z:[1.12,1],f:[.5,.5],sx:.55,m:{z:[1.18,1],f:[.5,.55]}}];
/* m: framing for phones, where the photo sits above the text. w is the share of the photo's width that stays in view, pan slides sideways */

let t=0,tc=0,need=true,L='en',yi=-1;
const tour=$('#tour'),cv=$('#tc'),cx=cv.getContext('2d'),caps=$$('.tcap'),bar=$('#tbar');
const IM={};
[...new Set(SC.map(s=>s.k))].forEach(k=>{const i=new Image();i.decoding='async';i.onload=()=>{need=true};i.src='tour/'+k+'.webp';IM[k]=i});
let W=0,H=0,DPR=1;
function size(){DPR=Math.min(devicePixelRatio||1,matchMedia('(pointer:coarse)').matches&&!mob()?1.5:2);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);need=true}
addEventListener('resize',()=>{const r=cv.getBoundingClientRect();if(Math.abs(r.width-W)>2||Math.abs(r.height-H)>2)size()});
const MQ=matchMedia('(max-width:1040px) and (orientation:portrait),(max-width:1040px) and (max-height:500px)');
const mob=()=>MQ.matches;
const ease=v=>v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* photo covers the screen, zoomed around its focal point, never leaving a gap */
function photo(s,p,al){
 const img=IM[s.k];if(!img||!img.complete||!img.naturalWidth||al<=0)return;
 const m=mob()&&s.m,e=ease(p),mix=a=>a[0]+(a[1]-a[0])*e;
 const iw=img.naturalWidth,ih=img.naturalHeight,cover=Math.max(W/iw,H/ih);
 const sc=m&&m.w?Math.max(cover,W/(iw*mix(m.w))):cover*mix(m?m.z:s.z),dw=iw*sc,dh=ih*sc;
 const f=m?m.f:s.f,sx=m?W*.5:W*(s.sx||.6),fx=f[0]+(m&&m.pan?m.pan*e:0);
 const x=clamp(sx-fx*dw,W-dw,0),y=clamp(H*.5-f[1]*dh,H-dh,0);
 cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.globalAlpha=al;cx.drawImage(img,x,y,dw,dh);cx.globalAlpha=1;
}
function bars(k,al){ /* the lift's iron gate slides shut from both sides */
 if(k<=0||al<=0)return;const n=9,half=W/2,step=half/n;cx.save();cx.globalAlpha=al;
 for(let side=0;side<2;side++)for(let i=0;i<n;i++){const off=i*step*k;const x=side?W-off-step*k*.35:off;
  cx.fillStyle='rgba(12,10,8,.92)';cx.fillRect(x,0,Math.max(3,W*.006),H);
  cx.fillStyle='rgba(196,160,96,.55)';cx.fillRect(x+Math.max(3,W*.006)-1,0,1,H)}
 cx.fillStyle='rgba(12,10,8,.92)';cx.fillRect(0,H*.07,W,Math.max(3,H*.008));cx.fillRect(0,H*.93,W,Math.max(3,H*.008));
 cx.restore()}
function prog(){const st=$('#stage'),top=parseFloat(getComputedStyle(st).top)||0;return clamp((top-tour.getBoundingClientRect().top)/(tour.offsetHeight-st.offsetHeight),0,1)}
function sceneAt(v){for(let i=0;i<SC.length;i++)if(v<SC[i].r[1]||i===SC.length-1)return i;return SC.length-1}
function frame(v){
 cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle='#0b0f17';cx.fillRect(0,0,W,H);
 const s=sceneAt(v),[a,b]=SC[s].r,p=clamp((v-a)/(b-a),0,1),XF=.35;
 if(s<SC.length-1&&p>1-XF){const k=ease((p-(1-XF))/XF);photo(SC[s],p,1);photo(SC[s+1],0,k)}
 else photo(SC[s],p,1);
 if(SC[s].ride){const g=clamp(p/.14,0,1)*(1-clamp((p-.8)/.14,0,1));bars(ease(g),1);cx.fillStyle=`rgba(8,6,4,${.25*g})`;cx.fillRect(0,0,W,H)}
 caps.forEach(c=>{const i=+c.dataset.s;let o=0;
  if(i===s){o=mob()?(s===0?1:clamp(p/.08,0,1))*(s===SC.length-1?1:clamp((1-p)/.08,0,1)):s===0?clamp((.78-p)/.16,0,1):s===SC.length-1?clamp(p/.1,0,1):clamp(p/.1,0,1)*clamp((.78-p)/.12,0,1)}
  c.style.opacity=o;c.classList.toggle('on',o>.5);c.style.transform=(mob()||c.classList.contains('low'))?`translateY(${(1-o)*14}px)`:`translateY(calc(-50% + ${(1-o)*14}px))`});
 if(SC[s].ride){const yp=clamp((p-.08)/.8,0,1);const Y=TT[L].y;const k=Math.min(Y.length-1,Math.floor(yp*Y.length));
  $('.needle').setAttribute('transform',`rotate(${-70+140*yp} 160 170)`);
  if(k!==yi){yi=k;$('#yr').textContent=Y[k][0];$('#ytx').textContent=Y[k][1];$$('.ticks text').forEach((e,j)=>e.classList.toggle('on',j===k))}}
 bar.style.width=(v*100)+'%';
}
function ticks(){const g=$('.ticks');const Y=TT[L].y;g.innerHTML=Y.map((y,i)=>{const a=(-70+140*(i/(Y.length-1)))*Math.PI/180;const x1=160+Math.sin(a)*130,y1=170-Math.cos(a)*130,x2=160+Math.sin(a)*114,y2=170-Math.cos(a)*114,tx=160+Math.sin(a)*152,ty=170-Math.cos(a)*152+5;return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text x="${tx}" y="${ty}">${y[0]}</text>`}).join('')}
function loop(){t=prog();const d=t-tc;if(Math.abs(d)>.0004||need){tc=RM?t:tc+d*.14;frame(tc);need=false}requestAnimationFrame(loop)}
function lang(l){L=l in TT?l:'en';$$('[data-tt]').forEach(e=>{const v=TT[L][e.dataset.tt];if(typeof v==='string')e.textContent=v});ticks();yi=-1;need=true}
KA.on(lang);size();requestAnimationFrame(loop);
}
