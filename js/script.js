// Edit these lists to add skills and projects. level = bar width (%).
const skills=[['HTML & CSS','Front end','html5',95],['JavaScript','Front end','js',85],['Firebase','Data','database',80],['GitHub / Deployment','Delivery','github',90],['UI/UX Design','Design','pen-nib',75]];
// Replace placeholders with real work. image, demo and source are optional.
const categories=['Web Development','AI & Automation','Android Applications','UI/UX Design','Experimental Projects','Web Applications','Utility Tools','Creative Projects','Personal Projects','Digital Platforms'];
const projects=[
 {title:'CPIM Kanaku',cat:5,demo:'https://kaviyarasan-1997.github.io/cpim-kanaku/',description:'An accounts (kanaku) project made for CPIM.'},
 {title:'Invitation Website',cat:8,demo:'https://kaviyarasan-1997.github.io/invitation/',description:'Wedding invitation for Kaviyarasan and Monnika with venue directions, photos, themes and wishes.'},
 {title:'Kanaku',cat:5,demo:'https://kaviyarasan-1997.github.io/Kanaku/',description:'Tamil donation ledger for committees, with a running total and PDF download.'},
 {title:'Vote',cat:5,demo:'https://kaviyarasan-1997.github.io/Vote/',description:'Voting poll with live rankings, a winner screen and an admin login.'},
 {title:'Find The Drawing',cat:7,demo:'https://kaviyarasan-1997.github.io/findthedrawing/',description:'Real-time multiplayer drawing and guessing game with chat.'},
 {title:'QR Generator',cat:6,demo:'https://kaviyarasan-1997.github.io/QR-Generator/',description:'QR Studio Pro: create, customise and download QR codes for text, links, Wi-Fi, email or phone.'},
 {title:'InfoTalkies',cat:9,demo:'https://mozhihub-localization.github.io/Infotalkies-/',description:'Digital hub for tech and AI updates, websites, apps and developer projects.'},
 {title:'Jantar Mantar',cat:7,demo:'https://mozhihub-localization.github.io/Jantar-mantar-/',description:'Reclaim Jantar Mantar 3D, a protest-themed running game with a leaderboard (DYFI Tamil Nadu edition).'},
 {title:'Earth',cat:7,demo:'https://mozhihub-localization.github.io/Earth-/',description:'Earth Time Tracker Pro: drag around the globe and click to check the time.'},
 {title:'Love Calculator',cat:8,demo:'https://mozhihub-localization.github.io/Love-Calculator/',description:'A just-for-fun compatibility score from two names, in English and Tamil.'},
 {title:'Enterprise App',cat:0},{title:'Firebase Core Engine',cat:0},{title:'Automated AI System',cat:1},{title:'Cinematic UI Variant',cat:3}
].map(p=>({description:'Project details coming soon.',stack:'To be added',image:'',demo:'',source:'',...p}));

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

$('#skillGrid').innerHTML=skills.map(([n,g,i,l])=>`<article class="card"><i class="${['html5','js','github'].includes(i)?'fab':'fas'} fa-${i}"></i><h3>${n}</h3><p>${g}</p><div class="bar" role="img" aria-label="${n}: ${l}%"><span style="--w:${l}%"></span></div></article>`).join('');

const picture=p=>p.image?`<img src="${p.image}" alt="${p.title}" loading="lazy">`:'<div class="ph mono">Preview coming soon</div>';
function show(f){
  const list=projects.filter(p=>f<0||p.cat===f);
  $('#projectGrid').innerHTML=list.map(p=>p.demo?`<article class="card"><div class="ph mono">${p.title}</div><h3>${p.title}</h3><p class="mono">${categories[p.cat]}</p><p>${p.description}</p><a class="btn" href="${p.demo}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${p.title}">Visit Project</a></article>`:`<button class="card" data-i="${projects.indexOf(p)}">${picture(p)}<h3>${p.title}</h3><p>${categories[p.cat]}</p></button>`).join('')||'<p>No projects in this category yet.</p>';
}
['All',...categories].forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.className=i?'':'active';b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('active',x===b));show(i-1)};$('#filters').append(b)});
show(-1);
$('#projectGrid').onclick=e=>{const c=e.target.closest('[data-i]');if(!c)return;const p=projects[c.dataset.i];
  const link=(u,t)=>u?`<a class="btn" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a> `:'';
  $('#modalBody').innerHTML=`${picture(p)}<h3>${p.title}</h3><p>${p.description}</p><p class="mono">${p.stack}</p>${link(p.demo,'Live demo')}${link(p.source,'Source code')}`;$('#modal').showModal()};

const menu=$('#menu'),nav=$('#nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=()=>setMenu(false);
addEventListener('keydown',e=>e.key==='Escape'&&setMenu(false));

const theme=l=>{document.body.classList.toggle('light-mode',l);document.body.classList.toggle('dark-mode',!l)};
try{theme(localStorage.theme==='light')}catch{}
$('#theme').onclick=()=>{const l=!document.body.classList.contains('light-mode');theme(l);try{localStorage.theme=l?'light':'dark'}catch{}};

const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}),{threshold:.08});
$$('#about .split,#skillGrid,#services .grid,#form').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))),{rootMargin:'-45% 0px -50%'});
$$('main section').forEach(s=>spy.observe(s));
addEventListener('scroll',()=>$('#progress').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`,{passive:true});
addEventListener('pointermove',e=>$('#cursor').style.transform=`translate(${e.clientX}px,${e.clientY}px)`);

const tick=()=>$('#clock').textContent=' '+new Date().toLocaleTimeString();tick();setInterval(tick,1000);
if(!still){
  const roles=['Web application developer','AI and automation explorer','UI/UX developer','Creative problem solver'];let r=0;
  setInterval(()=>$('#role').textContent=roles[++r%roles.length],2600);
  const c=$('#energyCanvas'),x=c.getContext('2d');
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
  const dots=Array.from({length:innerWidth<768?25:55},()=>[Math.random()*innerWidth,Math.random()*innerHeight,.1+Math.random()*.3]);
  (function draw(){x.clearRect(0,0,c.width,c.height);x.fillStyle='#ff7a2f88';dots.forEach(d=>{d[1]=(d[1]-d[2]+c.height)%c.height;x.fillRect(d[0],d[1],2,2)});requestAnimationFrame(draw)})();
}

$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button'),s=$('#status');
  b.disabled=true;b.textContent='Sending…';s.textContent='';
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});const j=await r.json();if(!j.success)throw 0;f.reset();s.textContent='Message sent. Thank you.'}
  catch{s.textContent='Message not sent. Check your connection or email me directly.'}
  b.disabled=false;b.textContent='Send message'};
