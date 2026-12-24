/* D: the media list. src(path): promise of a decrypted blob URL */
function start(D,src){
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,p={})=>Object.assign(document.createElement(t),p),mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const places=[...new Map(D.map(o=>[o.k,o.n]))];
const narrow=matchMedia('(max-width:760px)');narrow.onchange=()=>draw();
const eye=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const m=e.target;eye.unobserve(m);src(m.dataset.p).then(u=>{m.src=u}).catch(()=>setTimeout(()=>m.isConnected&&eye.observe(m),3000))}},{rootMargin:'700px'});
const ready=(m,u)=>new Promise((y,n)=>{m.onload=y;m.onerror=n;m.src=u});
let type='',L=[],at=0,play=false,tm=0;
/* after a filter, go back to the start of the results */
const top=()=>{if($('all').getBoundingClientRect().top<0)$('all').scrollIntoView()};
/* gallery */
function list(){
  let a=D.filter(o=>(!type||(type==='v')===!!o.v)&&(!$('jo').value||o.j==$('jo').value)&&(!$('li').value||o.k===$('li').value));
  if($('so').value==='d')a.reverse();
  if($('so').value==='l')a.sort((x,y)=>places.findIndex(p=>p[0]===x.k)-places.findIndex(p=>p[0]===y.k));
  return a}
function tile(o,i){
  const b=el('button',{className:'t'}),m=el('img',{alt:'',decoding:'async'});m.dataset.p=o.id+'_s.webp';eye.observe(m);
  b.style.setProperty('--r',o.r);b.style.setProperty('--a',[-1.4,.9,-.6,1.5,-1][i%5]+'deg');b.setAttribute('aria-label',`${o.v?'Vidéo':'Photo'}, ${o.n}`);
  b.append(m);if(o.v)b.append(el('span',{textContent:'Vidéo '+mmss(o.v)}));b.onclick=()=>open(i,false);return b}
function draw(){
  L=list();eye.disconnect();const nc=narrow.matches?2:4,group=$('so').value==='l',box=$('all');box.replaceChildren();let g,last;
  L.forEach((o,i)=>{const k=o.k+($('so').value==='l'?'':o.j);
    if(!g||(group&&k!==last)){if(group)box.append(el('h2',{textContent:o.n}));g=el('div',{className:'g'});box.append(g);last=k;for(let c=0;c<nc;c++)g.append(Object.assign(el('div',{className:'co'}),{h:0}))}
    const to=[...g.children].reduce((a,b)=>b.h<a.h-.01?b:a);to.h+=1/o.r+.06;
    to.append(tile(o,i))});
  if(!L.length)box.append(el('p',{className:'none',textContent:'Rien ici avec ces filtres.'}));
  const v=L.filter(o=>o.v).length,p=L.length-v;$('n').textContent=[p&&`${p} photo${p>1?'s':''}`,v&&`${v} vidéo${v>1?'s':''}`].filter(Boolean).join(', ')}
