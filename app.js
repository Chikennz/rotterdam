/* D: the media list. src(path): promise of a decrypted blob URL */
function start(D,src){
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,p={})=>Object.assign(document.createElement(t),p),mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const places=[...new Map(D.map(o=>[o.k,o.n]))];
const narrow=matchMedia('(max-width:760px)');narrow.onchange=()=>draw();
const put=(m,k,p)=>src(p).then(u=>{m[k]=u}).catch(()=>{});
const eye=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){eye.unobserve(e.target);put(e.target,'src',e.target.dataset.p)}},{rootMargin:'700px'});
let type='',L=[],at=0,play=false,tm=0;
/* gallery */
function list(){
  let a=D.filter(o=>(!type||(type==='v')===!!o.v)&&(!$('jo').value||o.j==$('jo').value)&&(!$('li').value||o.k===$('li').value));
  if($('so').value==='d')a.reverse();
  if($('so').value==='l')a.sort((x,y)=>places.findIndex(p=>p[0]===x.k)-places.findIndex(p=>p[0]===y.k));
  return a}
function tile(o,i){
  const b=el('button',{className:'t'}),m=el('img',{alt:'',decoding:'async'});m.dataset.p=o.id+'_s.jpg';eye.observe(m);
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
for(const b of $('ty').children)b.onclick=()=>{type=b.dataset.v;for(const c of $('ty').children)c.setAttribute('aria-pressed',c===b);draw()};
for(const i of['so','jo','li'])$(i).onchange=draw;$('f').onsubmit=e=>e.preventDefault();
for(const b of document.querySelectorAll('[data-all]'))b.onclick=()=>{$('li').value='';draw();$('all').scrollIntoView({behavior:still?'auto':'smooth'})};
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>L.length&&open(0,true);
/* viewer and slideshow */
function show(i){
  clearTimeout(tm);at=(i+L.length)%L.length;const o=L[at],w=el('div',{className:'sl'});let m;
  const now=()=>w.isConnected&&L[at]===o,wait=ms=>{if(now()&&play)later(ms)};
  if(o.v){m=el('video',{muted:true,playsInline:true,autoplay:true,loop:!play});put(m,'poster',o.id+'.jpg');m.onended=()=>play&&now()&&show(at+1);
    src(o.id+'.mp4').then(u=>{if(!now())return;m.src=u;m.play().catch(()=>{});wait(Math.min(o.v,12)*1000+400)}).catch(()=>wait(1500))}
  else{m=el('img',{alt:`Photo, ${o.n}`});src(o.id+'.jpg').then(u=>{m.src=u;wait(4200)}).catch(()=>wait(1500))}
  w.style.setProperty('--x',[-5,4,-1,6][at%4]+'%');w.style.setProperty('--y',[-3,3,0,-2][at%4]+'%');w.style.setProperty('--a',[-4,3,-1.5,5][at%4]+'deg');
  w.append(m);for(const v of $('st').querySelectorAll('video'))v.pause();$('st').append(w);
  while($('st').children.length>4)$('st').firstChild.remove();
  $('pos').textContent=`${at+1} / ${L.length}`;
  const x=L[(at+1)%L.length];src(x.id+'.jpg').catch(()=>{})}
function later(ms){clearTimeout(tm);tm=setTimeout(()=>play&&show(at+1),ms)}
function mode(p){play=p;$('pp').textContent=p?'Pause':'Défiler';$('st').classList.toggle('play',p)}
function open(i,p){mode(p);$('st').replaceChildren();if(!$('d').open)$('d').showModal();show(i)}
$('pv').onclick=()=>show(at-1);$('nx').onclick=()=>show(at+1);$('cl').onclick=()=>$('d').close();
$('pp').onclick=()=>{mode(!play);clearTimeout(tm);if(play)show(at+1);else for(const v of $('st').querySelectorAll('video'))v.loop=true};
$('d').onclose=()=>{if($('d').open)return;clearTimeout(tm);mode(false);$('st').replaceChildren()};
$('d').onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};
let x0=null;$('st').onpointerdown=e=>x0=e.clientX;$('st').onpointerup=e=>{if(x0===null)return;const q=e.clientX-x0;x0=null;if(Math.abs(q)>40)show(at+(q<0?1:-1))};$('st').style.touchAction='pan-y';
/* heroes */
const best=['20261222_211629','20261223_170024','1797957012950','20261222_194607','1797948937865','20261223_151447','20261222_203034','20261223_183610','1797948937917'];let q=0;
function drop(first){const m=el('img',{alt:''});put(m,'src',best[q%best.length]+'_s.jpg');m.style.setProperty('--x',[-16,14,-4,10][q%4]+'%');m.style.setProperty('--y',[-5,3,6,-3][q%4]+'%');m.style.setProperty('--a',[-7,5,-2,8][q%4]+'deg');if(first!==true)m.className='in';q++;$('pile').append(m);while($('pile').children.length>4)$('pile').firstChild.remove()}
for(let i=0;i<4;i++)drop(true);$('pile').onclick=drop;if(!still)setInterval(()=>{if(!$('d').open&&!document.hidden)drop()},3200);
draw();
}
