const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const P={heart:'M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6a5 5 0 0 1 7.5 6.6zM3 12h4l2-3 3 6 2-3h7',phone:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',cal:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',flask:'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3',leaf:'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.5 6-7',tooth:'M7 3C5 3 3 5 3 8c0 4 2 5 2 9 0 3 1 4 2 4s1.5-3 2-5c.5-1 1-1 1.5 0 .5 2 1 5 2 5s2-1 2-4c0-4 2-5 2-9 0-3-2-5-4-5-2 0-3 1-5 1S9 3 7 3z',shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',star:'M12 2l3 7 7 .5-5 5 1.5 7.5-6.5-4-6.5 4L7 14.5 2 9.5 9 9z',mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',pin:'M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',arr:'M5 12h14M13 6l6 6-6 6',check:'M5 12l5 5 9-10',award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 22l5-3 5 3-1.2-8.1',bed:'M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5',clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',menu:'M4 6h16M4 12h16M4 18h16',up:'M12 19V5M5 12l7-7 7 7',alert:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v5M12 16h.01',send:'M22 2 11 13M22 2l-7 20-4-9-9-4z'};
const icon=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const hydrate=()=>$$('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i,e.className));

/* data → markup */
const SV=[['cardiology','heart','Cardiology Center','Advanced ECG, 4D echo screenings and proactive heart care from senior cardiologists.'],['diagnostics','flask','Express Diagnostics','Same-day lab results, precise digital imaging and gentle home sample collection.'],['wellness','leaf','Executive Wellness','Full preventive health screening, with a private lounge to relax in.'],['dental','tooth','Painless Dentistry','Laser whitening, ceramic implants and smile design in a spa-calm suite.'],['cardiology','shield','Cardiac Rehab & Care','Recovery plans that combine modern medicine with lifestyle guidance.'],['wellness','cross','Family Concierge','One physician for every generation, with priority booking and WhatsApp support.']];
const FL=[['all','All'],['cardiology','Cardiology'],['diagnostics','Diagnostics'],['wellness','Wellness'],['dental','Dental']];
$('#filters').innerHTML=FL.map(([k,l],i)=>`<button data-f="${k}" class="fb px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${i?'bg-crimson-50 text-espresso border-crimson-100 hover:bg-crimson-100':'bg-gradient-to-r from-crimson-600 to-crimson-800 text-white border-transparent shadow-md'}">${l}</button>`).join('');
$('#grid').innerHTML=SV.map(([c,i,t,d],n)=>`<div class="si rv up" data-c="${c}" style="transition-delay:${(n%3)*90}ms"><div class="tilt"><div class="sic w-14 h-14 rounded-2xl ${n%2?'bg-gold-200/50 text-gold-600':'bg-crimson-100 text-crimson-700'} flex items-center justify-center text-2xl mb-6 transition-colors">${icon(i)}</div><h3 class="font-display text-xl font-bold mb-2">${t}</h3><p class="text-muted text-sm leading-relaxed mb-6">${d}</p><a href="#book" class="mt-auto inline-flex items-center gap-2 text-sm font-bold text-crimson-700 hover:text-crimson-900">Reserve suite ${icon('arr','text-xs')}</a></div></div>`).join('');
const ST=[[15,'k+','Happy patients','Trusted by families',96,'#C81D25'],[98,'%','Patient satisfaction','4.9 verified rating',98,'#D4AF37'],[25,'+','Senior specialists','Board-certified experts',88,'#F43F5E'],[0,'24/7','Emergency desk','Zero-wait response',100,'#D4AF37']];
$('#statRow').innerHTML=ST.map(([n,s,t,d,p,c],i)=>`<div class="flex flex-col items-center rv zm" style="transition-delay:${i*90}ms"><div class="relative w-[140px] h-[140px] mb-4"><svg class="w-full h-full" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="8"/><circle class="ring" data-p="${p}" cx="60" cy="60" r="52" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg><div class="absolute inset-0 flex items-center justify-center font-display text-2xl font-extrabold">${n?`<span class="ct" data-t="${n}">0</span>${s}`:s}</div></div><p class="font-display font-bold">${t}</p><p class="text-xs text-gold-300 mt-1">${d}</p></div>`).join('');
const DR=[['Dr. Ananya Sharma','Chief Cardiologist','MD, DM · 14 yrs','Mon–Sat · 9 AM–4 PM','lf'],['Dr. Vikram Nair','Senior Physician','MBBS, MD · 12 yrs','Mon–Fri · 10 AM–6 PM','up'],['Dr. Meera Krishnan','Lead Diagnostics','MBBS, MD · 10 yrs','Tue–Sun · 9:30 AM–5 PM','up'],['Dr. Karthik Raja','Dental Surgeon','BDS, MDS · 9 yrs','Mon–Sat · 11 AM–7 PM','rt']];
$('#docs').innerHTML=DR.map(([n,r,q,h,a],i)=>`<div class="dc bg-ivory rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-crimson-900/15 transition-shadow border border-crimson-100 rv ${a}" style="transition-delay:${i*90}ms"><div class="relative h-64 bg-gradient-to-br ${i%2?'from-gold-200/40':'from-crimson-100/80'} to-ivory flex items-center justify-center overflow-hidden"><span class="absolute top-4 right-4 inline-flex items-center gap-2 bg-ivory/90 px-2.5 py-1 rounded-full text-[11px] font-bold text-crimson-700 border border-crimson-100"><span class="radar flex h-2 w-2"><span class="relative rounded-full h-2 w-2 bg-crimson-600"></span></span>Available</span><div class="fr w-28 h-28 rounded-full bg-gradient-to-br ${i%2?'from-crimson-600 to-crimson-900':'from-burgundy-950 to-crimson-800'} text-gold-300 flex items-center justify-center text-5xl shadow-xl border-4 border-ivory">${icon('user')}</div><div class="ov absolute inset-x-0 bottom-0 bg-burgundy-950/90 backdrop-blur-md text-ivory p-4 text-center border-t border-gold-500/30"><p class="text-xs text-gold-300 mb-2">${h}</p><a href="#book" class="inline-block bg-crimson-600 hover:bg-crimson-500 text-xs font-bold px-5 py-2 rounded-full">Book slot</a></div></div><div class="p-6 text-center"><h3 class="font-display font-bold text-lg">${n}</h3><p class="text-crimson-600 text-sm font-semibold">${r}</p><p class="text-xs text-muted mt-1">${q}</p></div></div>`).join('');
const TS=[['It truly feels like a luxury boutique hotel rather than a hospital. Zero waiting, soothing hospitality, and Dr. Ananya explained every detail with grace.','Priya Sundaram','Cardiology patient'],['From the moment we walked in, the concierge handled everything, including cashless insurance. Calm, spotless and deeply comforting care.','Arun Prakash','Executive wellness guest'],['The best dental suite I have experienced. Completely painless care, warm lighting and instant digital follow-up reports.','Divya Bharathi','Dental care patient']];
$('#slides').innerHTML=TS.map(([q,n,r],i)=>`<div class="slide ${i?'':'on'} flex flex-col items-center justify-center"><p class="text-base sm:text-lg font-medium leading-relaxed max-w-2xl mb-5">${q}</p><div class="stars flex text-gold-500 gap-1 mb-2">${icon('star').repeat(5)}</div><p class="font-display font-bold text-lg">${n}</p><p class="text-xs text-crimson-700 font-semibold">${r}</p></div>`).join('');
$('#dots').innerHTML=TS.map((_,i)=>`<button class="dot h-2.5 rounded-full transition-all duration-300 ${i?'w-2.5 bg-crimson-200':'w-8 bg-crimson-600'}" aria-label="Story ${i+1}"></button>`).join('');
const MQ=[['heart','24/7 cardiac & emergency care'],['clock','Zero-wait appointments'],['bed','Luxury private suites'],['shield','Cashless insurance concierge'],['award','NABH certified excellence']];
const mq=MQ.map(([i,t])=>`<span class="flex items-center gap-2.5 whitespace-nowrap">${icon(i,'text-gold-400')}${t}</span><span class="text-gold-400">•</span>`).join('');
$('#mq').innerHTML=`<div class="flex items-center gap-10 pr-10">${mq}</div><div class="flex items-center gap-10 pr-10" aria-hidden="true">${mq}</div>`;
$('#drifts').innerHTML=Array.from({length:9},(_,i)=>`<span class="drift" style="left:${8+i*11}%;font-size:${16+(i%3)*10}px;animation-duration:${14+i*2}s;animation-delay:-${i*3}s">${icon(i%3?'cross':'heart')}</span>`).join('');
hydrate();
$$('.stars svg').forEach(s=>s.style.fill='currentColor');

/* cursor */
const cD=$('#cDot'),cR=$('#cRing');let mx=-100,my=-100,rx=-100,ry=-100;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cD.style.left=mx+'px';cD.style.top=my+'px'});
(function f(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;cR.style.left=rx+'px';cR.style.top=ry+'px';requestAnimationFrame(f)})();
document.addEventListener('mouseover',e=>cR.classList.toggle('hov',!!e.target.closest('a,button,.tilt,.dc')));

