/* Shared chrome for every inner page: header, menu, footer, language, cursor, page transitions, reveals */
{
const U={
en:{home:"Home",about:"About us",att:"Attorneys",exp:"Expertise",mat:"Matters",news:"News",car:"Careers",con:"Contact us",menu:"Open menu",close:"Close menu",talk:"Talk to our attorneys.",addrL:"Address",addr:"41 Abdel Khalek Sarwat St., Cairo, Egypt",telL:"Telephone",mailL:"Email",pages:"Pages",copy:"© 2026 Karim Adel Law Office. All rights reserved.",tag:"Concept prototype by innova village",back:"Back",more:"Read more",lang:"Language"},
de:{home:"Startseite",about:"Über uns",att:"Rechtsanwälte",exp:"Expertise",mat:"Referenzen",news:"News",car:"Karriere",con:"Kontakt",menu:"Menü öffnen",close:"Menü schließen",talk:"Sprechen Sie mit unseren Anwälten.",addrL:"Adresse",addr:"41 Abdel Khalek Sarwat St., Kairo, Ägypten",telL:"Telefon",mailL:"E-Mail",pages:"Seiten",copy:"© 2026 Kanzlei Karim Adel. Alle Rechte vorbehalten.",tag:"Konzept-Prototyp von innova village",back:"Zurück",more:"Weiterlesen",lang:"Sprache"}};
const NAV0=[["about","about.html"],["att","attorneys.html"],["exp","expertise.html"],["mat","matters.html"],["news","news.html"],["car","careers.html"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAV=NAV0;let L='en';try{L=localStorage.getItem('ka-lang')||'en'}catch(e){}
if(L!=='de')L='en';
const page=document.body.dataset.page||'';
const arrow='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const KA=window.KA={U,$,$$,esc,arrow,RM,get lang(){return L},subs:[],data:null};

function chrome(){
 const u=U[L];
 $('#hdr').innerHTML=`<aside class="sb" id="hd"><a class="logo" href="index.html" aria-label="Karim Adel, ${esc(u.home)}"><img src="img/logo.webp" alt="Karim Adel"></a>
<nav class="nav" aria-label="Main"><a href="index.html"${page==='home'?' aria-current="page"':''}>${esc(u.home)}</a>${NAV.map(([k,h])=>`<a href="${h}"${page===k?' aria-current="page"':''}>${esc(u[k])}</a>`).join('')}<a href="contact.html"${page==='con'?' aria-current="page"':''}>${esc(u.con)}</a></nav>
<div class="sb-foot"><div class="lang" role="group" aria-label="${esc(u.lang)}"><button type="button" data-l="en" aria-pressed="${L==='en'}">EN</button><button type="button" data-l="de" aria-pressed="${L==='de'}">DE</button></div><p>+20 2 2391 4344<br>karim@karimadel.com.eg</p><small>${esc(u.copy)}</small></div>
<button class="menu-btn" type="button" aria-label="${esc(u.menu)}" aria-expanded="false" aria-controls="drawer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button></aside>
<div class="drawer" id="drawer" aria-label="Menu"><button class="x" type="button" aria-label="${esc(u.close)}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><a href="index.html">${esc(u.home)}</a>${NAV.map(([k,h])=>`<a href="${h}">${esc(u[k])}</a>`).join('')}<a href="contact.html">${esc(u.con)}</a><div class="lang" role="group" aria-label="${esc(u.lang)}" style="margin-top:24px;align-self:flex-start"><button type="button" data-l="en" aria-pressed="${L==='en'}">EN</button><button type="button" data-l="de" aria-pressed="${L==='de'}">DE</button></div></div>`;
 $('#ftr').innerHTML=`<footer class="ft"><div class="wrap"><img src="img/logo.webp" alt="Karim Adel" class="flogo"><p class="fl">${esc(u.addr)}<br>+20 2 2391 4344 <span class="dot">· </span><span class="ml">karim@karimadel.com.eg</span></p><nav aria-label="${esc(u.pages)}">${NAV.map(([k,h])=>`<a href="${h}">${esc(u[k])}</a>`).join('')}<a href="contact.html">${esc(u.con)}</a></nav><p class="cp">${esc(u.copy)}</p></div><button type="button" class="totop" aria-label="Back to top"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button></footer>`;
 $('.totop').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
 $('#ctag').textContent=u.tag;
 $$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
 const dr=$('#drawer'),mb=$('.menu-btn');
 mb.addEventListener('click',()=>{dr.classList.add('open');document.documentElement.style.overflow='hidden';mb.setAttribute('aria-expanded','true');$('.x',dr).focus()});
 $('.x',dr).addEventListener('click',()=>{dr.classList.remove('open');document.documentElement.style.overflow='';mb.setAttribute('aria-expanded','false');mb.focus()});
 document.documentElement.lang=L;document.documentElement.style.overflow='';
}
function setLang(l){
 if(l===L)return;L=l;try{localStorage.setItem('ka-lang',l)}catch(e){}
 document.body.classList.add('swap');
 setTimeout(()=>{chrome();KA.subs.forEach(f=>f(L));document.body.classList.remove('swap');reveal()},RM?0:300);
}
KA.setLang=setLang;
KA.on=f=>{KA.subs.push(f);if(KA.data)f(L)};

/* headline word split */
KA.split=el=>{if(!el)return;el.innerHTML=el.textContent.split(' ').map((w,i)=>`<span class="w"><i style="transition-delay:${(i*.05).toFixed(2)}s">${esc(w)}</i></span>`).join(' ')};
/* blocks from content.json */
KA.blocks=b=>(b||[]).map(([t,v])=>t==='ul'?`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:t==='h'?`<h3>${esc(v)}</h3>`:`<p>${esc(v)}</p>`).join('');

/* reveal on scroll */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){$$('[data-rv]:not(.rv)').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=((+el.dataset.rv||0)*.08)+'s';if(io&&!RM)io.observe(el);else el.classList.add('in')})}
KA.reveal=reveal;

/* header scroll */
let last=0;addEventListener('scroll',()=>{const y=scrollY,h=$('#hd');if(!h)return;h.classList.toggle('solid',y>40);last=y},{passive:true});

/* cursor */
const cur=$('#cur');
if(cur&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});document.addEventListener('pointerover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,[data-hot]')))}else cur&&cur.remove();

/* page transitions between the site's own pages */
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||a.target)return;
 const h=a.getAttribute('href');if(!/^[a-z-]+\.html(#[a-z0-9-]+)?$/.test(h))return;
 const samePage=h.split('#')[0]===location.pathname.split('/').pop();
 if(samePage){if(h.includes('#')){e.preventDefault();location.hash=h.split('#')[1]}return}
 if(RM)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>{location.href=h},420);
});
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');const x=$('.drawer.open .x');if(x)x.click()}});

chrome();
fetch('data/content.json?v=3').then(r=>r.json()).then(d=>{KA.data=d;KA.subs.forEach(f=>f(L));reveal();requestAnimationFrame(()=>document.body.classList.add('ready'))}).catch(()=>{document.body.classList.add('ready')});
setTimeout(()=>document.body.classList.add('ready'),500); /* never hold the page behind the curtain on a slow line */
}
