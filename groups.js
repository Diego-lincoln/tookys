/* TOOKYS group protocol v1. Owner-authoritative groups carried over encrypted direct09. */
(()=>{
'use strict';
const LABELS={
 'Messages':['Mensagens','Mensajes','Сообщения','消息'],
 'Groups':['Grupos','Grupos','Группы','群组'],
 'Create group':['Criar grupo','Crear grupo','Создать группу','创建群组'],
 'Group name':['Nome do grupo','Nombre del grupo','Название группы','群组名称'],
 'Description':['Descrição','Descripción','Описание','描述'],
 'Invite approved followers automatically':['Convidar seguidores aprovados automaticamente','Invitar seguidores aprobados automáticamente','Автоматически приглашать одобренных подписчиков','自动邀请已批准的关注者'],
 'Owner':['Proprietário','Propietario','Владелец','群主'],
 'Join group':['Participar do grupo','Unirse al grupo','Вступить в группу','加入群组'],
 'Decline':['Recusar','Rechazar','Отклонить','拒绝'],
 'Leave group':['Sair do grupo','Salir del grupo','Покинуть группу','退出群组'],
 'Invite':['Convidar','Invitar','Пригласить','邀请'],
 'Ban':['Banir','Bloquear','Заблокировать','封禁'],
 'Unban':['Desbanir','Desbloquear','Разблокировать','解除封禁'],
 'Send':['Enviar','Enviar','Отправить','发送'],
 'Write a message':['Escreva uma mensagem','Escribe un mensaje','Напишите сообщение','写消息'],
 'Like':['Curtir','Me gusta','Нравится','点赞'],
 'Comment':['Comentar','Comentar','Ответить','评论'],
 'Delete':['Apagar','Eliminar','Удалить','删除'],
 'Cancel reply':['Cancelar comentário','Cancelar comentario','Отменить ответ','取消评论'],
 'Download attachment':['Carregar anexo','Cargar adjunto','Загрузить вложение','加载附件'],
 'Group members':['Participantes do grupo','Miembros del grupo','Участники группы','群组成员'],
 'Approved followers':['Seguidores aprovados','Seguidores aprobados','Одобренные подписчики','已批准的关注者'],
 'No groups yet':['Nenhum grupo ainda','Aún no hay grupos','Пока нет групп','暂无群组'],
 'Create a profile first':['Crie seu perfil primeiro','Crea tu perfil primero','Сначала создайте профиль','请先创建个人资料'],
 'Create private communities with your followers.':['Crie comunidades privadas com seus seguidores.','Crea comunidades privadas con tus seguidores.','Создавайте закрытые сообщества с подписчиками.','与关注者建立私密社区。'],
 'Only the owner can approve, moderate and synchronize the group.':['O proprietário controla e sincroniza o grupo.','El propietario controla y sincroniza el grupo.','Владелец управляет и синхронизирует группу.','群主负责管理和同步群组。'],
 'Waiting for owner online':['Aguardando proprietário online','Esperando al propietario en línea','Ожидание владельца онлайн','等待群主上线'],
 'Group invitation':['Convite para grupo','Invitación al grupo','Приглашение в группу','群组邀请'],
 'You are banned from this group.':['Você foi banido deste grupo.','Has sido bloqueado de este grupo.','Вы заблокированы в этой группе.','你已被该群组封禁。'],
 'Not a member':['Você não participa deste grupo','No eres miembro','Вы не участник','你不是群组成员'],
 'No messages yet':['Nenhuma mensagem ainda','Aún no hay mensajes','Пока нет сообщений','暂无消息'],
 'Pending synchronization':['Aguardando sincronização','Pendiente de sincronización','Ожидает синхронизации','等待同步'],
 'Attachment: up to 8 MB (photos, GIF, audio, short videos)':['Anexo: até 8 MB (fotos, GIF, áudio e vídeos curtos)','Adjunto: hasta 8 MB (fotos, GIF, audio y vídeos cortos)','Вложение: до 8 МБ (фото, GIF, аудио, короткие видео)','附件：最多 8 MB（照片、GIF、音频、短视频）'],
 'Invalid attachment or size.':['Anexo inválido ou acima de 8 MB.','Adjunto no válido o demasiado grande.','Недопустимое или слишком большое вложение.','附件无效或过大。'],
 'Delete this message?':['Apagar esta mensagem?','¿Eliminar este mensaje?','Удалить сообщение?','删除此消息？'],
 'Ban this member?':['Banir este participante?','¿Bloquear a este miembro?','Заблокировать участника?','封禁此成员？'],
 'Permission denied':['Permissão negada','Permiso denegado','Доступ запрещён','无权限'],
 'Message deleted':['Mensagem apagada','Mensaje eliminado','Сообщение удалено','消息已删除'],
 'Invited':['Convidado','Invitado','Приглашён','已邀请'],
 'Joined':['Participando','Participando','Участник','已加入'],
 'Banned':['Banido','Bloqueado','Заблокирован','已封禁'],
 'Left':['Saiu','Salió','Вышел','已退出'],
 'Declined':['Recusou','Rechazó','Отклонил','已拒绝'],
 'No followers to invite':['Nenhum seguidor para convidar','No hay seguidores para invitar','Нет подписчиков для приглашения','暂无可邀请关注者'],
 'Replying to':['Comentando','Respondiendo a','Ответ для','回复'],
 'Message too long or empty.':['Mensagem vazia ou muito longa.','Mensaje vacío o demasiado largo.','Пустое или слишком длинное сообщение.','消息为空或过长。'],
 'Storage unavailable':['Armazenamento indisponível','Almacenamiento no disponible','Хранилище недоступно','存储不可用'],
 'Loading groups…':['Carregando grupos…','Cargando grupos…','Загрузка групп…','正在加载群组…']
};
Object.assign(NEW_WORDS,LABELS);
NEW_WORDS['Contacts and friends']=LABELS.Messages;
const L=s=>esc(X(s)), K='tookys-group-v1', MAX=8*1024*1024, CHUNK=16384, UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const uid=v=>typeof v==='string'&&UUID.test(v), statuses=['invited','joined','declined','left','banned'];
const types=new Set(['image/jpeg','image/png','image/gif','image/webp','audio/mpeg','audio/mp4','audio/ogg','audio/wav','audio/webm','audio/x-wav','audio/aac','video/mp4','video/webm','video/quicktime']);
const blocked=id=>!!id&&(state.blocks.includes(id)||window.TOOKYSModeration?.isBlocked(id));
const allowed=id=>!blocked(me())&&!blocked(id)&&permitted(id);
const follow=id=>allowed(id)&&activeFollower(id);
const cleanMeta=a=>a&&types.has(a.mime)&&validId(a.hash)&&Number.isSafeInteger(a.size)&&a.size>0&&a.size<=MAX?{mime:a.mime,hash:a.hash,size:a.size}:null;
const key=()=> 'tookys.groups.v1:'+me(), blobKey=(g,i)=>key()+':'+g+':'+i;
let loaded='', store=null, selected='', reply='', dirty=true, lastLang='', lock=Promise.resolve(), busy=false, rotation=0;
const transfers=new Map(), stages=new Map(), sending=new Set(), urls=new Map(), wants=new Map(), outgoing=new Map();
const thread=fn=>{const work=lock.then(fn);lock=work.catch(()=>{});return work};
async function ready(){
 if(!db||!me())return false;
 if(loaded!==me()){
  const id=me();
  for(const v of urls.values())URL.revokeObjectURL(v);urls.clear();transfers.clear();stages.clear();wants.clear();outgoing.clear();selected='';reply='';store=null;
  const next=await dbReq('kv','readonly',s=>s.get('tookys.groups.v1:'+id));if(me()!==id)return false;loaded=id;store=next||{groups:{},pending:{}};dirty=true;
 }
 return true;
}
async function persist(){if(loaded!==me())throw Error(X('Permission denied'));await dbReq('kv','readwrite',s=>s.put(store,key()));dirty=true;redraw();}
const gget=id=>uid(id)?store?.groups[id]:null;
const ours=g=>g?.owner===me(), joined=(g,id)=>ours(g)&&g.members[id]==='joined'&&follow(id);
const validPost=(x, g)=>x&&uid(x.id)&&typeof x.text==='string'&&x.text.length<=2000&&(!x.parent||uid(x.parent)&&g.messages[x.parent]&&!g.messages[x.parent].deleted)&&(!x.attachment||cleanMeta(x.attachment))&&(x.text.trim()||x.attachment);
const displayName=id=>profile(id)?.name||short(id);
const sendg=(id,p)=>allowed(id)?extSendNow(id,{kind:K,...p}):Promise.resolve(false);
const dial=id=>{if(allowed(id)&&!extRoute(id))onlineEnsure(id,true).catch(()=>{})};
const getBlob=(g,i)=>dbReq('kv','readonly',s=>s.get(blobKey(g,i)));
async function putBlob(g,i,b){await ensureMediaQuota(b.size);await dbReq('kv','readwrite',s=>s.put(b,blobKey(g,i)));const k=g+':'+i;if(urls.has(k)){URL.revokeObjectURL(urls.get(k));urls.delete(k)}}
async function dropBlob(g,i){await dbReq('kv','readwrite',s=>s.delete(blobKey(g,i)));const u=urls.get(g+':'+i);if(u){URL.revokeObjectURL(u);urls.delete(g+':'+i)}}
async function status(g,id){return sendg(id,{op:'status',gid:g.id,name:g.name,description:g.description,created:g.created,status:g.members[id]||'left',count: Object.values(g.members).filter(x=>x==='joined').length+1,version:g.memberRev[id]||0})}
function membership(g,id,s){if(g.members[id]!==s){g.members[id]=s;g.memberRev[id]=(g.memberRev[id]||0)+1;return true}return false}
function update(g,m){m.rev=++g.rev;g.messages[m.id]=m}
function remember(g,c,id){g.seen[c.id]=id}
async function commitPost(g,id,c,blob){
 if(!validPost(c,g)||!ours(g)||id!==me()&&!joined(g,id))return false;
 if(g.messages[c.id]||g.seen[c.id])return g.messages[c.id]?.author===id||g.seen[c.id]===id;
 if(c.attachment){if(!blob)return false;await putBlob(g.id,c.id,blob)}
 update(g,{id:c.id,author:id,text:c.text.trim(),parent:c.parent||null,attachment:cleanMeta(c.attachment),ts:Date.now(),likes:[],deleted:false});remember(g,c,id);await persist();return true;
}
async function sync(g,id,after){
 if(!follow(id))return;
 if(!g.members[id]&&g.open){membership(g,id,'invited');await persist()}
 if(!g.members[id])return;
 if(!await status(g,id)||!joined(g,id))return;
 for(const m of Object.values(g.messages).filter(m=>m.rev>after).sort((a,b)=>a.rev-b.rev).slice(0,16)){
  if(!joined(g,id)||!await sendg(id,{op:'record',gid:g.id,msg:{...m,likes:m.likes.includes(id)?[id]:[],likeCount:m.likes.length}}))break;
 }
}
function validRecord(m){return m&&uid(m.id)&&validId(m.author)&&typeof m.text==='string'&&m.text.length<=2000&&(m.parent===null||uid(m.parent))&&(m.attachment===null||cleanMeta(m.attachment))&&Number.isSafeInteger(m.ts)&&Number.isSafeInteger(m.rev)&&m.rev>0&&typeof m.deleted==='boolean'&&Array.isArray(m.likes)&&m.likes.length<=1&&m.likes.every(validId)&&Number.isSafeInteger(m.likeCount)&&m.likeCount>=m.likes.length}
async function ownerCommand(g,id,c){
 if(!c||!uid(c.id)||!follow(id))return;
 if(g.seen[c.id]){if(g.seen[c.id]===id)await sendg(id,{op:'ack',gid:g.id,id:c.id});else await sendg(id,{op:'reject',gid:g.id,id:c.id});return;}
 if(c.action==='join'||c.action==='decline'||c.action==='leave'){
  if(g.members[id]==='banned'||!g.members[id]){await status(g,id);return;}
  membership(g,id,c.action==='join'?'joined':c.action==='decline'?'declined':'left');remember(g,c,id);await persist();await status(g,id);
 }else if(!joined(g,id)){await status(g,id);return;}
 else if(c.action==='post'){
  if(!validPost(c,g)){await sendg(id,{op:'reject',gid:g.id,id:c.id});return;}
  if(c.attachment&&!g.messages[c.id]){
   if(stages.size>=24&&!stages.has(id+':'+g.id+':'+c.id))return;
   stages.set(id+':'+g.id+':'+c.id,{id,gid:g.id,c:{id:c.id,text:c.text,parent:c.parent||null,attachment:cleanMeta(c.attachment)},at:Date.now()});
   await sendg(id,{op:'need-file',gid:g.id,id:c.id});return;
  }
  if(!await commitPost(g,id,c,null)){await sendg(id,{op:'reject',gid:g.id,id:c.id});return;}
 }else if(c.action==='like'){
  const m=uid(c.target)&&g.messages[c.target];if(!m||m.deleted||typeof c.value!=='boolean'){await sendg(id,{op:'reject',gid:g.id,id:c.id});return;}
  const s=new Set(m.likes);if(c.value)s.add(id);else if(!c.value)s.delete(id);m.likes=[...s];update(g,m);remember(g,c,id);await persist();
 }else return;
 await sendg(id,{op:'ack',gid:g.id,id:c.id});
}
async function sendFile(id,gid,mid,b,meta){
 const sk=id+':'+gid+':'+mid;if(sending.has(sk)||!b||b.size!==meta.size)return;
 sending.add(sk);try{
  if(!await sendg(id,{op:'file-start',gid,id:mid,meta}))return;
  for(let i=0;i<b.size;i+=CHUNK){
   const g=gget(gid);if(!g||!allowed(id)||(ours(g)?!joined(g,id):g.status!=='joined')||!await sendg(id,{op:'file-chunk',gid,id:mid,offset:i,data:b64(await b.slice(i,i+CHUNK).arrayBuffer())}))return;
   await new Promise(r=>setTimeout(r,8));
  }
  await sendg(id,{op:'file-end',gid,id:mid});
 }finally{sending.delete(sk)}
}
async function validFile(blob,meta){
 if(blob.size!==meta.size||await digest(await blob.arrayBuffer())!==meta.hash)return false;
 const a=new Uint8Array(await blob.slice(0,32).arrayBuffer()),str=String.fromCharCode(...a);
 if(meta.mime==='image/png')return a[0]===137&&str.slice(1,4)==='PNG';
 if(meta.mime==='image/jpeg')return a[0]===255&&a[1]===216&&a[2]===255;
 if(meta.mime==='image/gif')return str.startsWith('GIF87a')||str.startsWith('GIF89a');
 if(meta.mime==='image/webp')return str.startsWith('RIFF')&&str.slice(8,12)==='WEBP';
 if(meta.mime.includes('wav'))return str.startsWith('RIFF')&&str.slice(8,12)==='WAVE';
 if(meta.mime.includes('webm'))return a[0]===0x1a&&a[1]===0x45&&a[2]===0xdf&&a[3]===0xa3;
 if(meta.mime==='audio/ogg')return str.startsWith('OggS');
 if(meta.mime==='audio/mpeg')return str.startsWith('ID3')||a[0]===255&&(a[1]&224)===224;
 if(meta.mime==='audio/aac')return a[0]===255&&(a[1]&240)===240;
 return str.slice(4,8)==='ftyp';
}
async function receiveFile(id,g,m){
 const k=id+':'+g.id+':'+m.id;
 if(!uid(m.id))return;
 const stage=stages.get(k),record=g.messages[m.id],owner=ours(g);
 const expected=owner?(joined(g,id)&&stage?.c?.attachment):id===g.owner&&g.status==='joined'&&record&&!record.deleted&&wants.has(g.id+':'+m.id)&&record.attachment;
 if(!expected)return;
 if(m.op==='file-start'){
  const meta=cleanMeta(m.meta);if(!meta||meta.hash!==expected.hash||meta.size!==expected.size||meta.mime!==expected.mime||transfers.size>=8&&!transfers.has(k))return;
  transfers.set(k,{meta,parts:new Map(),received:0,at:Date.now()});return;
 }
 const t=transfers.get(k);if(!t)return;t.at=Date.now();
 if(m.op==='file-chunk'){
  if(!Number.isSafeInteger(m.offset)||m.offset<0||m.offset%CHUNK||m.offset>=t.meta.size||typeof m.data!=='string'||m.data.length>Math.ceil(CHUNK/3)*4)return;
  const a=unb64(m.data);if(a.length!==Math.min(CHUNK,t.meta.size-m.offset))return;
  if(!t.parts.has(m.offset)){t.parts.set(m.offset,a);t.received+=a.length;}return;
 }
 if(m.op==='file-end'){
  transfers.delete(k);if(t.received!==t.meta.size)return;
  const b=new Blob([...t.parts.entries()].sort((a,b)=>a[0]-b[0]).map(p=>p[1]),{type:t.meta.mime});
  if(!await validFile(b,t.meta))return;
  if(owner){if(await commitPost(g,id,stage.c,b)){stages.delete(k);await sendg(id,{op:'ack',gid:g.id,id:m.id})}}
  else{await putBlob(g.id,m.id,b);wants.delete(g.id+':'+m.id);dirty=true;redraw()}
 }
}
async function receive(id,m){
 if(!await ready()||!allowed(id)||!uid(m.gid))return;
 let g=gget(m.gid);
 if(m.op==='status'){
  if(g&&g.owner!==id||!g&&!state.following.includes(id)||!statuses.includes(m.status)||typeof m.name!=='string'||!m.name.trim()||m.name.length>80||typeof m.description!=='string'||m.description.length>300||!Number.isSafeInteger(m.version)||m.version<0||!Number.isSafeInteger(m.created))return;
  if(!g){if(m.status!=='invited')return;g=store.groups[m.gid]={id:m.gid,owner:id,messages:{},cursor:0,statusVersion:0,created:m.created};}
  if(m.version<g.statusVersion)return;
  const old=g.status,previousCount=g.count,previousTitle=g.name,previousDescription=g.description,previousVersion=g.statusVersion;Object.assign(g,{name:m.name,description:m.description,status:m.status,statusVersion:m.version,count:Number.isSafeInteger(m.count)?m.count:0});
  if(old==='joined'&&m.status!=='joined'||m.status==='banned'){
   for(const mid of Object.keys(g.messages))await dropBlob(g.id,mid);
   g.messages={};g.cursor=0;
   if(m.status!=='joined')for(const [cid,c] of Object.entries(store.pending))if(c.gid===g.id){await dropBlob(g.id,cid);delete store.pending[cid]}
  }
  if(old!==g.status||previousCount!==g.count||previousTitle!==g.name||previousDescription!==g.description||previousVersion!==g.statusVersion)await persist();return;
 }
 if(!g)return;
 if(m.op==='sync'&&ours(g)){if(Number.isSafeInteger(m.after)&&m.after>=0)await sync(g,id,m.after);return;}
 if(m.op==='cmd'&&ours(g)){await ownerCommand(g,id,m.cmd);return;}
 if(m.op==='record'&&g.owner===id&&g.status==='joined'&&validRecord(m.msg)){
  const msg=m.msg,prior=g.messages[msg.id];if(prior&&prior.rev>=msg.rev)return;
  if(msg.deleted){msg.text='';msg.attachment=null;msg.likes=[];msg.likeCount=0;await dropBlob(g.id,msg.id);}
  g.messages[msg.id]=msg;g.cursor=Math.max(g.cursor||0,msg.rev);await persist();return;
 }
 if((m.op==='ack'||m.op==='reject')&&g.owner===id&&uid(m.id)&&store.pending[m.id]?.gid===g.id){
  const c=store.pending[m.id];if(m.op==='reject'){await dropBlob(g.id,m.id);toast(X('Permission denied'),true)}
  delete store.pending[m.id];await persist();return;
 }
 if(m.op==='need-file'&&g.owner===id&&g.status==='joined'){
  const c=store.pending[m.id];if(c?.gid===g.id&&c.attachment){const b=await getBlob(g.id,m.id);sendFile(id,g.id,m.id,b,c.attachment).catch(()=>{})}return;
 }
 if(m.op==='file-want'&&ours(g)&&joined(g,id)&&uid(m.id)){
  const rec=g.messages[m.id];if(rec?.attachment&&!rec.deleted){const blob=await getBlob(g.id,m.id);sendFile(id,g.id,m.id,blob,rec.attachment).catch(()=>{})}return;
 }
 if(['file-start','file-chunk','file-end'].includes(m.op))await receiveFile(id,g,m);
}
const baseOpen=extOpen,baseHandle=handleExt;
handleExt=async function(p,w){
 const m=await baseOpen(w,p);if(m?.kind!==K)return baseHandle(p,w);
 try{await thread(()=>receive(w.from,m));}catch(e){console.warn('TOOKYS groups: synchronization failed');}return true;
};
async function tick(){
 if(busy||!me()||blocked(me()))return;busy=true;
 try{await thread(async()=>{
  if(!await ready())return;
  const now=Date.now();for(const map of [stages,transfers])for(const [k,t] of map)if(now-t.at>120000)map.delete(k);
  let changed=false, jobs=[];
  for(const g of Object.values(store.groups)){
   if(ours(g)){
    if(g.open)for(const id of Object.keys(state.followIn))if(follow(id)&&!g.members[id])changed=membership(g,id,'invited')||changed;
    for(const id of Object.keys(g.members)){
     if(!follow(id)&&g.members[id]==='joined'){changed=membership(g,id,'left')||changed;continue;}
     if(follow(id))jobs.push({g,id});
    }
   }else if(allowed(g.owner)&&state.following.includes(g.owner)){
    jobs.push({g,id:g.owner});
   }else if(g.status==='joined'||g.status==='invited'){
    g.status='left';for(const mid of Object.keys(g.messages))await dropBlob(g.id,mid);g.messages={};g.cursor=0;
    for(const [cid,c] of Object.entries(store.pending))if(c.gid===g.id){await dropBlob(g.id,cid);delete store.pending[cid]}changed=true;
   }
  }
  if(changed)await persist();
  if(jobs.length){const n=Math.min(jobs.length,12);for(let j=0;j<n;j++){
   const {g,id}=jobs[(rotation+j)%jobs.length];if(!extRoute(id)){dial(id);continue}
   if(ours(g)){await status(g,id);continue;}
   await sendg(id,{op:'sync',gid:g.id,after:g.cursor||0});
   for(const c of Object.values(store.pending).filter(c=>c.gid===g.id).slice(0,6))await sendg(id,{op:'cmd',gid:g.id,cmd:c});
   for(const [k,t] of wants)if(k.startsWith(g.id+':')&&now-t.at>15000){t.at=now;await sendg(id,{op:'file-want',gid:g.id,id:k.slice(g.id.length+1)})}
  }rotation=(rotation+n)%jobs.length;}
 })}catch(e){console.warn('TOOKYS groups: retry pending')}finally{busy=false}
}
setInterval(tick,8000);
async function command(g,c,file){
 if(!g||blocked(me())||!ours(g)&&(!state.following.includes(g.owner)||blocked(g.owner)))throw Error(X('Permission denied'));
 c={...c,id:crypto.randomUUID(),gid:g.id};
 if(c.action==='post'){
  if(file){if(!types.has(file.type)||file.size>MAX||!file.size)throw Error(X('Invalid attachment or size.'));
   c.attachment={mime:file.type,size:file.size,hash:await digest(await file.arrayBuffer())};
   if(!await validFile(file,c.attachment))throw Error(X('Invalid attachment or size.'));}
  if(!validPost(c,g))throw Error(X('Message too long or empty.'));
 }
 if(ours(g)){
  if(c.action==='post')await commitPost(g,me(),c,file);
  else if(c.action==='like'){const m=g.messages[c.target];if(!m||m.deleted)return;const likes=new Set(m.likes);c.value?likes.add(me()):likes.delete(me());m.likes=[...likes];update(g,m);await persist()}
 }else{
  if(c.action==='post'&&file)await putBlob(g.id,c.id,file);
  store.pending[c.id]=c;await persist();
  dial(g.owner);await sendg(g.owner,{op:'cmd',gid:g.id,cmd:c});
 }
}
const statusLabel=s=>L(({invited:'Invited',joined:'Joined',banned:'Banned',left:'Left',declined:'Declined'})[s]||'Not a member');
const btn=(name,action,id='',extra='')=>'<button type="button" class="btn secondary tk-g-btn" data-g-action="'+action+'" data-g-id="'+esc(id)+'" '+extra+'>'+L(name)+'</button>';
function redraw(force=false){
 if(current!=='groups')return;
 const main=document.querySelector('#content');if(!main)return;
 if(blocked(me())){const banner=main.querySelector('#adminSuspension');main.replaceChildren(...(banner?[banner]:[]));return;}
 document.querySelector('.main')?.classList.add('wide');
 if(lastLang!==uiLanguage){lastLang=uiLanguage;force=true;}
 if(!force&&loaded===me()&&main.querySelector('#tkGroupRoot')&&(!dirty||main.querySelector('#tkGroupFile')?.files.length||main.querySelector('#tkGroupCreate :focus')||main.querySelector('audio:not([paused]),video:not([paused])')&&[...main.querySelectorAll('audio,video')].some(v=>!v.paused)))return;
 document.querySelector('.main')?.classList.add('wide');
 if(!me()){loaded='';store=null;selected='';reply='';main.innerHTML=header(X('Groups'),X('Create a profile first'))+'<div id="tkGroupRoot" class="card panel">'+button(T('Criar perfil'),'identity','user')+'</div>';return}
 if(!store||loaded!==me()){main.innerHTML=header(X('Groups'),X('Loading groups…'))+'<div id="tkGroupRoot"></div>';thread(ready).then(()=>redraw(true)).catch(()=>{});return}
 const list=Object.values(store.groups).sort((a,b)=>b.created-a.created);
 if(!gget(selected))selected=list[0]?.id||'';
 const g=gget(selected), oldDraft=main.querySelector('#tkGroupText')?.value||'',oldScroll=main.querySelector('#tkGroupLog')?.scrollTop;
 const adminOpen=main.querySelector('.tk-g-admin')?.open,createOpen=main.querySelector('#tkGroupCreate')?.open;
 const oldG=main.querySelector('#tkGroupRoot')?.dataset.group;
 const members=g&&ours(g)?Object.keys(state.followIn).filter(follow).map(id=>'<div class="tk-g-member"><span>'+esc(displayName(id))+' <small>'+statusLabel(g.members[id])+'</small></span>'+(!g.members[id]||['left','declined'].includes(g.members[id])?btn('Invite','invite',id):g.members[id]==='banned'?btn('Unban','unban',id):btn('Ban','ban',id))+'</div>').join(''):'';
 let body='<p class="sub">'+L('No groups yet')+'</p>';
 if(g){
  body='<div class="tk-g-head"><div><h2>'+esc(g.name)+'</h2><p class="sub">'+esc(g.description)+'</p><small>'+L('Owner')+': '+esc(displayName(g.owner))+' · '+(ours(g)?Object.values(g.members).filter(x=>x==='joined').length+1:g.count||1)+' · '+(ours(g)||extRoute(g.owner)?'●':L('Waiting for owner online'))+'</small></div>'+(!ours(g)&&g.status==='joined'?btn('Leave group','leave'):'')+'</div>';
  if(!ours(g)&&(g.status!=='joined'||!state.following.includes(g.owner)||blocked(g.owner))){
   body+='<div class="tk-g-invite">'+(g.status==='banned'?L('You are banned from this group.'):L(g.status==='invited'?'Group invitation':'Not a member')+'<div>'+btn('Join group','join')+(g.status==='invited'?btn('Decline','decline'):'')+'</div>')+'</div>';
  }else{
   if(ours(g))body+='<details class="tk-g-admin"><summary>'+L('Group members')+' · '+L('Approved followers')+'</summary><div>'+ (members||L('No followers to invite'))+'</div></details>';
   const messages=Object.values(g.messages).filter(m=>!m.deleted&&!blocked(m.author)).sort((a,b)=>a.ts-b.ts);
   body+='<div id="tkGroupLog" class="tk-g-log">'+(messages.map(m=>{
    const parent=m.parent&&g.messages[m.parent];const own=m.author===me(), likes=m.likes.includes(me());
    return '<article class="tk-g-message '+(own?'mine':'')+'"><div class="tk-g-meta"><b>'+esc(displayName(m.author))+'</b><time>'+esc(new Date(m.ts).toLocaleString(LANG_TAGS[uiLanguage]))+'</time></div>'+(m.parent?'<div class="tk-g-reply">'+L('Replying to')+': '+esc(parent&&!parent.deleted?displayName(parent.author)+' · '+parent.text.slice(0,100):X('Message deleted'))+'</div>':'')+(m.text?'<p>'+esc(m.text)+'</p>':'')+(m.attachment?'<div data-g-media="'+m.id+'" class="tk-g-media">'+btn('Download attachment','fetch',m.id)+'</div>':'')+'<div class="tk-g-actions"><button type="button" data-g-action="like" data-g-id="'+m.id+'" class="'+(likes?'liked':'')+'" aria-label="'+L('Like')+'">♡ '+(ours(g)?m.likes.length:m.likeCount||0)+'</button><button type="button" data-g-action="reply" data-g-id="'+m.id+'">↩ '+L('Comment')+' '+messages.filter(x=>x.parent===m.id).length+'</button>'+(ours(g)?'<button type="button" data-g-action="delete" data-g-id="'+m.id+'">× '+L('Delete')+'</button>':'')+'</div></article>';
   }).join('')||'<p class="sub">'+L('No messages yet')+'</p>')+'</div>';
   body+='<form id="tkGroupComposer">'+(reply?'<div class="tk-g-reply">'+L('Replying to')+' '+esc(g.messages[reply]?.text?.slice(0,100)||'')+' '+btn('Cancel reply','cancel-reply')+'</div>':'')+'<textarea id="tkGroupText" maxlength="2000" placeholder="'+L('Write a message')+'"></textarea><div class="tk-g-compose-row"><label class="tk-g-file"><span>'+L('Attachment: up to 8 MB (photos, GIF, audio, short videos)')+'</span><input id="tkGroupFile" type="file" accept="image/jpeg,image/png,image/gif,image/webp,audio/*,video/mp4,video/webm,video/quicktime"></label><button class="btn primary" type="submit">'+L('Send')+'</button></div></form>';
  }
  if(Object.values(store.pending).some(c=>c.gid===g.id))body+='<p class="tk-g-pending">'+L('Pending synchronization')+'</p>';
 }
 main.innerHTML=header(X('Groups'),X('Create private communities with your followers.'))+'<div id="tkGroupRoot" data-group="'+esc(selected)+'" class="tk-g-layout card"><aside class="tk-g-list"><details id="tkGroupCreate"><summary>＋ '+L('Create group')+'</summary><form id="tkGroupNew"><label>'+L('Group name')+'<input name="name" required maxlength="80"></label><label>'+L('Description')+'<textarea name="description" maxlength="300"></textarea></label><label class="tk-g-check"><input name="open" type="checkbox" checked>'+L('Invite approved followers automatically')+'</label><button class="btn primary" type="submit">'+L('Create group')+'</button></form></details><div class="tk-g-list-items">'+list.map(x=>'<button type="button" class="tk-g-room '+(x.id===selected?'chosen':'')+'" data-g-action="open" data-g-id="'+x.id+'"><span class="tk-g-symbol">#</span><span><b>'+esc(x.name)+'</b><small>'+ (ours(x)?L('Owner'):statusLabel(x.status))+'</small></span></button>').join('')+'</div></aside><section class="tk-g-thread">'+body+'</section></div>';
 dirty=false;
 if(adminOpen&&oldG===selected&&main.querySelector('.tk-g-admin'))main.querySelector('.tk-g-admin').open=true;
 if(createOpen&&main.querySelector('#tkGroupCreate'))main.querySelector('#tkGroupCreate').open=true;
 if(oldG===selected&&main.querySelector('#tkGroupText'))main.querySelector('#tkGroupText').value=oldDraft;
 const log=main.querySelector('#tkGroupLog');if(log)log.scrollTop=oldG===selected&&oldScroll!==undefined?oldScroll:log.scrollHeight;
 if(g)for(const el of main.querySelectorAll('[data-g-media]')){const mid=el.dataset.gMedia,m=g.messages[mid];getBlob(g.id,mid).then(b=>{
  if(!b||!el.isConnected||!m.attachment)return;const k=g.id+':'+mid;if(!urls.has(k))urls.set(k,URL.createObjectURL(b));const src=urls.get(k),type=m.attachment.mime;
  const node=document.createElement(type.startsWith('image/')?'img':type.startsWith('audio/')?'audio':'video');node.src=src;if(node.tagName==='IMG')node.alt='';else{node.controls=true;node.preload='metadata';node.playsInline=true;}el.replaceChildren(node);
 }).catch(()=>{})}
}
const baseMessages=renderMessages;
renderMessages=function(main){const r=baseMessages(main),h=main.querySelector('.sectionhead h1');if(h)h.textContent=X('Messages');return r};
const baseRender=render;
render=function(...args){const r=baseRender.apply(this,args);if(current==='groups')redraw();return r};
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-g-action]');if(!b||current!=='groups')return;
 e.preventDefault();e.stopImmediatePropagation();
 thread(async()=>{
  if(!await ready()||blocked(me()))return;const g=gget(selected),id=b.dataset.gId,a=b.dataset.gAction;
  if(a==='open'){selected=id;reply='';dirty=true;redraw(true);return;}
  if(!g)return;
  if(a==='reply'){reply=id;redraw(true);document.querySelector('#tkGroupText')?.focus();return}
  if(a==='cancel-reply'){reply='';redraw(true);return;}
  if(a==='like'){const m=g.messages[id];if(m&&!m.deleted)await command(g,{action:'like',target:id,value:!m.likes.includes(me())});}
  if(['join','leave','decline'].includes(a)&&!ours(g))await command(g,{action:a});
  if(a==='fetch'&&!ours(g)&&g.status==='joined'&&g.messages[id]?.attachment){wants.set(g.id+':'+id,{at:Date.now()});dial(g.owner);await sendg(g.owner,{op:'file-want',gid:g.id,id});b.textContent=X('Pending synchronization');}
  if(ours(g)){
   if(a==='delete'&&g.messages[id]&&confirm(X('Delete this message?'))){const m=g.messages[id];m.deleted=true;m.text='';m.attachment=null;m.likes=[];await dropBlob(g.id,id);update(g,m);await persist();}
   if(['invite','ban','unban'].includes(a)&&follow(id)){
    if(a==='ban'&&!confirm(X('Ban this member?')))return;
    membership(g,id,a==='ban'?'banned':'invited');await persist();dial(id);await status(g,id);
   }
  }
  dirty=true;redraw();
 }).catch(e=>toast(e.message||X('Storage unavailable'),true));
},true);
document.addEventListener('submit',e=>{
 const f=e.target;if(current!=='groups'||!['tkGroupNew','tkGroupComposer'].includes(f.id))return;
 e.preventDefault();e.stopImmediatePropagation();
 const fd=f.id==='tkGroupNew'?new FormData(f):null,text=document.querySelector('#tkGroupText')?.value||'',file=document.querySelector('#tkGroupFile')?.files[0];const submit=e.submitter;if(submit)submit.disabled=true;
 thread(async()=>{
  if(!await ready()||blocked(me()))throw Error(X('Permission denied'));
  if(fd){const name=String(fd.get('name')||'').trim();if(!name||name.length>80)return;
   const g={id:crypto.randomUUID(),owner:me(),name,description:String(fd.get('description')||'').slice(0,300),open:fd.has('open'),created:Date.now(),messages:{},members:{},memberRev:{},seen:{},rev:0};
   if(g.open)for(const id of Object.keys(state.followIn))if(follow(id))membership(g,id,'invited');
   store.groups[g.id]=g;selected=g.id;reply='';await persist();redraw(true);return;
  }
  const g=gget(selected);if(!g||!ours(g)&&g.status!=='joined')throw Error(X('Permission denied'));
  await command(g,{action:'post',text,parent:reply||null,attachment:null},file);
  if(document.querySelector('#tkGroupText'))document.querySelector('#tkGroupText').value='';
  if(document.querySelector('#tkGroupFile'))document.querySelector('#tkGroupFile').value='';
  reply='';dirty=true;redraw(true);const log=document.querySelector('#tkGroupLog');if(log)log.scrollTop=log.scrollHeight;
 }).then(()=>tick()).catch(e=>toast(e.message||X('Storage unavailable'),true)).finally(()=>{if(submit)submit.disabled=false});
},true);
})();
