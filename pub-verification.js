/* TOOKYS 0.9.5.1 — additive extension. No changes to signed P2P events or app.js. */
(()=>{
'use strict';
Object.assign(I18N,{
 'Vídeos da Comunidade Tookys':['Tookys Community Videos','Videos de la Comunidad Tookys','Видео сообщества Tookys','Tookys 社区视频'],
 'Canal da comunidade':['Community channel','Canal de la comunidad','Канал сообщества','社区频道'],
 'Demonstração — métricas simuladas':['Demo — simulated metrics','Demostración — métricas simuladas','Демонстрация — смоделированные метрики','演示 — 模拟指标'],
 'Curtidas reais':['Real likes','Me gusta reales','Реальные отметки «Нравится»','真实点赞'],
 'Não foi possível registrar a curtida.':['Could not record the like.','No se pudo registrar el Me gusta.','Не удалось записать отметку «Нравится».','无法记录点赞。'],
 'Métricas registradas pela Tookys':['Metrics recorded by Tookys','Métricas registradas por Tookys','Метрики, зарегистрированные Tookys','Tookys 记录的指标'],
 'Siga o canal para descobrir suas publicações e comentários.':['Follow the channel to discover its posts and comments.','Sigue el canal para descubrir sus publicaciones y comentarios.','Подпишитесь на канал, чтобы найти его публикации и комментарии.','关注频道以发现其帖子和评论。'],
 'Vídeo Turbinado pelo usuário':['Video boosted by user','Video promocionado por el usuario','Видео продвигает пользователь','推广视频的用户'],
 '':['','','',''],
 '':['','','',''],
 '':['','','',''],
 'Comentários':['Comments','Comentarios','Комментарии','评论'],
 'Siga o canal para sincronizar os comentários reais deste vídeo.':['Follow the channel to sync real comments on this video.','Sigue el canal para sincronizar los comentarios reales de este vídeo.','Подпишитесь на канал, чтобы синхронизировать реальные комментарии к видео.','关注频道以同步该视频的真实评论。'],
 'Carregar mais vídeos':['Load more videos','Cargar más videos','Загрузить ещё видео','加载更多视频'],
 'Carregar mais comentários':['Load more comments','Cargar más comentarios','Загрузить ещё комментарии','加载更多评论'],
 'Carregando vídeos…':['Loading videos…','Cargando videos…','Загрузка видео…','正在加载视频…'],
 'Catálogo indisponível. Tentar novamente.':['Catalog unavailable. Try again.','Catálogo no disponible. Reintentar.','Каталог недоступен. Повторить.','视频目录不可用，请重试。'],
 'Perfil ainda não localizado':['Profile not found yet','Perfil aún no localizado','Профиль пока не найден','尚未找到个人资料'],
 'Não verificado':['Not verified','No verificado','Не подтверждено','未验证'],
 'Aguardando envio manual':['Awaiting manual delivery','Esperando envío manual','Ожидается ручная отправка','等待人工发送'],
 'Código gerado; aguarde o envio':['Code generated; await delivery','Código generado; espera el envío','Код создан; ожидайте отправки','验证码已生成，等待发送'],
 'Contato verificado':['Contact verified','Contacto verificado','Контакт подтверждён','联系方式已验证'],
 'Código expirado':['Code expired','Código caducado','Код истёк','验证码已过期'],
 'Tentativas esgotadas':['Attempts exhausted','Intentos agotados','Попытки исчерпаны','尝试次数已用完'],
 'Solicitar código':['Request code','Solicitar código','Запросить код','申请验证码'],
 'Verificar código':['Verify code','Verificar código','Проверить код','验证验证码'],
 'Atualizar status':['Refresh status','Actualizar estado','Обновить статус','刷新状态'],
 'O administrador envia o código manualmente. Após a geração, o código vale 30 minutos.':['The administrator sends your code manually. Once generated, it is valid for 30 minutes.','El administrador envía el código manualmente. Una vez generado, vale 30 minutos.','Администратор отправляет код вручную. Код действует 30 минут после создания.','管理员将手动发送验证码。生成后30分钟内有效。'],
 'Informe o código de seis dígitos.':['Enter the six-digit code.','Introduce el código de seis dígitos.','Введите шестизначный код.','请输入六位验证码。'],
 'Autorize o registro para continuar.':['Authorize contact storage to continue.','Autoriza el registro para continuar.','Разрешите хранение контактов для продолжения.','请授权保存联系方式以继续。'],
 'Rede online indisponível.':['Online service unavailable.','Servicio en línea no disponible.','Онлайн-сервис недоступен.','在线服务不可用。'],
 'Código incorreto.':['Incorrect code.','Código incorrecto.','Неверный код.','验证码错误。'],
 'Código expirado. Solicite outro.':['Code expired. Request another.','Código caducado. Solicita otro.','Код истёк. Запросите новый.','验证码已过期，请重新申请。'],
 'Tentativas esgotadas. Solicite outro código.':['Attempts exhausted. Request another code.','Intentos agotados. Solicita otro código.','Попытки исчерпаны. Запросите новый код.','尝试次数已用完，请重新申请。'],
 'Existe um código válido. Aguarde sua expiração antes de solicitar outro.':['A valid code exists. Wait until it expires before requesting another.','Ya existe un código válido. Espera a que caduque.','Действующий код уже есть. Дождитесь его истечения.','已有有效验证码，请等待过期后再申请。'],
 'Aguarde dois minutos antes de solicitar outro código.':['Wait two minutes before requesting another code.','Espera dos minutos antes de solicitar otro código.','Подождите две минуты перед новым запросом.','请等待两分钟后重新申请。'],
 'Solicite um código e aguarde o envio pelo administrador.':['Request a code and await delivery by the administrator.','Solicita un código y espera el envío del administrador.','Запросите код и дождитесь отправки администратором.','请申请验证码并等待管理员发送。'],
 'Salve os dados de contato autorizados antes de continuar.':['Save authorized contact details before continuing.','Guarda los datos de contacto autorizados antes de continuar.','Сохраните разрешённые контактные данные.','请先保存已授权的联系方式。'],
 'Solicitação registrada.':['Request registered.','Solicitud registrada.','Запрос зарегистрирован.','申请已登记。']
});
const labels={unverified:'Não verificado',requested:'Aguardando envio manual',issued:'Código gerado; aguarde o envio',verified:'Contato verificado',expired:'Código expirado',locked:'Tentativas esgotadas'};
const locale=()=>({pt:'pt-BR',en:'en-US',es:'es-ES',ru:'ru-RU',zh:'zh-CN'}[uiLanguage]||'en-US');
const number=n=>Number(n).toLocaleString(locale());
const viewNumber=n=>{const v=Number(n);const compact=(divisor,suffix)=>((Math.floor(v/divisor*10)/10).toLocaleString(locale(),{maximumFractionDigits:1}))+' '+suffix;return v>=1000000?compact(1000000,'MI'):v>=1000?compact(1000,'mil'):number(v);};
let items=[],bank=[],page=0,more=true,loading=false,failed=false,loaded=false,revision=0,observer=null,panel=null,panelKey='';
const pubVisible=p=>p.profileLookup!=='blocked'&&!window.TOOKYSModeration?.isBlocked(p.profileId,p.handle);
let profileLookupTask=null,engagementTask=null;
const pendingLikes=new Set();
const lastPubKey='tookys-pub-last-v1';
let activePub=null;
function act(name,id,label,cls='secondary'){
 return '<button type="button" class="'+cls+'" data-pub-action="'+name+'"'+(id?' data-pub-id="'+esc(id)+'"':'')+'>'+esc(label)+'</button>';
}
function centralCommunity(p){return p.remote||p.simulated===true;}
function engagementValues(p){
 const original=p.metrics||{},record=p.engagement;
 let m={...original},demo=false;
 if(p.remote){
  if(record){
   m.likes=(countOk(original.likes)?original.likes:0)+record.likes;
   m.views=(countOk(original.views)?original.views:0)+record.views;
   if(!countOk(m.comments))m.comments=null;
  }
  if(record?.demo){m={...record.demo};demo=true;}
 }else if(p.simulated===true){demo=true;}
 else if(p.postId&&postForId(p.postId)){const real=socialCounts(p.postId);m.likes=real.likes;m.comments=real.comments.length;}
 const central=centralCommunity(p),signed=!central&&p.postId&&postForId(p.postId);
 const liked=central?record?.liked===true:signed?isLiked(p.postId):false;
 const realLikes=central&&record?record.likes:null;
 return {m,demo,liked,central,signed,realLikes};
}
function pubMetrics(p){
 const {m,demo,liked,central,signed,realLikes}=engagementValues(p);
 const display=(n,ico)=>countOk(n)?(ico==='eye'?viewNumber(n):number(n)):'—';
 const stat=(ico,n,label)=>'<span class="pub-stat"'+(ico==='eye'?' data-reel-hosted-views':'')+' title="'+esc(T(label))+'" aria-label="'+esc(display(n,ico)+' '+T(label))+'">'+icon(ico)+' <b>'+display(n,ico)+'</b></span>';
 const heart=central||signed?'<button type="button" class="pub-stat pub-comments-button pub-like-button" data-pub-action="like" data-pub-id="'+esc(p.id)+'" aria-pressed="'+liked+'" aria-label="'+esc(T(liked?'Descurtir':'Curtir'))+'" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;text-decoration:none;'+(liked?'color:#ff405d;':'')+'"><svg viewBox="0 0 24 24" width="20" height="20" fill="'+(liked?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;flex:none;vertical-align:middle"><path d="M20.5 8.8c0 4.2-8.5 10-8.5 10s-8.5-5.8-8.5-10A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 2.8z"/></svg><b>'+display(m.likes,'heart')+'</b></button>':stat('heart',m.likes,'Curtir');
 const comments='<button type="button" class="pub-comments-button pub-stat" data-pub-action="comments" data-pub-id="'+esc(p.id)+'" aria-label="'+esc(display(m.comments,'comment')+' '+T('Comentários'))+'" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;text-decoration:none"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;flex:none;vertical-align:middle"><path d="M20 11.5a8 8 0 0 1-8 8H4l1.5-4A8 8 0 1 1 20 11.5Z"/></svg><b>'+display(m.comments,'comment')+'</b></button>';
 const mark=demo?'<small class="pub-demo-label" style="flex-basis:100%;margin-left:0;white-space:normal;color:var(--muted,#a3abba)">'+esc(T('Demonstração — métricas simuladas'))+(countOk(realLikes)?' · '+esc(T('Curtidas reais'))+': '+number(realLikes):'')+'</small>':'';
 return '<div class="pub-metrics" data-community-id="'+esc(p.id)+'" title="'+esc(T(demo?'Demonstração — métricas simuladas':'Métricas registradas pela Tookys'))+'">'+heart+comments+stat('eye',m.views,'Visualizações')+mark+'</div>';
}
function itemCard(p){
 const link=act('profile',p.id,'@'+p.handle,'pub-profile');
 return '<article class="card video-card pub-card"><button class="video-preview" data-pub-action="play" data-pub-id="'+esc(p.id)+'" aria-label="'+esc(T('Assistir')+' '+p.title)+'"><video preload="none" muted playsinline data-pub-preview="'+esc(p.url)+'#t=0.1"></video><span class="play-bubble">'+icon('play')+'</span></button><div class="pub-card-body"><h3>'+esc(p.title)+'</h3><p class="pub-byline">'+esc(T(p.remote?'Canal da comunidade':'Vídeo Turbinado pelo usuário'))+' '+link+(!p.profileId&&p.profileLookup==='missing'?' <small>('+esc(T('Perfil ainda não localizado'))+')</small>':'')+'</p>'+pubMetrics(p)+'</div></article>';
}
function observePanel(){
 observer?.disconnect();
 if(!panel||!window.IntersectionObserver)return;
 observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const target=entry.target;
   if(target.tagName==='VIDEO'){target.src=target.dataset.pubPreview;target.preload='metadata';observer.unobserve(target);}
   else if(target.dataset.pubAction==='more'&&!loading&&!failed&&more){observer.unobserve(target);loadNext();}
  }
 },{rootMargin:'160px'});
 panel.querySelectorAll('video[data-pub-preview]:not([src]),button[data-pub-action="more"]').forEach(x=>observer.observe(x));
}
function mount(){
 if(current!=='home')return;
 const main=$('#content');if(!main)return;
 const key=[uiLanguage,revision,loading,failed,loaded,more].join('|');
 if(!panel||panelKey!==key){
  panel=document.createElement('section');panel.className='pub-section';panel.id='pubCatalog';panelKey=key;
  panel.innerHTML='<h2>'+esc(T('Vídeos da Comunidade Tookys'))+'</h2><div class="grid">'+items.filter(pubVisible).map(itemCard).join('')+'</div><div class="pub-load">'+(loading?'<span role="status">'+esc(T('Carregando vídeos…'))+'</span>':failed?act('more','',T('Catálogo indisponível. Tentar novamente.')):more?act('more','',T('Carregar mais vídeos')):'')+'</div>';
 }
 if(loaded&&!items.some(pubVisible)&&!loading&&!failed){panel.remove();return;}
 if(!panel.isConnected){const h=main.querySelector('.sectionhead');if(h)h.after(panel);else main.prepend(panel);}
 observePanel();
}
// Four fixed public repositories. No account tokens, contact details, or cookies
// are sent to an additional origin. It must serve the small read-only catalog.
const COMMUNITY_ORIGINS=Object.freeze([
 'https://tookys.com',
 'https://celiartificialintelligence.com',
 'https://clickmodels.online',
 'https://criptomoedabolsonaro.com'
]);
const COMMUNITY_ID=/^[a-f0-9]{64}$/;
const countOk=n=>Number.isSafeInteger(n)&&n>=0;
function recordedMetrics(m){
 if(!m||typeof m!=='object')return null;
 const counters={};
 for(const key of ['likes','comments','views'])counters[key]=countOk(m[key])?m[key]:null;
 return counters;
}
// Optional public ranking metadata. A legacy directory without it still participates.
function communityPublishedAt(value){
 return Number.isSafeInteger(value)&&value>0?Math.min(value,Math.floor(Date.now()/1000)):0;
}
function communityWeight(p,now){
 const ts=communityPublishedAt(p.publishedAt);
 const age=ts?Math.max(0,now-ts):Infinity;
 const recent=age<86400?8:age<3*86400?5:age<7*86400?3:age<30*86400?1.5:1;
 // Local records with a first-video postId are also recognized on legacy endpoints.
 const first=p.firstVideo===true||(!p.remote&&p.simulated===false&&COMMUNITY_ID.test(p.postId));
 return recent*(first?(age<7*86400?3:1.5):1);
}
function communityWeightedOrder(values,now){
 return values.map(p=>({p,key:-Math.log(Math.max(Number.MIN_VALUE,1-Math.random()))/communityWeight(p,now)}))
  .sort((a,b)=>a.key-b.key).map(entry=>entry.p);
}
function localCatalogItems(j){
 return j.items.filter(p=>p&&(p.simulated===true||p.simulated===false&&COMMUNITY_ID.test(p.postId))&&COMMUNITY_ID.test(p.id)&&typeof p.url==='string'&&/^pub-media\.php\?file=[A-Za-z0-9%_.!~*()'-]+\.mp4$/i.test(p.url)&&/^[a-z0-9_.]{3,24}$/.test(p.handle)&&typeof p.title==='string'&&typeof p.description==='string'&&p.metrics).slice(0,30);
}
async function remoteCatalogItem(origin,p){
 if(!COMMUNITY_ORIGINS.includes(origin)||!p||typeof p!=='object')return null;
 let name,fullTookys=false;
 if(typeof p.name==='string'){name=p.name;}
 else if(typeof p.url==='string'&&/^pub-media\.php\?file=[A-Za-z0-9%_.!~*()'-]+\.mp4$/i.test(p.url)){
  try{name=decodeURIComponent(p.url.slice('pub-media.php?file='.length));fullTookys=true;}catch{return null;}
 }else return null;
 // Reconstruct URLs only from a fixed host and a single MP4 filename.
 // Never trust remote absolute URLs, claimed identities or HTML. Accept only validated recorded counters.
 if(name.length>255||/[\\/\x00-\x1f\x7f]/.test(name)||new TextEncoder().encode(name).length>255)return null;
 const m=/^([a-z0-9_.]{3,24})-(.+)\.mp4$/iu.exec(name);
 if(!m)return null;
 const title=m[2].replace(/_/g,' ').replace(/\s+/g,' ').trim();
 if(!title)return null;
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(name));
 const id=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
 return {id,handle:m[1].toLowerCase(),title,description:title,
  url:origin+(fullTookys?'/pub-media.php?file=':'/pub/')+encodeURIComponent(name),
  profileId:null,postId:null,name,origin,
  metrics:(p.metricsKind==='recorded'||p.simulated===false)?recordedMetrics(p.metrics):null,
  remote:true,simulated:false,publishedAt:communityPublishedAt(p.publishedAt),firstVideo:fullTookys&&p.firstVideo===true};
}
async function readCommunityCatalog(origin,exclude){
 const remote=origin!==null,controller=new AbortController(),timer=setTimeout(()=>controller.abort(),remote?3500:5000);
 try{
  const u=(remote?origin+'/tookys-catalog.php':'pub-feed.php')+'?exclude='+encodeURIComponent(exclude);
  const options={cache:'no-store',credentials:remote?'omit':'same-origin',signal:controller.signal};
  if(remote){options.redirect='error';options.referrerPolicy='no-referrer';}
  const res=await fetch(u,options);
  if(!res.ok)throw Error('catalog');
  // Satellite responses contain at most 30 public filename records.
  const j=await res.json();if(!j.ok||!Array.isArray(j.items)||j.page!==1)throw Error('catalog');
  if(!remote)return {items:localCatalogItems(j),bank:Array.isArray(j.emojiBank)?j.emojiBank.filter(v=>typeof v==='string'):[]};
  const parsed=await Promise.all(j.items.slice(0,30).map(p=>remoteCatalogItem(origin,p).catch(()=>null)));
  return {items:parsed.filter(Boolean),bank:[]};
 }finally{clearTimeout(timer);}
}
function selectCommunityBatch(sources,previous,limit=30){
 // First retain local signed recommendations when identical filenames appear
 // in multiple repositories. Previously shown files remain fallback only.
 const seen=new Set(),old=new Set(previous),fresh=[],prior=[];
 for(const source of sources){
  if(!source)continue;
  for(const p of source.items){
   if(!pubVisible(p)||seen.has(p.id))continue;
   seen.add(p.id);
   (old.has(p.id)?prior:fresh).push(p);
  }
 }
 const now=Math.floor(Date.now()/1000);
 // Weighted random selection across every origin, then a weighted random
 // display order. Recent first uploads have a boost, never a fixed slot.
 const result=communityWeightedOrder(fresh,now).slice(0,limit);
 if(result.length<limit)result.push(...communityWeightedOrder(prior,now).slice(0,limit-result.length));
 return communityWeightedOrder(result,now);
}
// Resolve only the displayed batch, using exact handles and signed public
// cards. A missing satellite profile is looked up at the canonical directory.
// A timeout or a failed directory is not evidence that a user does not exist.
const CANONICAL_PROFILE_DIRECTORY='https://tookys.com/community-profiles.php';
const PROFILE_HANDLE=/^[a-z0-9_.]{3,24}$/;
function originProfileDirectory(p){
 return p.remote&&COMMUNITY_ORIGINS.includes(p.origin)
  ?p.origin+'/community-profiles.php'
  :new URL('community-profiles.php',location.href||location.origin+'/').href;
}
async function lookupCommunityHandles(endpoint,handles){
 const keys=[...new Set(handles)].filter(h=>PROFILE_HANDLE.test(h)).slice(0,30);
 const matches=new Map(keys.map(h=>[h,{status:'unavailable'}]));
 if(!keys.length)return matches;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3000);
 try{
  const u=endpoint+'?handles='+encodeURIComponent(keys.join(','));
  const response=await fetch(u,{cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
  if(!response.ok)return matches;
  const j=await response.json();
  if(!j.ok||!Array.isArray(j.profiles))return matches;
  if(j.directory===false){for(const h of keys)matches.set(h,{status:'missing'});return matches;}
  if(j.directory!==true)return matches;
  const seen=new Set();
  for(const row of j.profiles){
   const h=row?.handle;
   if(!matches.has(h)||seen.has(h))continue;
   seen.add(h);
   if(['missing','ambiguous','blocked','unavailable'].includes(row.status)){matches.set(h,{status:row.status});continue;}
   const card=row.card;
   if(row.status!=='found'||card?.type!=='profile'||!COMMUNITY_ID.test(card.author)||typeof card.payload?.handle!=='string'||card.payload.handle.toLowerCase()!==h)continue;
   if(window.TOOKYSModeration?.isBlocked(card.author,h)||state.blocks?.includes(card.author)){matches.set(h,{status:'blocked'});continue;}
   // cacheCard checks the cryptographic profile signature. A newer cached
   // record must also still use the exact requested handle.
   try{
    if(await cacheCard(card)&&profile(card.author)?.handle?.toLowerCase()===h)matches.set(h,{status:'found',id:card.author});
   }catch{}
  }
 }catch{}finally{clearTimeout(timer);}
 return matches;
}
function applyCommunityProfile(p,result){
 if(result?.status==='found'){
  if(p.profileId&&p.profileId!==result.id){p.profileLookup='ambiguous';return;}
  p.profileId=result.id;p.profileLookup='found';return;
 }
 p.profileLookup=result?.status||'unavailable';
}
async function resolveCatalogProfiles(batch){
 const groups=new Map(),fallback=[];
 for(const p of batch){
  p.profileLookup='pending';
  if(p.profileId&&profile(p.profileId)?.handle?.toLowerCase()===p.handle){p.profileLookup='found';continue;}
  const endpoint=originProfileDirectory(p);
  if(!groups.has(endpoint))groups.set(endpoint,[]);
  groups.get(endpoint).push(p);
 }
 await Promise.all([...groups].map(async([endpoint,group])=>{
  const matches=await lookupCommunityHandles(endpoint,group.map(p=>p.handle));
  for(const p of group){
   const result=matches.get(p.handle)||{status:'unavailable'};
   if(endpoint!==CANONICAL_PROFILE_DIRECTORY&&['missing','unavailable'].includes(result.status)){
    fallback.push({p,sourceStatus:result.status});
   }else applyCommunityProfile(p,result);
  }
 }));
 if(fallback.length){
  const matches=await lookupCommunityHandles(CANONICAL_PROFILE_DIRECTORY,fallback.map(x=>x.p.handle));
  for(const {p,sourceStatus} of fallback){
   let result=matches.get(p.handle)||{status:'unavailable'};
   if(result.status==='missing'&&sourceStatus==='unavailable')result={status:'unavailable'};
   applyCommunityProfile(p,result);
  }
 }
 if(items===batch){revision++;mount();document.dispatchEvent(new Event('tookys-pub-catalog'));}
}
async function openCatalogProfile(id){
 const p=items.find(x=>x.id===id&&pubVisible(x));if(!p)return;
 if(p.profileLookup==='pending'&&profileLookupTask)await profileLookupTask;
 if(!pubVisible(p))return;
 if(p.profileId&&!ONLINE.available&&onlineEnabled()&&!profile(p.profileId))await onlineBoot();
 await lookupInput(p.profileId||p.handle);
}
const isCanonicalCommunity=()=>location.origin==='https://tookys.com'||location.origin==='https://www.tookys.com';
function communityPreview(){return new URLSearchParams(location.search||'').get('demo')==='1';}
function cleanEngagement(row){
 if(!row||!COMMUNITY_ID.test(row.id)||!countOk(row.likes)||!countOk(row.views)||typeof row.liked!=='boolean')return null;
 const value={likes:row.likes,views:row.views,liked:row.liked};
 const d=row.demo;
 if(d&&countOk(d.likes)&&d.likes>=10000&&d.likes<=500000&&countOk(d.comments)&&d.comments>=3000&&d.comments<=12000&&countOk(d.views)&&d.views>=10000000&&d.views<=65000000)value.demo={likes:d.likes,comments:d.comments,views:d.views};
 return value;
}
async function communityAction(action,data={},token=null){
 if(!isCanonicalCommunity())return null;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),5000);
 try{
  const headers={'Content-Type':'application/json','X-SYNK-Protocol':'4'};
  if(token&&COMMUNITY_ID.test(token))headers['X-SYNK-Token']=token;
  const response=await fetch('community-engagement.php',{method:'POST',headers,body:JSON.stringify({action,preview:communityPreview(),...data}),credentials:'same-origin',cache:'no-store',signal:controller.signal});
  const j=await response.json();if(!response.ok||!j.ok){const err=Error(j.error||T('Rede online indisponível.'));err.status=response.status;throw err;}
  return j;
 }finally{clearTimeout(timer);}
}
function communityVideo(p){return {id:p.id,remote:p.remote===true};}
function updateEngagementRows(batch,rows){
 if(!Array.isArray(rows))return;
 const map=new Map(rows.map(r=>[r.id,cleanEngagement(r)]));
 for(const p of batch){const v=map.get(p.id);if(v)p.engagement=v;}
}
async function refreshCommunityEngagement(batch){
 const videos=batch.filter(centralCommunity).map(communityVideo);
 if(!videos.length||!isCanonicalCommunity())return;
 try{
  const info=await communityAction('list',{videos},ONLINE.token);
  if(!info)return;
  updateEngagementRows(batch,info.items);
  if(items===batch){revision++;mount();refreshReelCommunityMetrics();}
 }catch{}
}
function refreshReelCommunityMetrics(){
 if(current!=='reels')return;
 for(const el of document.querySelectorAll?.('#reelStage [data-community-id]')||[]){
  const p=items.find(x=>x.id===el.dataset.communityId&&pubVisible(x));if(p)el.outerHTML=pubMetrics(p);
 }
}
async function toggleCommunityLike(p){
 if(!pubVisible(p)||pendingLikes.has(p.id))return;
 if(!me()){toast(T('Crie seu perfil para curtir.'),true);showIdentity();return;}
 if(!centralCommunity(p)){
  if(p.postId&&postForId(p.postId)){await createSocial('like',p.postId,!isLiked(p.postId));patchHostedMetrics(p);}return;
 }
 if(!isCanonicalCommunity()){toast(T('Rede online indisponível.'),true);return;}
 pendingLikes.add(p.id);
 try{
  if(engagementTask)await engagementTask;
  if(!ONLINE.available&&onlineEnabled())await onlineBoot();
  if(!await onlineRegister()||!ONLINE.token)throw Error(T('Rede online indisponível.'));
  // Refresh the actual authenticated state before setting it. POST is
  // idempotent, so retries cannot add duplicate likes.
  const list=await communityAction('list',{videos:[communityVideo(p)]},ONLINE.token);
  updateEngagementRows([p],list?.items);
  if(!p.engagement)throw Error(T('Não foi possível registrar a curtida.'));
  const out=await communityAction('like',{...communityVideo(p),liked:!p.engagement.liked},ONLINE.token);
  const value=cleanEngagement(out?.item);if(!value||out.item.id!==p.id)throw Error(T('Não foi possível registrar a curtida.'));
  p.engagement=value;patchHostedMetrics(p);refreshReelCommunityMetrics();
 }catch(error){toast(error.message||T('Não foi possível registrar a curtida.'),true);}
 finally{pendingLikes.delete(p.id);}
}
async function loadNext(){
 if(loading||!more)return;
 loading=true;failed=false;mount();
 let lookupBatch=null;
 try{
  let previous=[];try{previous=JSON.parse(sessionStorage.getItem(lastPubKey)||'[]');if(!Array.isArray(previous))previous=[];}catch{}
  previous=previous.filter(id=>typeof id==='string'&&COMMUNITY_ID.test(id)).slice(0,30);
  const exclude=previous.join(',');
  const origins=[null,...COMMUNITY_ORIGINS.filter(origin=>origin!==location.origin)];
  const sources=await Promise.all(origins.map(origin=>readCommunityCatalog(origin,exclude).catch(()=>null)));
  if(!sources.some(Boolean))throw Error('catalog');
  items=selectCommunityBatch(sources,previous);lookupBatch=items;
  for(const p of items)p.profileLookup='pending';
  try{sessionStorage.setItem(lastPubKey,JSON.stringify(items.map(p=>p.id)))}catch{}
  if(sources[0])bank=sources[0].bank;
  page=1;more=false;loaded=true;revision++;
 }catch(e){failed=true;}finally{
  loading=false;mount();document.dispatchEvent(new Event('tookys-pub-catalog'));
  if(lookupBatch){const task=resolveCatalogProfiles(lookupBatch).catch(()=>{});profileLookupTask=task;task.finally(()=>{if(profileLookupTask===task)profileLookupTask=null;});const metrics=refreshCommunityEngagement(lookupBatch);engagementTask=metrics;metrics.finally(()=>{if(engagementTask===metrics)engagementTask=null;});}
 }
}
const priorRender=render;
render=function(...args){
 // Preserve preview nodes when ordinary P2P events redraw the page.
 if(panel?.isConnected)panel.remove();
 const result=priorRender.apply(this,args);
 if(current==='home'){mount();if(!loaded&&!loading&&!failed)loadNext();}
 else observer?.disconnect();
 return result;
};
function patchHostedMetrics(p){
 revision++;
 if(activePub===p){const footer=$('#playerBody .watch-footer .pub-metrics');if(footer)footer.outerHTML=pubMetrics(p);}
 mount();
}
async function recordHostedView(p){
 if(!pubVisible(p)||p.simulated!==false)return null;
 let response;
 if(p.remote&&isCanonicalCommunity()){
  if(engagementTask)await engagementTask;
  const result=await communityAction('view',communityVideo(p));
  if(!result||!countOk(result.views))return null;
  p.engagement={...(p.engagement||{likes:0,liked:false}),views:result.views};
  patchHostedMetrics(p);refreshReelCommunityMetrics();
  return (countOk(p.metrics?.views)?p.metrics.views:0)+result.views;
 }
 if(p.remote){
  if(!COMMUNITY_ORIGINS.includes(p.origin)||typeof p.name!=='string')return null;
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),5000);
  try{
   response=await fetch(p.origin+'/tookys-catalog.php',{method:'POST',body:new URLSearchParams({action:'view',name:p.name}),cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
   if(!response.ok)return null;
   const j=await response.json(),m=recordedMetrics(j.metrics);
   if(!j.ok||!m||!countOk(m.views))return null;
   p.metrics=m;patchHostedMetrics(p);return m.views;
  }finally{clearTimeout(timer);}
 }
 if(!p.postId)return null;
 response=await fetch('first-video.php',{method:'POST',headers:{'Content-Type':'application/json','X-SYNK-Protocol':'4'},body:JSON.stringify({action:'view',post:p.postId}),cache:'no-store',credentials:'same-origin'});
 const j=await response.json();
 if(response.ok&&j.ok&&countOk(j.views)){p.metrics.views=j.views;patchHostedMetrics(p);return j.views;}
 return null;
}
function pubPlay(p){
 if(!pubVisible(p))return;activePub=p;
 const dlg=$('#player');if(dlg.open){closeVideo();return;}
 $('#playerBody').innerHTML='<div class="watch-media"><video src="'+esc(p.url)+'" controls playsinline preload="metadata"></video></div><div class="watch-footer"><strong>'+esc(p.title)+'</strong>'+pubMetrics(p)+'</div>';
 dlg.showModal();const v=$('#playerBody video');
 if(p.simulated===false&&(p.postId||p.remote)){
  let counted=false;
  const countView=()=>{if(counted||!Number.isFinite(v.currentTime)||v.currentTime<Math.min(2,v.duration||2))return;counted=true;
   recordHostedView(p).catch(()=>{});
  };v.addEventListener('timeupdate',countView);v.addEventListener('ended',countView,{once:true});
 }
 v.addEventListener('ended',()=>{closeVideo();go('home')},{once:true});v.play().catch(()=>{});
}
function demoComment(p,n){
 if(!bank.length)return '';
 // Seeded mix: stable across refresh, different per video and position.
 let x=(parseInt(p.id.slice(0,8),16)^Math.imul(n+1,0x9e3779b1))>>>0;
 x^=x>>>16;x=Math.imul(x,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);x^=x>>>16;
 return bank[(x>>>0)%bank.length];
}
let openComments=null,commentOffset=0;
function appendComments(){
 const box=$('#pubCommentRows'),p=openComments;if(!box||!p)return;
 const end=Math.min(commentOffset+35,p.metrics.comments);
 const fragment=document.createDocumentFragment();
 for(let i=commentOffset;i<end;i++){const row=document.createElement('p');row.className='pub-comment';row.textContent=demoComment(p,i);fragment.append(row);}
 box.append(fragment);commentOffset=end;const btn=$('#pubCommentMore');if(btn)btn.hidden=!bank.length||end>=p.metrics.comments;
}
function pubComments(p){
 if(!pubVisible(p))return;
 if(p.remote){openModal('<h2>'+esc(T('Comentários'))+(countOk(p.metrics?.comments)?' · '+number(p.metrics.comments):'')+'</h2><p class="sub">'+esc(T('Siga o canal para descobrir suas publicações e comentários.'))+'</p>');return;}
 if(p.simulated===false){
  if(p.postId&&postForId(p.postId)){showComments(p.postId);return;}
  openModal('<h2>'+esc(T('Comentários'))+' · 0</h2><p class="sub">'+esc(T('Siga o canal para sincronizar os comentários reais deste vídeo.'))+'</p>');return;
 }
 openComments=p;commentOffset=0;openModal('<h2>'+esc(T('Comentários'))+' · '+number(p.metrics.comments)+'</h2><p class="small muted">'+esc(T('Demonstração — métricas simuladas'))+'</p><div id="pubCommentRows" class="pub-comment-rows"></div><button class="secondary" id="pubCommentMore" data-pub-action="comment-more">'+esc(T('Carregar mais comentários'))+'</button>');if(bank.length)appendComments();else $('#pubCommentMore').hidden=true;
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-pub-action]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 const a=b.dataset.pubAction,p=items.find(x=>x.id===b.dataset.pubId&&pubVisible(x));
 if(a==='more')loadNext();
 else if(a==='comment-more')appendComments();
 else if(p&&a==='play')pubPlay(p);
 else if(p&&a==='comments')pubComments(p);
 else if(p&&a==='like')toggleCommunityLike(p).catch(err=>toast(err.message,true));
 else if(p&&a==='profile')openCatalogProfile(p.id).catch(err=>toast(err.message,true));
},true);
// Read-only adapter: the Reels screen uses the same random public catalog as the home feed.
window.TOOKYSPubCatalog=Object.freeze({
 list:()=>items.filter(pubVisible).slice(),
 status:()=>({loaded,loading,failed}),
 ensure:()=>{if(!loaded&&!loading&&!failed)return loadNext();},
 retry:()=>{if(!loading){more=true;failed=false;return loadNext();}},
 metricsHTML:id=>{const p=items.find(x=>x.id===id&&pubVisible(x));return p?pubMetrics(p):'';},
 openProfile:id=>openCatalogProfile(id),
 comments:id=>{const p=items.find(x=>x.id===id&&pubVisible(x));if(p)pubComments(p);},
 recordView:async id=>{
  const p=items.find(x=>x.id===id&&pubVisible(x));
  return p?recordHostedView(p):null;
 }
});
document.addEventListener('tookys-first-video-ready',()=>{loaded=false;more=true;failed=false;loadNext();});
document.addEventListener('tookys-moderation-change',()=>{
 if(activePub&&!pubVisible(activePub)&&$('#player')?.open){closeVideo();activePub=null;}
 if(openComments&&!pubVisible(openComments)&&$('#pubCommentRows')){closeModal();openComments=null;}
 revision++;mount();
});
document.addEventListener('DOMContentLoaded',()=>$('#player')?.addEventListener('close',()=>{activePub=null;}));
// Manual OTP: synchronize authorized contact details before every operation.
async function verifySession(){
 if(!ONLINE.available)await onlineBoot();
 if(!await onlineRegister())throw Error(T('Rede online indisponível.'));
 if(!await onlineRetainRecord())throw Error(T('Rede online indisponível.'));
}
function otpField(c,value){
 const title=c==='email'?T('E-mail'):'WhatsApp';
 return '<section class="verify-channel"><div class="verify-head"><span class="verify-icon">'+icon(c==='email'?'mail':'phone')+'</span><div><h3>'+esc(title)+'</h3><p>'+esc(value)+'</p></div><span class="verify-status" id="otp-status-'+c+'">'+esc(T('Não verificado'))+'</span></div><div class="verify-form"><label for="otp-code-'+c+'">'+esc(T('Informe o código de seis dígitos.'))+'</label><input id="otp-code-'+c+'" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="000000"><div class="pub-otp-actions"><button type="button" class="secondary" data-otp-op="request" data-otp-channel="'+c+'">'+esc(T('Solicitar código'))+'</button><button type="button" class="primary" data-otp-op="confirm" data-otp-channel="'+c+'">'+esc(T('Verificar código'))+'</button></div></div></section>';
}
function applyStatus(root,verification){
 if(!root.isConnected)return;
 for(const c of ['email','phone']){
  const key=verification?.[c]?.state||'unverified';
  root.querySelector('#otp-status-'+c).textContent=T(labels[key]||labels.unverified);
  root.querySelector('#otp-status-'+c).dataset.verified=String(key==='verified');
  root.querySelector('[data-otp-op="request"][data-otp-channel="'+c+'"]').disabled=['verified','requested','issued'].includes(key);
  root.querySelector('[data-otp-op="confirm"][data-otp-channel="'+c+'"]').disabled=!['issued','requested','unverified'].includes(key);
  root.querySelector('#otp-code-'+c).disabled=key==='verified';
  if(key==='verified')root.querySelector('#otp-code-'+c).value='';
 }
}
showVerification=function(){
 if(!me()||!validContact(state.contact)){toast(T('Complete seu cadastro e salve antes de continuar.'),true);showIdentity();return;}
 const id=me(),contact={...state.contact};
 openModal('<div id="otpRoot"><h2>'+esc(T('Verificar dados'))+'</h2><div class="notice warning verify-warning"><strong>'+esc(T(RETENTION_NOTICE))+'</strong></div><p class="small muted">'+esc(T('O administrador envia o código manualmente. Após a geração, o código vale 30 minutos.'))+'</p><label class="contact-optin"><input id="otpConsent" type="checkbox" '+(state.retainConsent?'checked':'')+'><span>'+esc(T(retentionConsentText))+'</span></label><div class="verify-box">'+otpField('email',contact.email)+otpField('phone',contact.phone)+'</div><div class="modal-actions"><button class="secondary" type="button" data-otp-op="status">'+esc(T('Atualizar status'))+'</button></div><p class="small muted" role="status" id="otpFeedback"></p></div>');
 const root=$('#otpRoot'),fb=root.querySelector('#otpFeedback');let busy=false,last=null;
 async function op(kind,channel){
  if(busy||!root.isConnected)return;
  if(me()!==id||state.contact?.email!==contact.email||state.contact?.phone!==contact.phone){fb.textContent=T('Complete seu cadastro e salve antes de continuar.');return;}
  if(!root.querySelector('#otpConsent').checked){fb.textContent=T('Autorize o registro para continuar.');return;}
  const code=channel?root.querySelector('#otp-code-'+channel).value.trim():'';
  if(kind==='confirm'&&!/^\d{6}$/.test(code)){fb.textContent=T('Informe o código de seis dígitos.');return;}
  busy=true;root.querySelectorAll('button').forEach(b=>b.disabled=true);fb.textContent='…';
  try{
   state.retainConsent=true;await save();await verifySession();
   const data=kind==='status'?{}:{channel,...(kind==='confirm'?{code}:{})};
   const j=await onlineApi('verification-'+kind,data,true);last=j.verification;
   fb.textContent=kind==='request'?T('Solicitação registrada.'):kind==='confirm'?T('Contato verificado'):'';
  }catch(err){
   fb.textContent=T(err.message);try{const j=await onlineApi('verification-status',{},true);last=j.verification;}catch{}
  }finally{
   busy=false;
   if(root.isConnected){root.querySelectorAll('button').forEach(b=>b.disabled=false);if(last)applyStatus(root,last);}
  }
 }
 root.addEventListener('click',e=>{const b=e.target.closest('[data-otp-op]');if(b){e.preventDefault();op(b.dataset.otpOp,b.dataset.otpChannel);}});
 if(state.retainConsent)op('status');
};
// Works as well if appended after a previously initialized app.
if(document.readyState!=='loading'&&document.readyState!=='interactive'&&current==='home')render();
})();