/* preloader */
let done=false;const go=()=>{if(done)return;done=true;$('#pre').classList.add('out');document.body.classList.add('ready')};
addEventListener('load',()=>setTimeout(go,1000));setTimeout(go,3500);

/* scroll: progress, navbar, spy, top button */
const secs=$$('section[id]'),links=$$('#navbar nav a'),tb=$('#top');
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;$('#prog').style.width=(h>0?y/h*100:0)+'%';$('#navbar').classList.toggle('scrolled',y>40);
 let cur='home';secs.forEach(s=>{if(y+160>=s.offsetTop)cur=s.id});links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
 const sh=y>700;tb.classList.toggle('opacity-0',!sh);tb.classList.toggle('translate-y-4',!sh);tb.classList.toggle('pointer-events-none',!sh)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
tb.onclick=()=>scrollTo({top:0});
$('#mBtn').onclick=()=>$('#mMenu').classList.toggle('hidden');$$('.ml').forEach(l=>l.onclick=()=>$('#mMenu').classList.add('hidden'));

/* hero particles */
const cv=$('#cv'),cx=cv.getContext('2d');let pts=[];
function size(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(48,Math.floor(innerWidth/28))},(_,i)=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2.5+1.5,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,c:i%4?'rgba(200,29,37,.36)':'rgba(212,175,55,.5)'}))}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);pts.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>cv.width)p.vx*=-1;if(p.y<0||p.y>cv.height)p.vy*=-1;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fillStyle=p.c;cx.fill();
 for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.strokeStyle=`rgba(200,29,37,${(1-d/115)*.15})`;cx.stroke()}}});requestAnimationFrame(loop)})();
