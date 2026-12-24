/* every photo, video and text is AES-GCM encrypted; the key comes from the password (PBKDF2) */
{
const $=i=>document.getElementById(i),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),SALT='zkDOU75jbOu/hIxb5FwC9Q==',ROUNDS=600000;
const load=async(name,left=2)=>{try{const r=await fetch(`e/${name}.bin`,name==='index'?{cache:'no-cache'}:{});if(!r.ok)throw Error('reseau');return new Uint8Array(await r.arrayBuffer())}catch(e){if(!left)throw Error('reseau');await new Promise(r=>setTimeout(r,700));return load(name,left-1)}};
const file=async(key,name)=>{const b=await load(name);return crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12))};
const enter=async pw=>{
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(SALT),iterations:ROUNDS},base,{name:'AES-GCM',length:256},false,['decrypt']);
  const {html,data,files}=JSON.parse(new TextDecoder().decode(await file(key,'index'))),done=new Map();
  /* thumbnails stay in memory; of the big files only the last 10 do, or phones run out of memory */
  const src=p=>{if(done.has(p)){const w=done.get(p);done.delete(p);done.set(p,w)}else{
    const big=[...done.keys()].filter(k=>!k.endsWith('_s.webp'));if(big.length>9){done.get(big[0]).then(URL.revokeObjectURL,()=>{});done.delete(big[0])}
    const w=file(key,files[p]).then(b=>URL.createObjectURL(new Blob([b],{type:p.endsWith('.mp4')?'video/mp4':'image/webp'})));w.catch(()=>done.delete(p));done.set(p,w)}return done.get(p)};
  $('lock').remove();document.body.insertAdjacentHTML('afterbegin',html);start(data,src)};
const go=async(pw,quiet)=>{
  if(!pw){$('msg').textContent='Écris le code en chiffres.';return}
  const b=$('lock').querySelector('button');b.disabled=true;$('msg').textContent='Ouverture';
  try{await enter(pw);try{sessionStorage.setItem('rotterdam2',pw)}catch{}}
  catch(e){if(!$('lock'))throw e;b.disabled=false;$('msg').textContent=quiet?'':e.name==='OperationError'?pw.length===8?'Code incorrect.':`Code incorrect : ${pw.length} chiffres reçus, il en faut 8.`:e.message==='reseau'?'Connexion impossible. Réessaie.':`Problème du navigateur (${e.name}). Ouvre le lien dans Chrome ou Safari.`;$('mdp').select()}};
$('lock').onsubmit=e=>{e.preventDefault();const c=$('mdp').value.replace(/\D/g,'');go(c.length===6?c.slice(0,4)+'20'+c.slice(4):c)};
let old;try{old=sessionStorage.getItem('rotterdam2')}catch{}if(old)go(old,true);
}
