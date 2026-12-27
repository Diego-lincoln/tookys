/* TOOKYS v0.9.7: administrative suspension, separate from personal blocks. */
(()=>{
'use strict';
const MESSAGE='Seu cadastro está bloqueado. Envie um e-mail para atm@tookys.com.';
const UNAVAILABLE='Não foi possível consultar o status do cadastro. Conecte-se à internet e tente novamente.';
Object.assign(I18N,{
 [MESSAGE]:['Your account is blocked. Email atm@tookys.com.','Tu cuenta está bloqueada. Envía un correo a atm@tookys.com.','Ваша учётная запись заблокирована. Напишите на atm@tookys.com.','您的账户已被封锁。请发送邮件至 atm@tookys.com。'],
 [UNAVAILABLE]:['Could not check account status. Connect to the internet and try again.','No se pudo consultar el estado de la cuenta. Conéctate y vuelve a intentarlo.','Не удалось проверить статус учётной записи. Подключитесь к интернету и повторите попытку.','无法查询账户状态。请联网后重试。'],
 'Cadastro bloqueado':['Account blocked','Cuenta bloqueada','Учётная запись заблокирована','账户已封锁']
});
const STORAGE='tookys-admin-blocks-v1';
let ids=new Set(),handles=new Set(),lastList='',inflight=null,blockedHashes=new Set();
const blocked=id=>typeof id==='string'&&ids.has(id);
const ownBlocked=()=>!!me()&&blocked(me());
function validList(rows){return Array.isArray(rows)&&rows.every(r=>r&&typeof r.id==='string'&&/^[a-f0-9]{64}$/.test(r.id)&&typeof r.handle==='string'&&/^[a-z0-9_.]{3,24}$/i.test(r.handle));}
function hideStorageRows(){
 for(const b of document.querySelectorAll('#modalBody [data-action="download-stored"],#modalBody [data-action="drop-media"]'))if(blockedHashes.has(b.dataset.id))b.closest('.peeritem')?.remove();
}
function rebuildHashes(){
 blockedHashes=new Set();
 for(const id of ids)for(const e of state.logs[id]||[])if(e.type==='video'&&e.payload?.mediaHash)blockedHashes.add(e.payload.mediaHash);
 for(const e of Object.values(ext().privatePosts||{}))if(blocked(e.author)&&e.payload?.mediaHash)blockedHashes.add(e.payload.mediaHash);
}
function apply(rows,notifyChange=true){
 if(!validList(rows))throw Error('invalid moderation list');
 const key=JSON.stringify(rows.map(r=>({id:r.id,handle:r.handle.toLowerCase()})).sort((a,b)=>a.id.localeCompare(b.id)));
 if(key===lastList){rebuildHashes();return;}
 const was=ownBlocked();
 lastList=key;ids=new Set(rows.map(r=>r.id));handles=new Set(rows.map(r=>r.handle.toLowerCase()));
 rebuildHashes();
 try{localStorage.setItem(STORAGE,key)}catch{}
 if(!notifyChange)return;
 for(const p of [...connected()])if(ownBlocked()||blocked(p.remote))disconnect(p.id);
 for(const h of pending.keys())if(blockedHashes.has(h))pending.delete(h);
 hideStorageRows();
 if(ownBlocked()){
  ONLINE.token=null;ONLINE.authId=null;ONLINE.out=[];ONLINE.outBytes=0;ONLINE.ack=[];ONLINE.retryAt=Date.now()+15000;
  if($('#identityForm')||$('#publishForm')||$('#otpRoot')||$('#producerForm'))closeModal();
  if(!was)toast(T(MESSAGE),true);
 }else if(was){ONLINE.retryAt=0;onlineSchedule();}
 if(watchId&&!postForId(watchId))closeVideo();
 if(commentId&&!postForId(commentId))closeModal();
 document.dispatchEvent(new Event('tookys-moderation-change'));
 render(true);
}
try{const old=JSON.parse(localStorage.getItem(STORAGE)||'[]');if(validList(old))apply(old,false)}catch{}
async function refresh(){
 if(inflight)return inflight;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
 inflight=(async()=>{
  const response=await fetch('moderation-status.php',{cache:'no-store',credentials:'same-origin',signal:controller.signal});
  const j=await response.json();if(!response.ok||!j.ok||!validList(j.blocked))throw Error(UNAVAILABLE);
  apply(j.blocked);return true;
 })().catch(()=>false);
 try{return await inflight}finally{clearTimeout(timer);inflight=null;}
}
window.TOOKYSModeration={isBlocked:(id,handle)=>blocked(id)||typeof handle==='string'&&handles.has(handle.toLowerCase()),refresh};
async function requireAllowed(){
 if(!me())return;
 if(ownBlocked()){
  // A fresh request allows immediate recovery after an administrator unblocks.
  await refresh();if(ownBlocked())throw Error(T(MESSAGE));
 }
 if(!await refresh())throw Error(T(UNAVAILABLE));
 if(ownBlocked())throw Error(T(MESSAGE));
}
const baseLoad=load;
load=async function(...args){await baseLoad(...args);rebuildHashes();await refresh();};
const basePublic=publicPosts,basePrivate=currentPrivatePosts,baseProfile=profile,baseProfiles=profiles;
publicPosts=function(...args){return basePublic(...args).filter(e=>!blocked(e.author))};
currentPrivatePosts=function(...args){return basePrivate(...args).filter(e=>!blocked(e.author))};
profile=function(id){return blocked(id)&&id!==me()?null:baseProfile(id)};
profiles=function(...args){return baseProfiles(...args).filter(p=>!blocked(p.id))};
const baseAccept=accept,baseCache=cacheCard,baseSend=send,baseIncoming=incoming,baseSendLog=sendLog,baseEnsure=onlineEnsure;
accept=async function(e,p){if(ownBlocked()||blocked(e?.author)||blocked(p?.remote))return;return baseAccept(e,p)};
cacheCard=async function(e){if(blocked(e?.author))return false;return baseCache(e)};
function blockedPacket(m){
 if(!m||typeof m!=='object')return false;
 if(m.t==='hello'&&blocked(m.id))return true;
 if(blocked(m.author)||blocked(m.e?.author)||blocked(m.value?.author)||blockedHashes.has(m.hash))return true;
 if(Array.isArray(m.items)&&m.items.some(e=>blocked(e?.author)))return true;
 return false;
}
send=function(p,m){if(ownBlocked()||blocked(p?.remote)||blockedPacket(m))return false;return baseSend(p,m)};
incoming=async function(p,m){if(ownBlocked()||blocked(p?.remote)||blockedPacket(m))return;return baseIncoming(p,m)};
sendLog=async function(p,author,...args){if(ownBlocked()||blocked(author)||blocked(p?.remote))return;return baseSendLog(p,author,...args)};
onlineEnsure=async function(id,...args){if(ownBlocked()||blocked(id))return null;return baseEnsure(id,...args)};
const baseStorage=showStorage,baseMediaURL=mediaURL;
showStorage=function(...args){if(ownBlocked()){showBlocked();return;}const result=baseStorage(...args);hideStorageRows();return result;};
mediaURL=function(hash){return blockedHashes.has(hash)?'':baseMediaURL(hash)};
window.addEventListener('click',e=>{const b=e.target.closest?.('[data-action="download-stored"]');if(b&&(ownBlocked()||blockedHashes.has(b.dataset.id))){e.preventDefault();e.stopImmediatePropagation();toast(T(MESSAGE),true);}},true);
const baseAppend=append,basePrivatePublish=publishPrivate,baseShowPublish=showPublish,baseShowIdentity=showIdentity,baseShowVerification=showVerification;
append=async function(type,payload){if(type==='video'||type==='profile')await requireAllowed();return baseAppend(type,payload)};
publishPrivate=async function(...args){await requireAllowed();return basePrivatePublish(...args)};
function showBlocked(){toast(T(MESSAGE),true);openModal('<h2>'+esc(T('Cadastro bloqueado'))+'</h2><div class="notice warning">'+esc(T(MESSAGE))+'</div><p><a href="mailto:atm@tookys.com">atm@tookys.com</a></p>');}
showPublish=async function(...args){try{await requireAllowed();return baseShowPublish(...args)}catch(e){if(ownBlocked())showBlocked();else toast(e.message,true)}};
showIdentity=function(...args){if(ownBlocked()){showBlocked();return;}return baseShowIdentity(...args)};
showVerification=function(...args){if(ownBlocked()){showBlocked();return;}return baseShowVerification(...args)};
const baseReg=onlineRegister;
onlineRegister=async function(...args){if(ownBlocked()){ONLINE.retryAt=Date.now()+15000;return false;}return baseReg(...args)};
const baseApi=onlineApi;
onlineApi=async function(...args){try{return await baseApi(...args)}catch(e){if(e?.status===423)refresh().catch(()=>{});throw e;}};
const baseRender=render;
render=function(...args){
 const r=baseRender.apply(this,args);const main=$('#content');if(!main)return r;
 if(ownBlocked()){
  const banner='<div class="notice warning" id="adminSuspension"><strong>'+esc(T('Cadastro bloqueado'))+'</strong><p>'+esc(T(MESSAGE))+'</p><a href="mailto:atm@tookys.com">atm@tookys.com</a></div>';
  if(['channel','producer','settings','network','messages'].includes(current))main.innerHTML=banner;
  else if(!$('#adminSuspension'))main.insertAdjacentHTML('afterbegin',banner);
 }
 return r;
};
// A blocked account cannot submit forms that were opened before suspension.
document.addEventListener('submit',e=>{if(ownBlocked()&&e.target?.id!=='searchForm'&&e.target?.id!=='directoryForm'){e.preventDefault();e.stopImmediatePropagation();showBlocked();}},true);
document.addEventListener('DOMContentLoaded',()=>{
 setInterval(()=>refresh().catch(()=>{}),15000);
 window.addEventListener('focus',()=>refresh().catch(()=>{}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh().catch(()=>{})});
});
})();
