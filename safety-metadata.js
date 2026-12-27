/* TOOKYS — bounded, entirely local textual container-metadata reader.
 * No network, video decoding, telemetry or third-party libraries.
 */
((root)=>{
'use strict';
const LIMIT=64*1024, TOTAL_READ=4*1024*1024, MAX_BOXES=24000;
const utf8=new TextDecoder('utf-8'),utf16=new TextDecoder('utf-16be');
const ascii=(b,p=0,n=b.length-p)=>String.fromCharCode(...b.subarray(p,p+n));
const u32=(b,o=0)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getUint32(o);
const le32=(b,o=0)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getUint32(o,true);
const RULES=[
 /(?<![\p{L}\p{N}])(?:sexo[ _-]+expl[ií]cito|explicit[ _-]+sex|sexo|sex|pornografia|pornography|porn[oô]|porn|xxx|sex[ _-]+tape|sexual[ _-]+intercourse)(?![\p{L}\p{N}])/iu,
 /(?<![\p{L}\p{N}])(?:pedofilia|paedophilia|pedophilia|child[ _-]+pornography|child[ _-]+sexual[ _-]+abuse|abuso[ _-]+sexual[ _-]+infantil)(?![\p{L}\p{N}])/iu,
 /(?<![\p{L}\p{N}])(?:droga|drogas|drug[ _-]+use|drugs|coca[ií]na|cocaine|crack|hero[ií]na|heroin|metanfetamina|methamphetamine|maconha|marijuana|fentanil|fentanyl)(?![\p{L}\p{N}])/iu,
 /(?<![\p{L}\p{N}])(?:suic[ií]dio|suicide|suicidal|automutila[cç][aã]o|self[ _-]?harm|self[ _-]?injury)(?![\p{L}\p{N}])/iu,
 /(?<![\p{L}\p{N}])(?:viol[eê]ncia|violence|violent[ _-]+attack|assassinato|murder|homic[ií]dio|homicide|terrorismo|terrorism|tortura|torture|massacre|beheading)(?![\p{L}\p{N}])/iu
];
function evidence(texts){
 const hits=[];
 for(const re of RULES){for(const text of texts){const m=re.exec(String(text??'').normalize('NFC'));if(m){hits.push(m[0]);break;}}}
 return [...new Set(hits)];
}
async function readTags(file){
 let budget=TOTAL_READ,boxes=0;const tags=[];
 function add(s){s=String(s).replace(/\0/g,' ').trim();if(s&&tags.length<256)tags.push(s.slice(0,LIMIT));}
 async function read(p,n){
  if(!Number.isSafeInteger(p)||p<0||n<0||p+n>file.size||n>budget)throw Error('read limit');
  budget-=n;return new Uint8Array(await file.slice(p,p+n).arrayBuffer());
 }
 function tick(){if(++boxes>MAX_BOXES)throw Error('element limit');}
 async function mp4(start,end,zone='',depth=0){
  if(depth>9)return;
  for(let p=start;p+8<=end;){
   tick();const h=await read(p,8),type=ascii(h,4,4);let n=u32(h),header=8;
   if(n===1){if(p+16>end)return;const ext=await read(p+8,8);n=u32(ext)*4294967296+u32(ext,4);header=16;}
   else if(n===0)n=end-p;
   if(!Number.isSafeInteger(n)||n<header||p+n>end)return;
   const a=p+header,b=p+n,len=b-a;
   if(zone==='ilst'){
    // Every ilst child is a tag item, including numeric QuickTime keys.
    await mp4(a,b,'item',depth+1);
   }else if(zone==='item'&&type==='data'&&len>=8){
    const flags=await read(a,8),kind=u32(flags)&0xffffff;
    if(kind===1||kind===2){const bytes=await read(a+8,Math.min(len-8,LIMIT));add((kind===2?utf16:utf8).decode(bytes));}
   }else if(type==='meta'&&len>=4){
    // ISO meta is a full box; QuickTime variants omit the version/flags.
    const prefix=await read(a,Math.min(8,len));
    const quick=prefix.length===8&&['hdlr','keys','ilst'].includes(ascii(prefix,4,4));
    await mp4(a+(quick?0:4),b,'meta',depth+1);
   }else if(type==='ilst'){await mp4(a,b,'ilst',depth+1);}
   else if(['moov','udta','trak','mdia','minf'].includes(type)){await mp4(a,b,type,depth+1);}
   else if(zone==='udta'&&(type.charCodeAt(0)===169||['name','desc','titl','dscp','keyw','cprt','auth'].includes(type))&&len>=4){
    // Classic QuickTime text tags: length + language, then the text value.
    const bytes=await read(a,Math.min(len,LIMIT));const count=(bytes[0]<<8)|bytes[1];
    if(count>0&&count<=bytes.length-4)add(utf8.decode(bytes.subarray(4,4+count)));
   }
   p=b;
  }
 }
 function vint(b,at,keep){
  if(at>=b.length||b[at]===0)return null;
  let mask=128,n=1;while(!(b[at]&mask)){mask>>=1;n++;}
  if(n>8||at+n>b.length)return null;
  let v=BigInt(keep?b[at]:b[at]&(mask-1));
  for(let i=1;i<n;i++)v=(v<<8n)|BigInt(b[at+i]);
  const unknown=!keep&&v===((1n<<BigInt(7*n))-1n);
  if(v>BigInt(Number.MAX_SAFE_INTEGER)&&!unknown)return null;
  return {n,v:unknown?null:Number(v)};
 }
 async function ebml(start,end,depth=0){
  if(depth>6)return;
  for(let p=start;p<end;){
   tick();const h=await read(p,Math.min(12,end-p)),id=vint(h,0,true);if(!id||id.n>4)return;
   const size=vint(h,id.n,false);if(!size)return;
   const a=p+id.n+size.n;if(a>end)return;
   const b=size.v===null?end:a+size.v;
   if(b<a||b>end)return;
   const master=[0x18538067,0x1549A966,0x1254C367,0x7373,0x67c8];
   if(master.includes(id.v)){await ebml(a,b,depth+1);}
   else if(id.v===0x4487||id.v===0x7ba9){add(utf8.decode(await read(a,Math.min(b-a,LIMIT))));}
   // Unknown-length clusters cannot be safely skipped; do not scan media bytes.
   if(size.v===null)return;
   p=b;
  }
 }
 function oggComments(packet){
  let pos=0;
  if(packet.length>=8&&ascii(packet,0,8)==='OpusTags')pos=8;
  else if(packet.length>=7&&((packet[0]===3&&ascii(packet,1,6)==='vorbis')||(packet[0]===0x81&&ascii(packet,1,6)==='theora')))pos=7;
  else return;
  if(pos+4>packet.length)return;
  const vendor=le32(packet,pos);pos+=4+vendor;if(pos+4>packet.length)return;
  const count=Math.min(le32(packet,pos),256);pos+=4;
  for(let i=0;i<count&&pos+4<=packet.length;i++){
   const len=le32(packet,pos);pos+=4;if(len>packet.length-pos)return;
   const s=utf8.decode(packet.subarray(pos,pos+Math.min(len,LIMIT))),eq=s.indexOf('=');
   if(eq!==-1)add(s.slice(eq+1));pos+=len;
  }
 }
 async function ogg(){
  const bytes=await read(0,Math.min(file.size,1024*1024));let p=0,pages=0;const packets=new Map();
  while(p+27<=bytes.length&&pages++<256){
   if(ascii(bytes,p,4)!=='OggS')return;
   const n=bytes[p+26];if(p+27+n>bytes.length)return;
   const serial=le32(bytes,p+14),lace=bytes.subarray(p+27,p+27+n),last=packets.get(serial)||[];
   let q=p+27+n,parts=last;
   for(const size of lace){if(q+size>bytes.length)return;parts.push(bytes.subarray(q,q+size));q+=size;
    if(size<255){const len=parts.reduce((a,c)=>a+c.length,0);if(len<=256*1024){const packet=new Uint8Array(len);let off=0;for(const part of parts){packet.set(part,off);off+=part.length;}oggComments(packet);}parts=[];}
   }
   packets.set(serial,parts);p=q;
  }
 }
 // Missing, malformed, unsupported or oversized metadata is not a policy hit.
 // Keep text found before an error and never send the media merely to inspect it.
 try{
  if(file.size<8)return tags;
  const h=await read(0,Math.min(file.size,16));
  if(ascii(h,4,4)==='ftyp'||['moov','mdat','free','wide'].includes(ascii(h,4,4)))await mp4(0,file.size);
  else if(u32(h)===0x1a45dfa3)await ebml(0,file.size);
  else if(ascii(h,0,4)==='OggS')await ogg();
 }catch{/* best-effort reader, bounded by design */}
 return tags;
}
async function inspect(file,payload={}){
 const text=[file.name||'',payload.title||'',payload.caption||''];
 const tags=await readTags(file);
 return {evidence:evidence([...text,...tags]),tagCount:tags.length};
}
root.TOOKYSMetadata=Object.freeze({inspect,readTags,evidence});
})(typeof window!=='undefined'?window:globalThis);
