/* TOOKYS 0.9.9: first public-video recommendation, additive to the original P2P publisher. */
(()=>{
'use strict';
Object.assign(I18N,{
 'Seu primeiro vídeo público será copiado para o feed de recomendações da Tookys.com. Fotos, vídeos privados e os próximos vídeos continuam no seu nó P2P.':['Your first public video will be copied to the Tookys.com recommendation feed. Photos, private videos and later videos remain on your P2P node.','Tu primer vídeo público se copiará al feed de recomendaciones de Tookys.com. Las fotos, los vídeos privados y los posteriores permanecen en tu nodo P2P.','Первое публичное видео будет скопировано в рекомендации Tookys.com. Фото, частные и последующие видео остаются в вашем P2P-узле.','你的第一条公开视频将复制到 Tookys.com 推荐动态。照片、私密视频及后续视频保留在你的 P2P 节点。'],
 'Primeiro vídeo enviado às recomendações da TOOKYS.':['First video sent to TOOKYS recommendations.','Primer vídeo enviado a las recomendaciones de TOOKYS.','Первое видео отправлено в рекомендации TOOKYS.','首条视频已发送至 TOOKYS 推荐。'],
 'O primeiro vídeo está salvo no P2P. O envio às recomendações será tentado novamente.':['Your first video is saved on P2P. Recommendation upload will be retried.','El primer vídeo está guardado en P2P. Se reintentará el envío a recomendaciones.','Первое видео сохранено в P2P. Отправка в рекомендации будет повторена.','首条视频已保存在 P2P。推荐上传将重试。'],
 'O primeiro vídeo continua no P2P. A hospedagem precisa de conversão para MP4 para recomendá-lo.':['The first video remains on P2P. The host needs MP4 conversion to recommend it.','El primer vídeo sigue en P2P. El alojamiento necesita conversión a MP4 para recomendarlo.','Первое видео остаётся в P2P. Для рекомендации серверу нужно преобразование в MP4.','首条视频仍在 P2P 中。主机需要 MP4 转换功能才能推荐。'],
 'Recomendação retirada. Nenhum vídeo posterior será enviado.':['Recommendation withdrawn. No later video will be sent.','Recomendación retirada. No se enviarán vídeos posteriores.','Рекомендация удалена. Следующие видео отправляться не будут.','推荐已撤回，不会发送后续视频。']
});
const canonical=()=>location.protocol==='https:'&&location.hostname==='tookys.com'&&new URL('.',location.href).pathname==='/';
const endpoint=()=>new URL('first-video.php',location.href).href;
const queueKey=id=>'tookys-first-video-v099:'+id;
const firstPublicVideo=id=>(state.logs[id]||[]).find(e=>e.type==='video'&&typeof e.payload?.mime==='string'&&e.payload.mime.startsWith('video/'));
const findEntry=(id,hash)=>(state.logs[id]||[]).find(e=>e.hash===hash);
const setQueue=(id,value)=>dbReq('kv','readwrite',s=>s.put(value,queueKey(id)));
const getQueue=id=>dbReq('kv','readonly',s=>s.get(queueKey(id)));
function clearQueue(id,value){
 return dbReq('kv','readwrite',s=>{
  const req=s.get(queueKey(id));req.onsuccess=()=>{if(req.result?.hash===value.hash&&req.result?.mode===value.mode)s.delete(queueKey(id));};
  return req;
 });
}
let working=false,retryAt=0,lastNotice='';
function notifyOnce(message){if(lastNotice!==message){lastNotice=message;toast(T(message),message.includes('tentado novamente')||message.includes('conversão'));}}
async function request(action,entry,blob){
 const auth=ONLINE.token,id=me(),headers={'X-SYNK-Protocol':'4','X-SYNK-Token':auth};
 let body;
 if(blob){body=new FormData();body.append('action',action);body.append('entry',JSON.stringify(entry));body.append('video',blob,'first-video');}
 else{headers['Content-Type']='application/json';body=JSON.stringify({action,entry});}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),blob?360000:25000);
 try{
  const r=await fetch(endpoint(),{method:'POST',headers,body,credentials:'same-origin',cache:'no-store',signal:controller.signal});
  const j=await r.json().catch(()=>null);
  if(r.status===401&&ONLINE.token===auth&&me()===id){ONLINE.token=null;ONLINE.authId=null;}
  if(!r.ok||!j?.ok)throw Error(j?.error||'Upload failed');
  return j;
 }finally{clearTimeout(timer)}
}
async function flushQueue(force=false){
 if(working||(!force&&Date.now()<retryAt)||!canonical()||!db||!me()||!onlineEnabled())return;
 const id=me();working=true;
 try{
  const q=await getQueue(id);if(!q)return;
  const entry=findEntry(id,q.hash),first=firstPublicVideo(id);
  if(!entry||!first){await clearQueue(id,q);return;}
  if(q.mode==='upload'){
   if(entry.hash!==first.hash||entry.type!=='video'){await clearQueue(id,q);return;}
   const deletion=(state.logs[id]||[]).find(e=>e.type==='delete'&&e.payload.target===first.hash);
   if(deletion){await setQueue(id,{mode:'remove',hash:deletion.hash});retryAt=0;return;}
  }else if(q.mode!=='remove'||entry.type!=='delete'||entry.payload.target!==first.hash){await clearQueue(id,q);return;}
  if(!ONLINE.available)await onlineBoot();
  if(me()!==id||!await onlineRegister()||me()!==id||!ONLINE.token||ONLINE.authId!==id)throw Error('Offline');
  if(q.mode==='remove'){
   await request('remove',entry);await clearQueue(id,q);notifyOnce('Recomendação retirada. Nenhum vídeo posterior será enviado.');return;
  }
  const blob=media.get(entry.payload.mediaHash);
  if(!blob||blob.size!==entry.payload.size){retryAt=Date.now()+60000;return;}
  const claim=await request('claim',entry);
  if(claim.state==='ready'||claim.state==='removed'||claim.state==='already-claimed'){
   await clearQueue(id,q);
   if(claim.state==='ready')notifyOnce('Primeiro vídeo enviado às recomendações da TOOKYS.');
   return;
  }
  if(!claim.upload){retryAt=Date.now()+300000;notifyOnce('O primeiro vídeo continua no P2P. A hospedagem precisa de conversão para MP4 para recomendá-lo.');return;}
  // Recheck the exact queued public post after authentication and before any binary upload.
  const latest=await getQueue(id);
  if(me()!==id||latest?.mode!=='upload'||latest.hash!==entry.hash||(state.logs[id]||[]).some(e=>e.type==='delete'&&e.payload.target===entry.hash))return;
  const uploaded=await request('upload',entry,blob);
  if(uploaded.state==='ready'||uploaded.state==='removed'){
   await clearQueue(id,q);retryAt=0;
   if(uploaded.state==='ready'){notifyOnce('Primeiro vídeo enviado às recomendações da TOOKYS.');document.dispatchEvent(new Event('tookys-first-video-ready'));}
  }else throw Error('Pending');
 }catch(e){retryAt=Date.now()+60000;notifyOnce('O primeiro vídeo está salvo no P2P. O envio às recomendações será tentado novamente.');}
 finally{working=false;}
}
const baseAppend=append;
append=async function(type,payload){
 const id=me(),previous=id&&firstPublicVideo(id);
 const entry=await baseAppend(type,payload);
 // Private videos use publishPrivate(), not append('video'). The signed MIME excludes photos.
 if(!canonical()||!db||!id||me()!==id||entry?.author!==id)return entry;
 try{
  if(type==='video'&&!previous&&firstPublicVideo(id)?.hash===entry.hash&&entry.payload.mime.startsWith('video/')){
   await setQueue(id,{mode:'upload',hash:entry.hash});retryAt=0;lastNotice='';setTimeout(()=>flushQueue(true),0);
  }else if(type==='delete'&&previous?.hash===payload.target){
   await setQueue(id,{mode:'remove',hash:entry.hash});retryAt=0;lastNotice='';setTimeout(()=>flushQueue(true),0);
  }
 }catch(e){toast(T('O primeiro vídeo está salvo no P2P. O envio às recomendações será tentado novamente.'),true)}
 return entry;
};
const baseShow=showPublish;
showPublish=async function(...args){
 const result=await baseShow.apply(this,args);
 if(canonical()&&me()&&!firstPublicVideo(me())){
  const form=document.querySelector('#publishForm');
  if(form){
   const notice=document.createElement('p');notice.className='notice small';notice.textContent=T('Seu primeiro vídeo público será copiado para o feed de recomendações da Tookys.com. Fotos, vídeos privados e os próximos vídeos continuam no seu nó P2P.');
   form.querySelector('.modal-actions')?.before(notice);
  }
 }
 return result;
};
document.addEventListener('DOMContentLoaded',()=>{
 if(!canonical())return;
 setInterval(()=>flushQueue(),20000);
 window.addEventListener('online',()=>flushQueue(true));
 window.addEventListener('focus',()=>flushQueue());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)flushQueue()});
});
})();
