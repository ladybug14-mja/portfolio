const S=window.SITE;
const thumb=w=>w.img||null;
const tile=(w,extra='')=>{
  const t=thumb(w);
  const style=t?`background-image:url(${t})`:`background:${w.bg};color:${w.fg}`;
  return `<a class="tile ${w.yt?'yt':''} ${extra}" style="${style}" data-yt="${w.yt||''}" href="${w.url||'https://youtu.be/'+w.yt}" ${w.yt?'':'target="_blank" rel="noopener"'}><span class="tt">${w.t}</span><span class="pl">▶</span><span class="nm">${w.t}</span></a>`};
// modal
const modal=document.getElementById('modal');
function openYT(id){modal.innerHTML=`<span class="x">CLOSE ✕</span><iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;modal.classList.add('on')}
if(modal){modal.onclick=e=>{if(e.target===modal||e.target.className==='x'){modal.classList.remove('on');modal.innerHTML=''}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('on');modal.innerHTML=''}});
document.addEventListener('click',e=>{const a=e.target.closest('a.tile[data-yt]');if(a&&a.dataset.yt){e.preventDefault();openYT(a.dataset.yt)}})}
// home
const g=document.getElementById('grid3d');
if(g){
  const pool=S.works.filter(w=>w.yt);const items=[];while(items.length<18){items.push(pool[items.length%pool.length])}
  g.innerHTML=items.map(w=>tile(w)).join('');
  document.querySelector('.cnt').textContent=S.works.length+' PROJECTS';
  const hv=document.getElementById('hv');if(innerWidth<800)hv.src='vid/hero_mobile.mp4';
  document.getElementById('sg').innerHTML=S.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span><i>${s[2]}</i></div>`).join('');
  document.getElementById('phia1').textContent=S.phia[0];document.getElementById('phia2').textContent=S.phia[1];
  document.getElementById('about').textContent=S.bio;
  document.getElementById('exp').innerHTML=S.experience.map(r=>`<div class="row"><span>${r[0]}</span><b>${r[1]}</b><span>${r[2]}</span><span>${r[3]}</span></div>`).join('');
  document.getElementById('craft').innerHTML=S.craft.map(c=>`<span>${c}</span>`).join('');
  document.getElementById('edu').textContent=S.education;
  const m=document.getElementById('mail');m.href='mailto:'+S.email;m.textContent=S.email;
  document.getElementById('ig').href=S.instagram;document.getElementById('li').href=S.linkedin;
  // scroll drift on the grid
  const st=document.querySelector('.grid3d');addEventListener('scroll',()=>{const y=scrollY-innerHeight;st.style.transform=`rotateX(52deg) rotateZ(-28deg) translateY(${-6+Math.max(-20,Math.min(20,y/60))}%)`},{passive:true});
}
// works page
const L=document.getElementById('list');
if(L){
  const cats=['All',...new Set(S.works.map(w=>w.c))];
  const f=document.getElementById('filters');
  const render=c=>{L.innerHTML=S.works.filter(w=>c==='All'||w.c===c).map(w=>`<div class="card">${tile(w)}<div class="meta"><b>${w.t}</b><span>${w.d}</span></div></div>`).join('');f.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.textContent===c))};
  f.innerHTML=cats.map(c=>`<button>${c}</button>`).join('');
  f.onclick=e=>{if(e.target.tagName==='BUTTON')render(e.target.textContent)};
  render('All');document.getElementById('count').textContent=S.works.length+' PROJECTS';
}
// preloader
const pre=document.getElementById('pre');
if(pre){const n=pre.querySelector('.n');let v=0;const t=setInterval(()=>{v+=Math.ceil(Math.random()*7);if(v>=100){v=100;clearInterval(t);setTimeout(()=>pre.classList.add('done'),250)}n.textContent=String(v).padStart(2,'0')},60)}
