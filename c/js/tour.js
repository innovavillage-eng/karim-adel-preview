/* Homepage office tour: scroll through edited photos of the real office */
{
const {$,$$,RM}=KA;
/* the seven places of the walk, in order; k is filled with "Scene n of 7" */
const TT={
en:{scene:(n,t)=>`Scene ${n} of ${t}`,places:["The street","The building","The entrance","The elevator","Second floor","Reception","The boardroom"],rail:"Places in the walk",
k0:"41 Abdel Khalek Sarwat Street, Cairo",t0:"Since 1939",s0:"An office in the heart of Cairo for more than eight decades.",hint:"Scroll to enter",
s1:"A historic downtown address near the Old Opera Square.",
s2:"Number 41, a classic downtown doorway.",
s3:"Up to the second floor.",
s5:"Welcome to Karim Adel.",
s6:"Where every mandate begins.",
s7:"Disputes are prepared, contracts negotiated and deals closed here.",b1:"Book a consultation",b2:"Our expertise",
note:"Prototype · photos of the office, edited",
fl:[["G","Ground floor"],["1","First floor"],["2","Second floor"]]},
de:{scene:(n,t)=>`Szene ${n} von ${t}`,places:["Die Straße","Das Gebäude","Der Eingang","Der Aufzug","Zweiter Stock","Empfang","Konferenzraum"],rail:"Orte des Rundgangs",
k0:"41 Abdel Khalek Sarwat Straße, Kairo",t0:"Seit 1939",s0:"Eine Kanzlei im Herzen Kairos seit mehr als acht Jahrzehnten.",hint:"Scrollen Sie hinein",
s1:"Eine historische Adresse in der Innenstadt nahe dem Alten Opernplatz.",
s2:"Hausnummer 41, ein klassischer Eingang in der Innenstadt.",
s3:"Hinauf in den zweiten Stock.",
s5:"Willkommen bei Karim Adel.",
s6:"Wo jedes Mandat beginnt.",
s7:"Hier werden Streitigkeiten vorbereitet, Verträge verhandelt und Transaktionen abgeschlossen.",b1:"Beratung vereinbaren",b2:"Unsere Expertise",
note:"Prototyp · bearbeitete Fotos der Kanzlei",
fl:[["E","Erdgeschoss"],["1","Erster Stock"],["2","Zweiter Stock"]]}};
const PLACE=[0,1,2,3,3,4,5,6]; /* scene in the list below -> place in the walk */

/* scenes: photo, scroll range, zoom from and to, focal point in the photo */
const SC=[
 {k:'building-wide',r:[0,.13],z:[1,1.55],f:[.515,.78],m:{z:[1,1.5],f:[.515,.72]}},
 {k:'facade',r:[.13,.25],z:[1,1.3],f:[.5,.72],m:{z:[1,1.4],f:[.5,.85]}},
 {k:'gate',r:[.25,.37],z:[1,1.25],f:[.5,.56],m:{z:[1,1.1],f:[.56,.45]}},
 {k:'elevator-open',r:[.37,.48],z:[1,1.9],f:[.625,.62],m:{z:[1,1.9],f:[.625,.6]}},
 {k:'elevator-open',r:[.48,.62],z:[1.9,2.05],f:[.625,.62],ride:1,m:{z:[1.9,2.05],f:[.625,.6]}},
 {k:'door-tall',r:[.62,.74],z:[1.22,1],f:[.385,.55],sx:.46,m:{w:[.52,.68],f:[.535,.55]}},
 {k:'reception',r:[.74,.86],z:[1,1.08],f:[.55,.5],m:{z:[1.04,1],f:[.4,.5],pan:.16}},
 {k:'boardroom-deep',r:[.86,1],z:[1.12,1],f:[.5,.5],sx:.55,m:{z:[1.18,1],f:[.5,.55]}}];
/* m: framing for phones, where the photo sits above the text. w is the share of the photo's width that stays in view, pan slides sideways */

let t=0,tc=0,need=true,L='en',yi=-1,pi=-1;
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
 if(SC[s].ride){const yp=clamp((p-.16)/.62,0,1),F=TT[L].fl,k=Math.round(yp*(F.length-1));
  $('.needle').setAttribute('transform',`rotate(${-62+124*yp} 160 170)`);
  if(k!==yi){yi=k;$('#yr').textContent=F[k][0];$('#ytx').textContent=F[k][1];$$('.ticks text').forEach((e,j)=>e.classList.toggle('on',j===k))}}
 if(PLACE[s]!==pi){pi=PLACE[s];$$('#rail button').forEach((b,j)=>{b.classList.toggle('past',j<pi);if(j===pi)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
 bar.style.width=(v*100)+'%';
}
function ticks(){const g=$('.ticks'),F=TT[L].fl;g.innerHTML=F.map((y,i)=>{const a=(-62+124*(i/(F.length-1)))*Math.PI/180,q=(r)=>[160+Math.sin(a)*r,170-Math.cos(a)*r],[x1,y1]=q(130),[x2,y2]=q(116),[tx,ty]=q(94);return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text x="${tx}" y="${ty+10}">${y[0]}</text>`}).join('')}
function places(){const P=TT[L].places,r=$('#rail');r.setAttribute('aria-label',TT[L].rail);
 r.innerHTML=P.map(p=>`<button type="button"><span>${p}</span><i aria-hidden="true"></i></button>`).join('');
 $$('button',r).forEach((b,j)=>b.addEventListener('click',()=>{const [a,z]=SC[PLACE.indexOf(j)].r,st=$('#stage'),top=parseFloat(getComputedStyle(st).top)||0,v=j?a+(z-a)*.3:0;
  scrollTo({top:tour.getBoundingClientRect().top+scrollY-top+v*(tour.offsetHeight-st.offsetHeight),behavior:RM?'auto':'smooth'})}));
 $$('[data-place]').forEach(e=>{const n=+e.dataset.place;e.textContent=e.classList.contains('k')?TT[L].scene(n+1,P.length):P[n]});pi=-1}
function loop(){t=prog();const d=t-tc;if(Math.abs(d)>.0004||need){tc=RM?t:tc+d*.14;frame(tc);need=false}requestAnimationFrame(loop)}
function lang(l){L=l in TT?l:'en';$$('[data-tt]').forEach(e=>{const v=TT[L][e.dataset.tt];if(typeof v==='string')e.textContent=v});ticks();places();yi=-1;need=true}
KA.on(lang);size();requestAnimationFrame(loop);
}
