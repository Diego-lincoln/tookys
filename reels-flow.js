/* TOOKYS 1.0.0: home layout + continuous, one-player Reels; no changes to the P2P protocol. */
(()=>{
'use strict';
Object.assign(I18N,{
 'Navegar vídeos':['Navigate videos','Navegar por vídeos','Навигация по видео','浏览视频'],
 'Vídeo anterior':['Previous video','Vídeo anterior','Предыдущее видео','上一个视频'],
 'Próximo vídeo':['Next video','Siguiente vídeo','Следующее видео','下一个视频'],
 'Carregando recomendações…':['Loading recommendations…','Cargando recomendaciones…','Загрузка рекомендаций…','正在加载推荐…'],
 'Recomendações indisponíveis. Tentar novamente.':['Recommendations unavailable. Retry.','Recomendaciones no disponibles. Reintentar.','Рекомендации недоступны. Повторить.','推荐暂不可用。重试。'],
 'Reproduzir ou pausar':['Play or pause','Reproducir o pausar','Воспроизвести или приостановить','播放或暂停'],
 'Posição do vídeo':['Video position','Posición del vídeo','Позиция видео','视频播放进度'],
 'Vídeo indisponível. Tentar novamente.':['Video unavailable. Retry.','Vídeo no disponible. Reintentar.','Видео недоступно. Повторить.','视频暂不可用。重试。']
});
if(!paths.pause)paths.pause='<path d="M9 5v14M15 5v14"/>';
const catalog=()=>window.TOOKYSPubCatalog;
let order=[],active=null,inReels=false,wheelLast=0,wheelAmount=0,wheelLocked=false,suppressClickUntil=0;
function queue(){
 const map=new Map();
 // The original signed P2P sequence (own/followed, public video only).
 for(const e of reelPosts()){
  map.set(e.hash,{id:e.hash,entry:e,hosted:null,source:media.has(e.payload.mediaHash)?'local:'+e.payload.mediaHash:''});
 }
 // The home catalog: reuse the same randomly chosen batch; never duplicate signed posts.
 for(const p of catalog()?.list?.()||[]){
  if(!p||window.TOOKYSModeration?.isBlocked(p.profileId,p.handle))continue;
  const id=p.postId||p.id,existing=map.get(id);
  if(existing){
   if(!existing.source){existing.hosted=p;existing.source=p.url;}
   continue;
  }
  const signed=p.postId?postForId(p.postId):null;
  const entry=signed&&!isPrivatePost(signed)&&!isPhoto(signed.payload)?signed:null;
  map.set(id,{id,entry,hosted:p,source:p.url});
 }
 // Keep the current reading order stable when network updates add/remove items.
 order=order.filter(id=>map.has(id));
 const ordered=new Set(order);for(const id of map.keys())if(!ordered.has(id)){order.push(id);ordered.add(id);}
 return order.map(id=>map.get(id));
}
function identity(item){
 if(item.entry){const p=profile(item.entry.author);return {id:item.entry.author,name:p?.name||T('Canal'),handle:p?.handle||short(item.entry.author),avatar:p?.avatar||''};}
 const p=item.hosted,known=p.profileId?profile(p.profileId):null;
 return {id:p.profileId,name:known?.name||p.handle,handle:known?.handle||p.handle,avatar:known?.avatar||''};
}
function title(item){return item.entry?.payload.title??item.hosted?.title??'';}
function caption(item){const value=item.entry?.payload.caption??item.hosted?.description??'';return value===title(item)?'':value;}
function customButton(action,ico,label){
 return '<button type="button" class="rail-btn" data-reel-action="'+action+'" aria-label="'+esc(label)+'">'+icon(ico)+'<span>'+esc(label)+'</span></button>';
}
function rail(item){
 // Unsigned legacy recommendations cannot create signed social events. Keep their existing comments/share.
 return item.entry?socialActions(item.entry.hash,true):customButton('host-comment','comment',T('Comentar'))+customButton('host-share','share',T('Compartilhar'));
}
function stats(item){
 if(item.entry)return socialStats(item.entry.hash);
 if(item.hosted&&(item.hosted.remote||item.hosted.simulated===true)&&catalog()?.metricsHTML)return catalog().metricsHTML(item.hosted.id);
 if(item.hosted?.simulated===false)return '<div class="social-stats" data-reel-hosted-views>'+icon('eye')+' <b>'+esc(new Intl.NumberFormat(LANG_TAGS[uiLanguage]||'en').format(item.hosted.metrics.views||0))+'</b></div>';
 return '';
}
function sizeViewport(){
 const main=document.querySelector('.main.reels-mode.tookys-reels-view');
 if(!main)return;
 const header=document.querySelector('.topbar');
 const h=Math.max(0,Math.floor((window.visualViewport?.height||window.innerHeight)-(header?.getBoundingClientRect().height||0)));
 if(h>0)main.style.setProperty('--reels-height',h+'px');
}
function updateCounter(stage,list,item){
 const idx=list.findIndex(e=>e.id===item.id);
 const label=stage.querySelector('.reel-heading span');
 if(label)label.textContent=(idx+1)+' / '+list.length;
 for(const b of stage.querySelectorAll('[data-action="reel-prev"],[data-action="reel-next"]'))b.disabled=list.length<=1;
}
function paintPlay(stage,v){
 const button=stage.querySelector('.reel-toggle-play');
 if(button){button.innerHTML=icon(v.paused?'play':'pause');button.setAttribute('aria-pressed',String(!v.paused));}
}
function isScrollable(target,dy){
 const el=target?.closest?.('.reel-meta p,.reel-rail');
 return !!el&&el.scrollHeight>el.clientHeight+2&&(dy>0?el.scrollTop+el.clientHeight<el.scrollHeight-2:el.scrollTop>2);
}
function gestures(stage){
 stage.addEventListener('wheel',ev=>{
  if(ev.ctrlKey||Math.abs(ev.deltaX)>Math.abs(ev.deltaY)||isScrollable(ev.target,ev.deltaY))return;
  ev.preventDefault();
  const now=Date.now();
  if(now-wheelLast>190){wheelAmount=0;wheelLocked=false;}
  wheelLast=now;
  if(wheelLocked)return;
  const scale=ev.deltaMode===1?16:ev.deltaMode===2?stage.clientHeight:1;
  wheelAmount+=ev.deltaY*scale;
  if(Math.abs(wheelAmount)>=48){wheelLocked=true;stepReel(wheelAmount>0?1:-1);}
 },{passive:false});
 let touch=null;
 stage.addEventListener('touchstart',ev=>{
  if(ev.touches.length!==1||ev.target.closest?.('button,input,.reel-meta p')){touch=null;return;}
  const p=ev.changedTouches[0];touch={x:p.clientX,y:p.clientY};
 },{passive:true});
 stage.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
 stage.addEventListener('touchend',ev=>{
  if(!touch)return;const p=ev.changedTouches[0],dy=touch.y-p.clientY,dx=touch.x-p.clientX;touch=null;
  if(Math.abs(dy)>55&&Math.abs(dy)>Math.abs(dx)*1.25){suppressClickUntil=Date.now()+350;stepReel(dy>0?1:-1);}
 },{passive:true});
 stage.addEventListener('click',ev=>{
  if(Date.now()<suppressClickUntil){ev.preventDefault();ev.stopImmediatePropagation();}
 },true);
}
function bindVideo(stage,v,item,restore){
 const seek=stage.querySelector('.tookys-reel-seek'),errorBox=stage.querySelector('.tookys-reel-error');
 let counted=false,scrubbing=false;
 v.muted=state.settings.reelMuted===true;
 const volume=Number(state.settings.reelVolume);v.volume=Number.isFinite(volume)&&volume>0&&volume<=1?volume:1;
 reelAudioButton(v);paintPlay(stage,v);
 function applyMetadata(){
  if(v.videoWidth&&v.videoHeight)stage.style.setProperty('--reel-aspect',String(Math.min(3,Math.max(.42,v.videoWidth/v.videoHeight))));
  if(restore&&Number.isFinite(restore.time)&&restore.time>0&&Number.isFinite(v.duration)){
   try{v.currentTime=Math.min(restore.time,Math.max(0,v.duration-.05));}catch{}
  }
  if(seek)seek.disabled=!Number.isFinite(v.duration)||v.duration<=0;
 }
 v.addEventListener('loadedmetadata',applyMetadata);if(v.readyState>=1)applyMetadata();
 if(item.entry)countPlayback(v,item.entry.hash);
 v.addEventListener('volumechange',()=>{
  if(!v.isConnected)return;
  state.settings.reelMuted=v.muted||v.volume===0;if(v.volume>0)state.settings.reelVolume=v.volume;reelAudioButton(v);save().catch(()=>{});
 });
 v.addEventListener('playing',()=>{const b=stage.querySelector('#reelStart');if(b)b.hidden=true;if(errorBox)errorBox.hidden=true;paintPlay(stage,v);});
 v.addEventListener('play',()=>paintPlay(stage,v));v.addEventListener('pause',()=>paintPlay(stage,v));
 v.addEventListener('timeupdate',()=>{
  if(seek&&!scrubbing&&Number.isFinite(v.duration)&&v.duration>0){
   const pct=Math.min(1,Math.max(0,v.currentTime/v.duration));seek.value=String(Math.round(pct*1000));seek.style.setProperty('--played',Math.round(pct*100)+'%');
  }
  if(!counted&&!v.paused&&item.hosted?.simulated===false&&v.currentTime>=Math.min(2,Math.max(.15,(v.duration||4)*.5))){
   counted=true;catalog()?.recordView(item.hosted.id).then(views=>{
    if(stage.isConnected&&views!==null&&!item.hosted.remote){const b=stage.querySelector('[data-reel-hosted-views] b');if(b)b.textContent=new Intl.NumberFormat(LANG_TAGS[uiLanguage]||'en').format(views);}
   }).catch(()=>{});
  }
 });
 seek?.addEventListener('pointerdown',()=>{scrubbing=true;});
 const endScrub=()=>{scrubbing=false;};
 seek?.addEventListener('pointerup',endScrub);seek?.addEventListener('pointercancel',endScrub);seek?.addEventListener('blur',endScrub);
 seek?.addEventListener('input',()=>{
  if(!Number.isFinite(v.duration)||v.duration<=0)return;
  const ratio=Number(seek.value)/1000;v.currentTime=ratio*v.duration;seek.style.setProperty('--played',(ratio*100)+'%');
 });
 v.addEventListener('ended',()=>{if(stage.isConnected&&current==='reels'&&reelId===item.id)stepReel(1);});
 v.addEventListener('error',()=>{if(stage.isConnected&&errorBox)errorBox.hidden=false;});
 if(restore?.paused){v.pause();const b=stage.querySelector('#reelStart');if(b)b.hidden=true;paintPlay(stage,v);}
 else reelPlay(v);
}
function emptyScreen(main){
 const status=catalog()?.status?.()||{loaded:true};
 if(status.loading||!status.loaded&&!status.failed){
  main.innerHTML='<div class="tookys-reel-empty"><p role="status">'+esc(T('Carregando recomendações…'))+'</p></div>';
 }else if(status.failed){
  main.innerHTML='<div class="tookys-reel-empty"><section class="card panel"><p>'+esc(T('Recomendações indisponíveis. Tentar novamente.'))+'</p><button class="secondary" data-reel-action="retry">'+esc(T('Carregar mais vídeos'))+'</button></section></div>';
 }else{
  main.innerHTML='<div class="tookys-reel-empty">'+empty('reels',T('Nenhum vídeo no seu Reels'),T('Siga canais ou publique vídeos para começar.'),button(T('Explorar'),'discover','search','secondary'))+'</div>';
 }
}
renderReels=function(main){
 const all=queue();catalog()?.ensure?.();
 if(!all.length){active=null;emptyScreen(main);return;}
 const item=all.find(x=>x.id===reelId)||all[0];
 const old=main.querySelector('#reelStage video');
 const restore=old&&active?.id===item.id?{time:old.currentTime,paused:old.paused}:null;
 if(old)old.pause();
 reelId=item.id;active=item;
 const p=identity(item),index=all.findIndex(x=>x.id===item.id),has=!!item.source;
 const signed=item.entry,t=signed?pending.get(signed.payload.mediaHash):null;
 const titleText=title(item),captionText=caption(item),playSource=item.source.startsWith('local:')?mediaURL(item.source.slice(6)):item.source;
 const authorButton='<button class="author" data-reel-action="profile">'+avatar(p.name,false,p.avatar)+'<div><b>'+esc(p.name)+'</b><small>@'+esc(p.handle)+'</small></div></button>';
 const mediaHtml=has?'<video class="reel-video" data-action="reel-play" playsinline preload="auto" aria-label="'+esc(T('Reproduzir ou pausar'))+'" src="'+esc(playSource)+'"></video>':
 '<div class="reel-await">'+icon('video')+'<strong>'+esc(t?T('Recebendo vídeo…'):T('Vídeo ainda não armazenado'))+'</strong>'+(!t&&signed?button(T('Receber vídeo'),'receive','download','secondary','data-id="'+signed.payload.mediaHash+'"'):'')+'</div>';
 main.innerHTML='<div class="reels-layout"><section id="reelStage" class="reel-stage'+(restore?'':' tookys-reel-enter')+'" data-post="'+esc(item.id)+'">'+mediaHtml+
 '<div class="reel-top"><div class="reel-heading"><strong>REELS</strong><span>'+(index+1)+' / '+all.length+'</span></div>'+
 '<div class="tookys-reel-tools">'+(has?'<button class="reel-toggle-play" data-action="reel-play" aria-label="'+esc(T('Reproduzir ou pausar'))+'">'+icon('play')+'</button><button id="reelAudio" class="reel-audio" data-action="reel-audio" aria-label="'+esc(T('Som ligado'))+'">'+icon('volume')+'<span>'+esc(T('Som ligado'))+'</span></button>':'')+'</div></div>'+
 '<nav class="reel-nav" aria-label="'+esc(T('Navegar vídeos'))+'"><button class="iconbtn" data-action="reel-prev" aria-label="'+esc(T('Vídeo anterior'))+'" '+(all.length<=1?'disabled':'')+'>'+icon('up')+'</button><button class="iconbtn" data-action="reel-next" aria-label="'+esc(T('Próximo vídeo'))+'" '+(all.length<=1?'disabled':'')+'>'+icon('down')+'</button></nav>'+
 (has?'<button id="reelStart" class="reel-start" data-action="reel-start" hidden>'+icon('play')+' '+esc(T('Tocar com som'))+'</button><button class="reel-start tookys-reel-error" data-reel-action="retry-video" hidden>'+esc(T('Vídeo indisponível. Tentar novamente.'))+'</button>':'')+
 '<div class="reel-rail">'+rail(item)+'</div>'+
 '<div class="reel-meta">'+authorButton+stats(item)+'<h3>'+esc(titleText)+'</h3>'+(captionText?'<p tabindex="0">'+esc(captionText)+'</p>':'')+'</div>'+
 (has?'<input class="tookys-reel-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="'+esc(T('Posição do vídeo'))+'" disabled>':'')+'</section></div>';
 const stage=main.querySelector('#reelStage'),v=stage.querySelector('video');
 gestures(stage);
 if(v)bindVideo(stage,v,item,restore);else if(signed&&!t)requestMedia(signed.payload.mediaHash);
};
stepReel=function(delta){
 if(current!=='reels')return;
 const all=queue();if(!all.length)return;
 const i=Math.max(0,all.findIndex(x=>x.id===reelId));
 const next=all[(i+(delta<0?-1:1)+all.length)%all.length];
 if(next.id===reelId){
  const v=document.querySelector('#reelStage video');if(v?.ended){v.currentTime=0;reelPlay(v);}return;
 }
 const v=document.querySelector('#reelStage video');if(v)v.pause();
 reelId=next.id;render();
};
const baseRender=render;
render=function(force=false,...args){
 const main=document.querySelector('.main');
 const isReels=current==='reels';
 document.documentElement.classList.toggle('tookys-reels-page',isReels);
 main?.classList.toggle('tookys-home-view',current==='home');
 main?.classList.toggle('tookys-reels-view',isReels);
 if(isReels){
  if(!inReels){order=[];active=null;wheelLast=0;wheelLocked=false;wheelAmount=0;inReels=true;}
  const list=queue(),item=list.find(x=>x.id===reelId);
  const stage=document.querySelector('#reelStage'),v=stage?.querySelector('video');
  if(!force&&item&&stage&&v&&item.id===active?.id&&item.source===active.source&&stage.dataset.post===item.id){
   active=item;updateSidebar();refreshSocialUI();updateCounter(stage,list,item);sizeViewport();return;
  }
  // Bypass the old single-video optimization when the source/selection actually changed.
  const result=baseRender.call(this,true,...args);sizeViewport();return result;
 }
 if(inReels){document.querySelector('#reelStage video')?.pause();order=[];active=null;inReels=false;}
 main?.style.removeProperty('--reels-height');
 return baseRender.call(this,force,...args);
};
async function shareHosted(item){
 const p=item.hosted,url=new URL(p.url,location.href).href;
 if(navigator.share){
  try{await navigator.share({title:p.title,url});return;}catch(e){if(e.name==='AbortError')return;}
 }
 await copyText(url);
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-reel-action]');if(!b||current!=='reels')return;
 ev.preventDefault();ev.stopImmediatePropagation();
 const action=b.dataset.reelAction,item=queue().find(x=>x.id===reelId);
 if(action==='retry'){catalog()?.retry?.();render(true);return;}
 if(!item)return;
 if(action==='retry-video'){const v=document.querySelector('#reelStage video');if(v){b.hidden=true;v.load();reelPlay(v);}return;}
 if(action==='profile'){
  if(item.hosted&&!item.entry&&catalog()?.openProfile){catalog().openProfile(item.hosted.id).catch(e=>toast(e.message,true));}
  else{const p=identity(item);lookupInput(p.id||p.handle).catch(e=>toast(e.message,true));}
 }else if(action==='host-comment'&&item.hosted){
  const v=document.querySelector('#reelStage video');if(v&&!v.paused){v.pause();resumeAfterComments=v;}
  catalog()?.comments(item.hosted.id);
 }else if(action==='host-share'&&item.hosted){shareHosted(item).catch(e=>toast(e.message,true));}
},true);
document.addEventListener('tookys-pub-catalog',()=>{if(current==='reels')render();});
document.addEventListener('DOMContentLoaded',()=>{
 window.addEventListener('resize',sizeViewport);
 window.visualViewport?.addEventListener('resize',sizeViewport);
 if(typeof ResizeObserver==='function'){
  const top=document.querySelector('.topbar');if(top)new ResizeObserver(sizeViewport).observe(top);
 }
});
})();
