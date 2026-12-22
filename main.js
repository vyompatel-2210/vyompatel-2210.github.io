(()=>{const pdf='Vyom-Patel-Resume.pdf';const zoom=document.getElementById('zoomCV'),page=document.getElementById('cvPage');
zoom.onclick=()=>{const on=zoom.getAttribute('aria-pressed')!=='true';page.style.width=on?'max(155%,940px)':'100%';zoom.textContent=on?'Zoom out −':'Zoom in +';zoom.setAttribute('aria-pressed',String(on))};
document.getElementById('savePDF').href=pdf;
})();;
const nav=document.querySelector('nav'),menu=document.querySelector('#menu');
function toggle(open){nav.classList.toggle('show',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function active(){let current='home';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<155)current=s.id==='approach'?'skills':s.id});if(innerHeight+scrollY>=document.body.scrollHeight-3)current='contact';for(let a of nav.children)a.classList.toggle('active',a.hash==='#'+current)}
addEventListener('scroll',active);active();
const c=document.querySelector('canvas'),g=c.getContext('2d'),button=document.querySelector('#motion');
let w,h,m,t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,visible=true;
function resize(){w=c.clientWidth;h=c.clientHeight;m=w<=740;let d=Math.min(2,devicePixelRatio);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);draw()}
function draw(){
g.clearRect(0,0,w,h);
let seed=454;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const x0=m?-w*.12:w*.34,W=m?w*1.24:w*.72,Y=m?h-148:h*.51,H=m?215:Math.min(h*.78,w*.42);
for(let j=0;j<670;j++){let x=rand()*w,y=rand()*h,r=rand()**4*1.4+.3;g.fillStyle='rgba(150,203,255,'+(rand()*.65*(m&&y<h-300||!m&&x<w*.46?.18:1))+')';g.fillRect(x,y,r,r)}
g.globalCompositeOperation='lighter';
const sin=Math.sin,cos=Math.cos;
for(let j=0;j<116;j++){
let z=j/115,alpha=.28+.5*(.5+.5*cos(z*16+t));
let grad=g.createLinearGradient(x0,0,x0+W,0);
for(let [k,color] of [[0,'#00000000'],[.17,'#1847b944'],[.39,'#346bff'],[.62,'#44bdff'],[.78,'#405bff'],[1,'#8449ff']])grad.addColorStop(k,color);
g.fillStyle=g.strokeStyle=grad;
g.beginPath();
for(let i=0;i<=230;i++){
let u=i/230,x=x0+W*u;
let a=u*7.9+z*3.6+t*.32;
let y=Y+H*(.24*sin(a-.95)+.12*cos(u*12-z*3+t*.21)+.32*(z-.5)+.10*sin(z*6+u*5+t*.5)+.13*(.5-u));
let r=(.52+rand()*.86)*(m?.78:1)*(1+.45*sin(z*12+u*5));
g.lineTo(x,y);g.globalAlpha=alpha;g.fillRect(x,y,r,r);
if(rand()<.042){let dy=(rand()-.5)*H*.65;g.globalAlpha=rand()*.9;g.fillRect(x,y+dy,r*1.4,r*1.4)}
if(rand()<.00085&&u>.29){let glow=g.createRadialGradient(x,y,0,x,y,12);glow.addColorStop(0,'white');glow.addColorStop(.16,'#589fff');glow.addColorStop(1,'#004bff00');g.fillStyle=glow;g.globalAlpha=.88;g.fillRect(x-12,y-12,24,24);g.fillStyle=grad}
}
g.globalAlpha=j%6===0?.29:.065;g.lineWidth=.65;g.stroke()
}
g.globalAlpha=1;g.globalCompositeOperation='source-over'
}
function label(){button.setAttribute('aria-label',paused?'Play animation':'Pause animation');button.querySelector('path').setAttribute('d',paused?'M8 5L19 12 8 19Z':'M9 6v12m6-12v12')}
function frame(now){if(paused||!visible)return;if(now-last>40){t+=Math.min(80,now-last)*.001;last=now;draw()}requestAnimationFrame(frame)}
button.onclick=()=>{paused=!paused;label();if(!paused)requestAnimationFrame(frame)};
new IntersectionObserver(([e])=>{let start=!visible&&e.isIntersecting;visible=e.isIntersecting;if(start)requestAnimationFrame(frame)}).observe(c);
addEventListener('resize',resize);resize();label();requestAnimationFrame(frame);
;
(()=>{
const get=id=>document.getElementById(id);
function choices(group,change){
 const buttons=Array.from(group.querySelectorAll('button'));
 for(const b of buttons){
  b.setAttribute('aria-pressed',b===buttons[0]);
  b.onclick=()=>{for(const other of buttons)other.setAttribute('aria-pressed',other===b);change(b)};
 }
}
choices(get('filters'),b=>{for(const a of document.querySelectorAll('[data-kind]'))a.hidden=b.dataset.category!=='all'&&a.dataset.kind!==b.dataset.category});
for(const box of document.querySelectorAll('.flow')) choices(box,b=>box.querySelector('p').textContent=b.dataset.note);
const chart=get('chart'),initial=chart.innerHTML;
choices(get('chartSwitch'),b=>{chart.innerHTML=b.dataset.chart==='trips'?initial:
'<strong>4,983</strong><div>Trips that ended before they started</div><div style="margin:18px auto 12px;color:#ffc576">≈ 0.33% of all trips</div><div class="caption">About 1 in 305 of the 1.52 million trips.<br>Only the reversed timestamp check is counted.</div>'});
choices(get('lampSwitch'),b=>b.closest('.lamp').dataset.state=b.dataset.pose);
choices(get('swatches'),b=>document.querySelector('.clothes svg g:last-child').setAttribute('fill',b.dataset.ink));
const outputs={
help:'Try whoami, profile, projects, skills, education, experience, contact or clear.\nUse go projects to jump to a section. ↑ and ↓ recall commands.',
whoami:'Vyom Patel · Computer Science at UIC\nChicago, Illinois · Class of 2028',
profile:'name: Vyom Patel\nfocus: data engineering\nlearning: AI and machine learning\nlanguages: English, Gujarati, Hindi, Sanskrit\ncurrent work: teaching CS 107 and calculus',
projects:'01  Chicago Divvy Trips Pipeline\n02  Animatronic Desk Lamp\n03  Outfit Customizer\n04  TapMint\n\nTry go projects to explore each one.',
skills:'Data       Python, SQL, DuckDB, SQLite\nHardware   C++, Arduino, ESP32-CAM\nWeb        HTML, CSS, JavaScript\nDesign     Fusion 360, Adobe Creative Suite',
education:'University of Illinois Chicago\nB.S. Computer Science · GPA 3.8 · May 2028',
experience:'CS 107 teaching assistant · UIC\nCalculus II peer learning assistant · UIC\nOrientation leader · UIC, summer 2026\nFounder and president · VEMA Club',
contact:'vyom3210@gmail.com\ngithub.com/vyompatel-2210\nlinkedin.com/in/vyom-a-patel\n\nUse go contact to draft an email.'
};
const log=get('termLog'),field=get('command'),historyList=[];
let cursor=0;
function run(raw){
 const cmd=raw.trim().toLowerCase();
 if(!cmd)return;
 historyList.push(cmd);if(historyList.length>30)historyList.shift();cursor=historyList.length;field.value='';
 if(cmd==='clear'){log.replaceChildren();return}
 const target=cmd.match(/^go (home|about|projects|skills|experience|education|contact|approach)$/);
 const entry=document.createElement('div'),prompt=document.createElement('span'),answer=document.createElement('pre');
 prompt.textContent='$ '+cmd;
 answer.textContent=target?'Opening '+target[1]+'…':Object.hasOwn(outputs,cmd)?outputs[cmd]:'Unknown command. Type help for options.';
 entry.append(prompt,answer);log.append(entry);if(log.childElementCount>24)log.firstElementChild.remove();
 log.scrollTop=log.scrollHeight;
 if(target){const dest=get(target[1]);dest.tabIndex=-1;dest.focus({preventScroll:true});dest.scrollIntoView()}
}
get('shell').onsubmit=e=>{e.preventDefault();run(field.value)};
get('clearTerm').onclick=()=>run('clear');
get('shortcuts').querySelectorAll('button').forEach(b=>b.onclick=()=>run(b.textContent));
field.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor=Math.max(0,Math.min(historyList.length,cursor+(e.key==='ArrowUp'?-1:1)));field.value=historyList[cursor]||''}};
const form=get('message'),status=get('draftStatus');
function draft(){
 const {sender,email,body}=form.elements;
 for(const el of [sender,email,body])el.setCustomValidity(el.value.trim()?'':'Please complete this field.');
 if(!form.reportValidity())return;
 return {subject:'Portfolio inquiry from '+sender.value.trim(),body:body.value.trim()+'\n\n'+sender.value.trim()+'\n'+email.value.trim()};
}
form.oninput=e=>e.target.setCustomValidity('');
form.onsubmit=e=>{e.preventDefault();const d=draft();if(!d)return;
 status.textContent='Send the draft in your email app. If it didn’t open, copy the message and email vyom3210@gmail.com.';
 location.href='mailto:vyom3210@gmail.com?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body);
};
get('copyDraft').onclick=async()=>{const d=draft();if(!d)return;
 const text=d.subject+'\n\n'+d.body;
 try{await navigator.clipboard.writeText(text);status.textContent='Copied. Paste into an email to vyom3210@gmail.com.'}
 catch{status.textContent='Select and copy your message below.';const box=document.createElement('textarea');box.readOnly=true;box.value=text;box.rows=7;box.setAttribute('aria-label','Message to copy');status.append(box);box.select()}
};
})();