size();addEventListener('resize',size);

/* parallax + magnetic (use `translate`, so they never clash with bob / hover transforms) */
$('#home').addEventListener('mousemove',e=>{const r=$('#stage').getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;$$('.px').forEach(i=>{const d=+i.dataset.d||20;i.style.translate=`${x*d}px ${y*d}px`})});
$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.14}px ${(e.clientY-r.top-r.height/2)*.24}px`});b.addEventListener('mouseleave',()=>b.style.translate='0 0')});
$$('.btn').forEach(b=>b.addEventListener('click',function(e){const c=document.createElement('span'),d=Math.max(this.clientWidth,this.clientHeight),r=this.getBoundingClientRect();c.className='rip';c.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;this.appendChild(c);setTimeout(()=>c.remove(),650)}));

/* tilt + spotlight */
$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');c.style.transform=`perspective(700px) rotateX(${(y/r.height-.5)*-10}deg) rotateY(${(x/r.width-.5)*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});

/* filters */
$$('.fb').forEach(b=>b.onclick=()=>{$$('.fb').forEach(x=>x.className='fb px-5 py-2.5 rounded-full text-sm font-semibold border transition-all bg-crimson-50 text-espresso border-crimson-100 hover:bg-crimson-100');
 b.className='fb px-5 py-2.5 rounded-full text-sm font-semibold border transition-all bg-gradient-to-r from-crimson-600 to-crimson-800 text-white border-transparent shadow-md';
 const f=b.dataset.f;$$('.si').forEach(i=>{const m=f==='all'||i.dataset.c===f;if(m){i.style.display='';setTimeout(()=>i.classList.add('on'),30)}else{i.classList.remove('on');setTimeout(()=>{if(!i.classList.contains('on'))i.style.display='none'},350)}})});

