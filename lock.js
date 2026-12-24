/* every photo, video and text is AES-GCM encrypted; the key comes from the password (PBKDF2) */
{
const $=i=>document.getElementById(i),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),SALT='zkDOU75jbOu/hIxb5FwC9Q==',ROUNDS=600000;
const file=async(key,name)=>{const r=await fetch(`e/${name}.bin`);if(!r.ok)throw Error('reseau');const b=new Uint8Array(await r.arrayBuffer());return crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12))};
const enter=async pw=>{
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(SALT),iterations:ROUNDS},base,{name:'AES-GCM',length:256},false,['decrypt']);
  const {html,data,files}=JSON.parse(new TextDecoder().decode(await file(key,'index'))),done=new Map();
  const src=p=>{if(!done.has(p)){const w=file(key,files[p]).then(b=>URL.createObjectURL(new Blob([b],{type:p.endsWith('.mp4')?'video/mp4':'image/jpeg'})));w.catch(()=>done.delete(p));done.set(p,w)}return done.get(p)};
  $('lock').remove();document.body.insertAdjacentHTML('afterbegin',html);start(data,src)};
const go=async(pw,quiet)=>{
  const b=$('lock').querySelector('button');b.disabled=true;$('msg').textContent='Ouverture';
  try{await enter(pw);try{sessionStorage.setItem('rotterdam2',pw)}catch{}}
  catch(e){if(!$('lock'))throw e;b.disabled=false;$('msg').textContent=quiet?'':e.message==='reseau'?'Connexion impossible. Réessaie.':'Code incorrect.';$('mdp').select()}};
$('lock').onsubmit=e=>{e.preventDefault();go($('mdp').value.replace(/\D/g,''))};
let old;try{old=sessionStorage.getItem('rotterdam2')}catch{}if(old)go(old,true);
}
