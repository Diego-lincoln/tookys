// TOOKYS 0.9.3 — local media downloads and explicit permanent account deletion.
// Loaded after app.js; the existing app.js and its counters are not modified.
(() => {
 'use strict';
 const translations={
  'Baixar arquivo original':['Download original file','Descargar archivo original','Скачать исходный файл','下载原始文件'],
  'Baixar':['Download','Descargar','Скачать','下载'],
  'Vídeos armazenados':['Stored media','Archivos almacenados','Сохранённые файлы','已存储文件'],
  'Somente mídias que estão neste dispositivo podem ser baixadas. Depois de restaurar a identidade, use Reanexar vídeo original para recuperar arquivos que faltam.':['Only media on this device can be downloaded. After restoring your identity, use Reattach original video to recover missing files.','Solo se pueden descargar los archivos de este dispositivo. Tras restaurar la identidad, usa Volver a adjuntar vídeo original para recuperar los archivos que faltan.','Можно скачать только файлы на этом устройстве. После восстановления ключа повторно прикрепите отсутствующие оригиналы.','仅可下载此设备上的媒体。恢复身份后，重新附加原始视频以找回缺失文件。'],
  'Vídeo privado recebido: download reservado ao produtor.':['Received private video: download reserved for the creator.','Vídeo privado recibido: descarga reservada al creador.','Полученное приватное видео: скачивание доступно только автору.','收到的私密视频仅创作者可下载。'],
  'Arquivo indisponível neste dispositivo.':['File unavailable on this device.','Archivo no disponible en este dispositivo.','Файл недоступен на этом устройстве.','此设备上的文件不可用。'],
  'Excluir perfil e apagar todos os dados':['Delete profile and erase all data','Eliminar perfil y borrar todos los datos','Удалить профиль и все данные','删除个人资料及所有数据'],
  'Zona de exclusão':['Account deletion','Eliminación de cuenta','Удаление аккаунта','账户删除'],
  'A exclusão remove sua identidade, arquivos, mensagens, preferências e histórico deste nó. No modo online, também remove o cadastro, contatos e mensagens temporárias do servidor. A ação é irreversível.':['Deletion removes your identity, files, messages, settings and history from this node. In online mode it also removes your profile, contacts and temporary messages from the server. This is irreversible.','La eliminación borra tu identidad, archivos, mensajes, ajustes e historial de este nodo. En modo en línea también elimina tu perfil, contactos y mensajes temporales del servidor. Es irreversible.','Удаление стирает идентификатор, файлы, сообщения, настройки и историю этого узла. В онлайн-режиме также удаляются профиль, контакты и временные сообщения на сервере. Действие необратимо.','删除将清除此节点的身份、文件、消息、设置及历史记录。在线模式也将删除服务器上的个人资料、联系人及临时消息。此操作不可逆。'],
  'Faça um backup antes de continuar. Cópias já recebidas por outros nós, backups externos e os dados de outros dispositivos não podem ser apagados à distância. O servidor mantém apenas o identificador revogado para impedir a reativação.':['Create a backup before continuing. Copies already received by other nodes, external backups and other devices cannot be erased remotely. The server keeps only the revoked identifier to prevent reactivation.','Haz una copia antes de continuar. Las copias de otros nodos, copias externas y otros dispositivos no se pueden borrar a distancia. El servidor conserva solo el identificador revocado para impedir su reactivación.','Сделайте резервную копию. Копии на других узлах, внешние резервные копии и другие устройства нельзя удалить удалённо. Сервер хранит только отозванный идентификатор для предотвращения повторной регистрации.','请先备份。无法远程删除其他节点收到的副本、外部备份以及其他设备的数据。服务器仅保留撤销的标识符，以防止重新注册。'],
  'Digite EXCLUIR para confirmar':['Type DELETE to confirm','Escribe ELIMINAR para confirmar','Введите УДАЛИТЬ для подтверждения','输入 删除 进行确认'],
  'EXCLUIR':['DELETE','ELIMINAR','УДАЛИТЬ','删除'],
  'Excluir definitivamente':['Delete permanently','Eliminar definitivamente','Удалить навсегда','永久删除'],
  'Cancelar':['Cancel','Cancelar','Отмена','取消'],
  'Confirmação incorreta.':['Incorrect confirmation.','Confirmación incorrecta.','Неверное подтверждение.','确认内容不正确。'],
  'Excluindo perfil e dados. Não feche esta página.':['Deleting profile and data. Do not close this page.','Eliminando perfil y datos. No cierres esta página.','Удаление профиля и данных. Не закрывайте страницу.','正在删除个人资料和数据。请勿关闭此页。'],
  'Feche as outras abas TOOKYS deste mesmo nó para concluir a exclusão.':['Close the other TOOKYS tabs for this same node to finish deletion.','Cierra las otras pestañas de TOOKYS de este mismo nodo para terminar.','Закройте другие вкладки TOOKYS этого узла для завершения удаления.','请关闭此节点的其他 TOOKYS 标签页以完成删除。'],
  'O perfil não foi excluído. Mantenha a identidade neste dispositivo e tente novamente com a API atualizada e online.':['The profile was not confirmed deleted. Keep the identity on this device and retry with the updated API online.','No se confirmó la eliminación. Conserva la identidad en este dispositivo y reintenta con la API actualizada y en línea.','Удаление профиля не подтверждено. Сохраните ключ и повторите попытку с обновлённым онлайн API.','未确认个人资料已删除。请保留此设备上的身份，并在 API 更新且在线后重试。'],
  'Dados deste nó excluídos.':['This node’s data was erased.','Datos de este nodo eliminados.','Данные узла удалены.','此节点的数据已删除。'],
  'A identidade deste nó está sendo excluída em outra aba.':['This node’s identity is being deleted in another tab.','La identidad de este nodo se está eliminando en otra pestaña.','Идентификатор этого узла удаляется в другой вкладке.','正在其他标签页删除此节点的身份。']
 };
 Object.assign(I18N,translations);
 const originalSettings=renderSettings, originalLoad=load, originalDbReq=dbReq;
 const wipeKey='tookys-local-wipe-v093:'+nodeKey, dbName='synk-p2p-v1-'+nodeKey;
 let erasing=false, submitting=false;
 const marker=()=>{try{return localStorage.getItem(wipeKey)||''}catch{return ''}};
 const setMarker=v=>{try{localStorage.setItem(wipeKey,v)}catch{}};
 let initialMarker=marker();
 const pendingMarker=()=>marker().startsWith('pending:');
 // The guard prevents stale asynchronous actions or other updated tabs from writing after deletion.
 dbReq=(...args)=>{if(erasing||marker()!==initialMarker)return Promise.reject(Error(T('A identidade deste nó está sendo excluída em outra aba.')));return originalDbReq(...args)};
 function stopThisNode(){
  erasing=true;
  ONLINE.epoch++;
  if(ONLINE.timer)clearTimeout(ONLINE.timer);ONLINE.timer=null;
  if(ONLINE.flushTimer)clearTimeout(ONLINE.flushTimer);ONLINE.flushTimer=null;
  ONLINE.token=null;ONLINE.authId=null;ONLINE.out=[];ONLINE.outBytes=0;ONLINE.ack=[];
  try{localMessage('bye');clearInterval(localTimer);localBus?.close()}catch{}
  for(const p of [...peers.values()]){
   try{if(p.online)closeOnlinePeer(p,false);else{clearWatch(p);p.dc?.close();p.pc?.close()}}catch{}
  }
  peers.clear();pending.clear();clearTimeout(rerenderTimer);
  for(const u of mediaUrls.values())try{URL.revokeObjectURL(u)}catch{}
  mediaUrls.clear();media.clear();
  // Drop references to private keys, contacts, messages and media immediately.
  state={identity:null,contact:null,contactSearch:false,retainConsent:false,social:{},followOut:{},followIn:{},followDecisions:{},followGrants:{},cards:{},logs:{},following:[],saved:[],likes:[],blocks:[],notifications:[],settings:{online:false}};
  try{db?.close()}catch{}
 }
 function eraseDatabase(onBlocked=()=>{}){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.deleteDatabase(dbName);
   req.onblocked=onBlocked;req.onerror=()=>reject(req.error||Error('IndexedDB'));
   req.onsuccess=()=>resolve();
  });
 }
 function reloadWithoutProfileLink(){
  const u=new URL(location.href);u.hash='';location.replace(u.href);
 }
 function showWipeStatus(text){const el=document.getElementById('deleteAccountStatus');if(el)el.textContent=text;else toast(text,true)}
 // A deletion marker contains a random operation ID, not the identity or any personal data.
 // On reload following an interrupted confirmed deletion, finish deleting the local database.
 load=async()=>{
  if(pendingMarker()){
   const op=marker().slice(8);await eraseDatabase(()=>showWipeStatus(T('Feche as outras abas TOOKYS deste mesmo nó para concluir a exclusão.')));
   setMarker('done:'+op);initialMarker=marker();
  }
  await originalLoad();
  db.onversionchange=()=>{if(pendingMarker()){stopThisNode();showWipeStatus(T('A identidade deste nó está sendo excluída em outra aba.'))}else db.close()};
 };
 window.addEventListener('storage',ev=>{
  if(ev.key!==wipeKey||ev.newValue===initialMarker)return;
  if(ev.newValue?.startsWith('pending:')){stopThisNode();showWipeStatus(T('A identidade deste nó está sendo excluída em outra aba.'))}
  if(ev.newValue?.startsWith('done:')){stopThisNode();reloadWithoutProfileLink()}
 });
 const extensions={'video/mp4':'.mp4','video/webm':'.webm','video/ogg':'.ogv','video/quicktime':'.mov','video/x-m4v':'.m4v','image/jpeg':'.jpg','image/png':'.png'};
 function storedDownloadAllowed(hash){
  if(!media.has(hash))return false;
  if(publicPostForHash(hash))return true;
  return !Object.values(ext().privatePosts).some(e=>e?.payload?.mediaHash===hash&&e.author!==me());
 }
 function storedFilename(hash,blob){
  const post=postForHash(hash), title=String(post?.payload?.title||'tookys').replace(/[\\/:*?"<>|\x00-\x1f]+/g,'-').trim().slice(0,80).replace(/[. ]+$/,'')||'tookys';
  return title+'-'+hash.slice(0,12)+(extensions[blob.type]||extensions[post?.payload?.mime]||'.bin');
 }
 function downloadStored(hash){
  const blob=media.get(hash);if(!blob){toast(T('Arquivo indisponível neste dispositivo.'),true);return}
  if(!storedDownloadAllowed(hash)){toast(T('Vídeo privado recebido: download reservado ao produtor.'),true);return}
  download(blob,storedFilename(hash,blob));
 }
 showStorage=()=>openModal('<h2>'+esc(T('Vídeos armazenados'))+'</h2><p class="sub">'+esc(T('Somente mídias que estão neste dispositivo podem ser baixadas. Depois de restaurar a identidade, use Reanexar vídeo original para recuperar arquivos que faltam.'))+'</p>'+(media.size?[...media].map(([hash,blob])=>'<div class="peeritem" style="flex-wrap:wrap"><div><strong>'+esc(postForHash(hash)?.payload.title||T('Arquivo sem publicação ativa'))+'</strong><small>'+fmt(blob.size)+'</small>'+(!storedDownloadAllowed(hash)?'<small>'+esc(T('Vídeo privado recebido: download reservado ao produtor.'))+'</small>':'')+'</div><div class="actions" style="flex-wrap:wrap">'+(storedDownloadAllowed(hash)?button(T('Baixar'),'download-stored','download','secondary','data-id="'+hash+'" title="'+esc(T('Baixar arquivo original'))+'"'):'')+button(T('Remover'),'drop-media','trash','danger','data-id="'+hash+'"')+'</div></div>').join(''):T('<p class="muted small">Nenhum arquivo armazenado.</p>'))+'<div class="modal-actions">'+button(T('Reanexar vídeo original'),'reattach','upload','secondary')+'</div>');
 renderSettings=main=>{
  originalSettings(main);
  main.insertAdjacentHTML('beforeend','<div class="card panel" style="border-color:#7b414b"><h2>'+esc(T('Zona de exclusão'))+'</h2><p class="small muted">'+esc(T('A exclusão remove sua identidade, arquivos, mensagens, preferências e histórico deste nó. No modo online, também remove o cadastro, contatos e mensagens temporárias do servidor. A ação é irreversível.'))+'</p>'+button(T('Excluir perfil e apagar todos os dados'),'delete-account-ui','trash','danger')+'</div>');
 };
 function showDelete(){
  const keyword=T('EXCLUIR');
  openModal('<h2>'+esc(T('Excluir perfil e apagar todos os dados'))+'</h2><div class="notice warning">'+esc(T('A exclusão remove sua identidade, arquivos, mensagens, preferências e histórico deste nó. No modo online, também remove o cadastro, contatos e mensagens temporárias do servidor. A ação é irreversível.'))+'</div><p class="small muted">'+esc(T('Faça um backup antes de continuar. Cópias já recebidas por outros nós, backups externos e os dados de outros dispositivos não podem ser apagados à distância. O servidor mantém apenas o identificador revogado para impedir a reativação.'))+'</p><form id="deleteAccountForm"><div class="inputgroup"><label for="deleteAccountWord">'+esc(T('Digite EXCLUIR para confirmar'))+'</label><input id="deleteAccountWord" autocomplete="off" autocapitalize="off" spellcheck="false" required></div><p id="deleteAccountStatus" class="small muted" role="status"></p><div class="modal-actions"><button class="secondary" type="button" id="cancelDeleteAccount">'+esc(T('Cancelar'))+'</button><button class="danger" type="submit">'+esc(T('Excluir definitivamente'))+'</button></div></form>');
  $('#cancelDeleteAccount').onclick=()=>{if(!submitting)closeModal()};
  $('#deleteAccountForm').onsubmit=async e=>{
   e.preventDefault();if(submitting||erasing)return;
   if($('#deleteAccountWord').value.trim().toUpperCase()!==keyword.toUpperCase()){showWipeStatus(T('Confirmação incorreta.'));return}
   submitting=true;const btn=e.submitter;btn.disabled=true;$('#cancelDeleteAccount').disabled=true;
   showWipeStatus(T('Excluindo perfil e dados. Não feche esta página.'));
   try{
    if(me()&&['https:','http:'].includes(location.protocol)){
     // Proof of key ownership, not simply a session token. Do not register
     // an offline identity, upload contact data, or destroy its local key first.
     const id=me(),card=profileRecord(id);if(!card)throw Error(T('O perfil não foi excluído. Mantenha a identidade neste dispositivo e tente novamente com a API atualizada e online.'));
     const {nonce}=await onlineApi('challenge',{id});
     const signature=await signOnline('TOOKYS-DELETE1|'+id+'|'+nonce);
     const result=await onlineApi('delete-account',{card,nonce,signature});
     if(result.deleted!==true)throw Error(T('O perfil não foi excluído. Mantenha a identidade neste dispositivo e tente novamente com a API atualizada e online.'));
    }
    const op=crypto.randomUUID();setMarker('pending:'+op);
    stopThisNode();
    await eraseDatabase(()=>showWipeStatus(T('Feche as outras abas TOOKYS deste mesmo nó para concluir a exclusão.')));
    setMarker('done:'+op);showWipeStatus(T('Dados deste nó excluídos.'));reloadWithoutProfileLink();
   }catch(err){
    showWipeStatus((erasing?'':T('O perfil não foi excluído. Mantenha a identidade neste dispositivo e tente novamente com a API atualizada e online.')+' ')+(err?.message||''));
    if(!erasing){submitting=false;btn.disabled=false;$('#cancelDeleteAccount').disabled=false}
   }
  };
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('[data-action]');
  if(a?.dataset.action==='download-stored'){e.preventDefault();e.stopImmediatePropagation();if(!submitting&&!erasing)downloadStored(a.dataset.id);return}
  if(a?.dataset.action==='delete-account-ui'){e.preventDefault();e.stopImmediatePropagation();if(!submitting&&!erasing)showDelete();return}
  if(submitting||erasing){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 document.addEventListener('cancel',e=>{if(submitting||erasing)e.preventDefault()},true);
})();