/* reveal + stats */
const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.12});$$('.rv,.h2u').forEach(e=>io.observe(e));
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();
 $$('.ring').forEach(r=>r.style.strokeDashoffset=326.7-326.7*r.dataset.p/100);
 $$('.ct').forEach(c=>{const t=+c.dataset.t,s=performance.now();(function s2(n){const k=Math.min((n-s)/1600,1);c.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(s2)})(s)})},{threshold:.25}).observe($('#stats'));

/* carousel */
const sl=$$('.slide'),dt=$$('.dot');let ci=0,tm;
function show(i){sl.forEach((s,k)=>s.classList.toggle('on',k===i));dt.forEach((d,k)=>{d.classList.toggle('w-8',k===i);d.classList.toggle('bg-crimson-600',k===i);d.classList.toggle('w-2.5',k!==i);d.classList.toggle('bg-crimson-200',k!==i)});ci=i}
const run=()=>{clearInterval(tm);tm=setInterval(()=>show((ci+1)%sl.length),4500)};
dt.forEach((d,i)=>d.onclick=()=>{show(i);run()});$('#car').onmouseenter=()=>clearInterval(tm);$('#car').onmouseleave=run;run();

/* booking form */
const fdt=$('#fdt');fdt.min=new Date().toISOString().split('T')[0];
const toast=m=>{$('#tm').textContent=m;const t=$('#toast');t.classList.remove('hidden');t.classList.add('flex');setTimeout(()=>{t.classList.add('hidden');t.classList.remove('flex')},3400)};
$('#form').addEventListener('submit',e=>{e.preventDefault();
 const f={n:$('#fn'),p:$('#fp'),d:$('#fd'),t:fdt};let bad=null;
 Object.values(f).forEach(i=>i.closest('.fg').classList.remove('bad'));
 const ok={n:f.n.value.trim().length>1,p:/^[+\d][\d\s-]{8,14}$/.test(f.p.value.trim()),d:!!f.d.value,t:!!f.t.value&&f.t.value>=fdt.min};
 for(const k in ok)if(!ok[k]){f[k].closest('.fg').classList.add('bad');bad=bad||k}
 if(bad){toast({n:'Enter your full name.',p:'Enter a valid phone number (9–15 digits).',d:'Choose a specialty.',t:'Choose today or a later date.'}[bad]);f[bad].focus();return}
 $('#mm').textContent=`Thank you, ${f.n.value.trim()}. Your ${f.d.value} visit on ${f.t.value} has been requested. Our concierge will call ${f.p.value.trim()} shortly.`;
 const cb=$('#cfb');cb.innerHTML='';['#C81D25','#D4AF37','#F43F5E','#991B1B','#E9CE7C'].forEach(c=>{for(let k=0;k<6;k++){const p=document.createElement('i');p.className='cf';p.style.cssText=`left:${Math.random()*100}%;background:${c};animation-delay:${Math.random()*.4}s`;cb.appendChild(p)}});
 const m=$('#modal'),mc=$('#mc');m.classList.remove('hidden');m.classList.add('flex');setTimeout(()=>mc.classList.remove('scale-95','opacity-0'),20);$('#mClose').focus();e.target.reset()});
const closeM=()=>{$('#mc').classList.add('scale-95','opacity-0');setTimeout(()=>{$('#modal').classList.add('hidden');$('#modal').classList.remove('flex')},250)};
$('#mClose').onclick=closeM;$('#modal').onclick=e=>{if(e.target.id==='modal')closeM()};addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});