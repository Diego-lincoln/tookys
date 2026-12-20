/* TOOKYS 0.9.5.1 — additive extension. No changes to signed P2P events or app.js. */
(()=>{
'use strict';
Object.assign(I18N,{
 'Vídeos turbinados':['Boosted videos','Videos promocionados','Продвигаемые видео','推广视频'],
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
const pubVisible=p=>!window.TOOKYSModeration?.isBlocked(p.profileId,p.handle);
const lastPubKey='tookys-pub-last-v1';
let activePub=null;
function act(name,id,label,cls='secondary'){
 return '<button type="button" class="'+cls+'" data-pub-action="'+name+'"'+(id?' data-pub-id="'+esc(id)+'"':'')+'>'+esc(label)+'</button>';
}
function pubMetrics(p){
 const m={...p.metrics};
 if(p.simulated===false&&p.postId&&postForId(p.postId)){
  const real=socialCounts(p.postId);m.likes=real.likes;m.comments=real.comments.length;
 }
 const stat=(ico,n,label)=>'<span class="pub-stat" title="'+esc(T(label))+'" aria-label="'+esc(number(n)+' '+T(label))+'">'+icon(ico)+' <b>'+(ico==='eye'?viewNumber(n):number(n))+'</b></span>';
 const comments='<button type="button" class="pub-comments-button pub-stat" data-pub-action="comments" data-pub-id="'+esc(p.id)+'" aria-label="'+esc(number(m.comments)+' '+T('Comentários'))+'" style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;text-decoration:none"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;flex:none;vertical-align:middle"><path d="M20 11.5a8 8 0 0 1-8 8H4l1.5-4A8 8 0 1 1 20 11.5Z"/></svg><b>'+number(m.comments)+'</b></button>';
 return '<div class="pub-metrics">'+stat('heart',m.likes,'')+comments+stat('eye',m.views,'')+'<small class="pub-demo-label">'+esc(T(''))+'</small></div>';
}
function itemCard(p){
 const link=act('profile',p.id,'@'+p.handle,'pub-profile');
 return '<article class="card video-card pub-card"><button class="video-preview" data-pub-action="play" data-pub-id="'+esc(p.id)+'" aria-label="'+esc(T('Assistir')+' '+p.title)+'"><video preload="none" muted playsinline data-pub-preview="'+esc(p.url)+'#t=0.1"></video><span class="play-bubble">'+icon('play')+'</span></button><div class="pub-card-body"><h3>'+esc(p.title)+'</h3><p class="muted">'+esc(p.description)+'</p><p class="pub-byline">'+esc(T('Vídeo Turbinado pelo usuário'))+' '+link+(!p.profileId?' <small>('+esc(T('Perfil ainda não localizado'))+')</small>':'')+'</p>'+pubMetrics(p)+'</div></article>';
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
  panel.innerHTML='<h2>'+esc(T('Vídeos turbinados'))+'</h2><div class="grid">'+items.filter(pubVisible).map(itemCard).join('')+'</div><div class="pub-load">'+(loading?'<span role="status">'+esc(T('Carregando vídeos…'))+'</span>':failed?act('more','',T('Catálogo indisponível. Tentar novamente.')):more?act('more','',T('Carregar mais vídeos')):'')+'</div>';
 }
 if(loaded&&!items.some(pubVisible)&&!loading&&!failed){panel.remove();return;}
 if(!panel.isConnected){const h=main.querySelector('.sectionhead');if(h)h.after(panel);else main.prepend(panel);}
 observePanel();
}
async function loadNext(){
 if(loading||!more)return;
 loading=true;failed=false;mount();
 try{
  let previous=[];try{previous=JSON.parse(sessionStorage.getItem(lastPubKey)||'[]');if(!Array.isArray(previous))previous=[];}catch{}
  const exclude=previous.filter(id=>typeof id==='string'&&/^[a-f0-9]{64}$/.test(id)).slice(0,30).join(',');
  const res=await fetch('pub-feed.php?exclude='+encodeURIComponent(exclude),{cache:'no-store',credentials:'same-origin'});
  const j=await res.json();if(!res.ok||!j.ok||!Array.isArray(j.items)||j.page!==1)throw Error('catalog');
  const valid=j.items.filter(p=>(p.simulated===true||p.simulated===false&&/^[a-f0-9]{64}$/.test(p.postId))&&/^[a-f0-9]{64}$/.test(p.id)&&/^pub-media\.php\?file=[A-Za-z0-9%_.!~*()'-]+\.mp4$/i.test(p.url)&&/^[a-z0-9_.]{3,24}$/.test(p.handle)&&typeof p.title==='string'&&typeof p.description==='string'&&p.metrics);
  const seen=new Set();items=valid.filter(p=>!seen.has(p.id)&&seen.add(p.id)).slice(0,30);
  try{sessionStorage.setItem(lastPubKey,JSON.stringify(items.map(p=>p.id)))}catch{}
  if(Array.isArray(j.emojiBank))bank=j.emojiBank.filter(v=>typeof v==='string');
  page=1;more=false;loaded=true;revision++;
 }catch(e){failed=true;}finally{loading=false;mount();document.dispatchEvent(new Event('tookys-pub-catalog'));}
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
function pubPlay(p){
 if(!pubVisible(p))return;activePub=p;
 const dlg=$('#player');if(dlg.open){closeVideo();return;}
 $('#playerBody').innerHTML='<div class="watch-media"><video src="'+esc(p.url)+'" controls playsinline preload="metadata"></video></div><div class="watch-footer"><strong>'+esc(p.title)+'</strong>'+pubMetrics(p)+'</div>';
 dlg.showModal();const v=$('#playerBody video');
 if(p.simulated===false&&p.postId){
  let counted=false;
  const countView=()=>{if(counted||!Number.isFinite(v.currentTime)||v.currentTime<Math.min(2,v.duration||2))return;counted=true;
   fetch('first-video.php',{method:'POST',headers:{'Content-Type':'application/json','X-SYNK-Protocol':'4'},body:JSON.stringify({action:'view',post:p.postId}),cache:'no-store',credentials:'same-origin'}).then(r=>r.json()).then(j=>{if(j.ok&&Number.isSafeInteger(j.views)){p.metrics.views=j.views;revision++;if(activePub===p){const footer=$('#playerBody .watch-footer .pub-metrics');if(footer)footer.outerHTML=pubMetrics(p);}mount();}}).catch(()=>{});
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
 if(p.simulated===false){
  if(p.postId&&postForId(p.postId)){showComments(p.postId);return;}
  openModal('<h2>'+esc(T('Comentários'))+' · 0</h2><p class="sub">'+esc(T('Siga o canal para sincronizar os comentários reais deste vídeo.'))+'</p>');return;
 }
 openComments=p;commentOffset=0;openModal('<h2>'+esc(T(''))+' · '+number(p.metrics.comments)+'</h2><div id="pubCommentRows" class="pub-comment-rows"></div><button class="secondary" id="pubCommentMore" data-pub-action="comment-more">'+esc(T('Carregar mais comentários'))+'</button>');if(bank.length)appendComments();else $('#pubCommentMore').hidden=true;
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-pub-action]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 const a=b.dataset.pubAction,p=items.find(x=>x.id===b.dataset.pubId&&pubVisible(x));
 if(a==='more')loadNext();
 else if(a==='comment-more')appendComments();
 else if(p&&a==='play')pubPlay(p);
 else if(p&&a==='comments')pubComments(p);
 else if(p&&a==='profile')(async()=>{if(p.profileId&&!ONLINE.available&&onlineEnabled())await onlineBoot();await lookupInput(p.profileId||p.handle)})().catch(err=>toast(err.message,true));
},true);
// Read-only adapter: the Reels screen uses the same random public catalog as the home feed.
window.TOOKYSPubCatalog=Object.freeze({
 list:()=>items.filter(pubVisible).slice(),
 status:()=>({loaded,loading,failed}),
 ensure:()=>{if(!loaded&&!loading&&!failed)return loadNext();},
 retry:()=>{if(!loading){more=true;failed=false;return loadNext();}},
 comments:id=>{const p=items.find(x=>x.id===id&&pubVisible(x));if(p)pubComments(p);},
 recordView:async id=>{
  const p=items.find(x=>x.id===id&&pubVisible(x));
  if(!p||p.simulated!==false||!p.postId)return null;
  const r=await fetch('first-video.php',{method:'POST',headers:{'Content-Type':'application/json','X-SYNK-Protocol':'4'},body:JSON.stringify({action:'view',post:p.postId}),cache:'no-store',credentials:'same-origin'});
  const j=await r.json();if(r.ok&&j.ok&&Number.isSafeInteger(j.views)){p.metrics.views=j.views;revision++;mount();return j.views;}return null;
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