for(const [k,n] of places){$('li').append(el('option',{value:k,textContent:n}))}
for(const b of $('ty').children)b.onclick=()=>{type=b.dataset.v;for(const c of $('ty').children)c.setAttribute('aria-pressed',c===b);draw();top()};
for(const i of['so','jo','li'])$(i).onchange=()=>{draw();top()};$('f').onsubmit=e=>e.preventDefault();
for(const b of document.querySelectorAll('[data-all]'))b.onclick=()=>{$('li').value='';draw();$('all').scrollIntoView({behavior:still?'auto':'smooth'})};
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>L.length&&open(0,true);
/* viewer and slideshow */
/* sound is on by default; if the browser refuses it, the video plays muted and the button turns it on */
let turn=0,loud=true;
const film=()=>$('st').lastChild?.querySelector('video');
const label=()=>{$('sn').hidden=!film()||!!L[at].muet;$('sn').textContent=film()?.muted?'Mettre le son':'Couper le son'};
$('sn').onclick=()=>{const v=film();if(!v)return;v.muted=!v.muted;loud=!v.muted;v.play().catch(()=>{});label()};
async function show(i){
  clearTimeout(tm);const me=++turn,o=L[at=(i+L.length)%L.length],old=()=>me!==turn||!$('d').open,m=el(o.v?'video':'img');
  $('pos').textContent=`${at+1} / ${L.length}`;$('ld').textContent='Chargement';$('sn').hidden=true;
  if(o.v)m.load(); /* inside the tap: iPhone then allows sound on this video */
  try{
    const pic=await src(o.id+'.webp');if(old())return;
    if(o.v)Object.assign(m,{muted:!loud,playsInline:true,loop:!play,poster:pic,onended:()=>play&&!old()&&show(at+1)});
    else{m.alt=`Photo, ${o.n}`;await ready(m,pic);if(old())return}
    const w=el('div',{className:'sl'});
    w.style.setProperty('--x',[-5,4,-1,6][at%4]+'%');w.style.setProperty('--y',[-3,3,0,-2][at%4]+'%');w.style.setProperty('--a',[-4,3,-1.5,5][at%4]+'deg');
    for(const v of $('st').querySelectorAll('video'))v.pause();
    w.append(m);$('st').append(w);while($('st').children.length>3)drain($('st').firstChild);
    if(o.v){m.src=await src(o.id+'.mp4');if(old())return;
      m.play().catch(e=>{if(e.name!=='NotAllowedError'||m.muted)throw e;m.muted=true;return m.play()}).then(()=>old()||label(),e=>{if(e.name==='NotAllowedError'){m.controls=true;m.style.pointerEvents='auto'}})}
    $('ld').textContent='';if(play)later(o.v?Math.min(o.v,12)*1000+400:4200);
    const x=L[(at+1)%L.length];src(x.id+'.webp').then(()=>x.v&&play&&!old()&&src(x.id+'.mp4')).catch(()=>{});
  }catch{if(old())return;$('ld').textContent='Connexion trop faible pour ce média.';if(play)later(2500)}}
function drain(w){const v=w.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}w.remove()}
function later(ms){clearTimeout(tm);tm=setTimeout(()=>play&&show(at+1),ms)}
function mode(p){play=p;$('pp').textContent=p?'Pause':'Défiler';$('st').classList.toggle('play',p)}
/* the viewer is a history step, so the phone's back button closes it */
let shown=false;
function open(i,p){if(shown)return;shown=true;mode(p);if(!$('d').open)$('d').showModal();history.pushState({v:1},'');show(i)}
/* runs once per opening: a double tap must not go back twice and leave the site */
function leave(){if(!shown)return;shown=false;turn++;clearTimeout(tm);mode(false);if($('d').open)$('d').close();[...$('st').children].forEach(drain);$('ld').textContent='';$('sn').hidden=true;if(history.state?.v)history.back()}
addEventListener('popstate',leave);
$('pv').onclick=()=>show(at-1);$('nx').onclick=()=>show(at+1);$('cl').onclick=leave;
$('pp').onclick=()=>{mode(!play);clearTimeout(tm);if(play)show(at+1);else for(const v of $('st').querySelectorAll('video'))v.loop=true};
$('d').onclose=()=>{if(!$('d').open)leave()};
$('d').onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};
let x0=null;$('st').onpointerdown=e=>x0=e.clientX;$('st').onpointerup=e=>{if(x0===null)return;const q=e.clientX-x0;x0=null;if(Math.abs(q)>40)show(at+(q<0?1:-1))};$('st').onpointercancel=()=>x0=null;$('st').style.touchAction='pan-y';
/* heroes */
const best=['20261222_211629','20261223_170024','1797957012950','20261222_194607','1797948937865','20261223_151447','20261222_203034','20261223_183610','1797948937917'];let q=0;
async function drop(first){
  const k=q++,m=el('img',{alt:''});
  try{await ready(m,await src(best[k%best.length]+'_s.webp'))}catch{return}
  m.style.setProperty('--x',[-16,14,-4,10][k%4]+'%');m.style.setProperty('--y',[-5,3,6,-3][k%4]+'%');m.style.setProperty('--a',[-7,5,-2,8][k%4]+'deg');if(first!==true)m.className='in';
  $('pile').append(m);while($('pile').children.length>4)$('pile').firstChild.remove()}
for(let i=0;i<4;i++)drop(true);$('pile').onclick=drop;if(!still)setInterval(()=>{if(!$('d').open&&!document.hidden&&scrollY<innerHeight)drop()},3200);
draw();
}
