// Numerical slots exist only in the current view. Catalog ordering is not an identity.
const catalogue=GujiCatalog.books;
const books=catalogue.map(b=>[b.title,b.byline,b.genre,...b.aliases]);
const slots=new Map(catalogue.map((b,i)=>[b.id,i]));
function bookIndex(id){return slots.get(id)??-1}
function bookId(index){return catalogue[index]?.id}
const libraryCache=new Map(), pendingBooks=new Map(), offlineReceivers=new Map();
function registerOfflineBook(id,raw){offlineReceivers.get(id)?.(raw)}
function offlineText(meta,url){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  let source;
  offlineReceivers.set(meta.id,raw=>{source=raw});
  function finish(){
   script.remove();offlineReceivers.delete(meta.id);
   if(typeof source==='string')resolve(source);
   else reject(new Error('无法读取离线正文'))
  }
  script.onload=finish;script.onerror=finish;script.src=url;document.head.appendChild(script)
 })
}
async function loadBook(meta){
 const offline=location.protocol==='file:';
 const url='books/'+encodeURIComponent(meta.id)+'/'+(offline?'offline.js':'content.json')+'?v='+meta.contentSha256;
 let raw;
 if(offline)raw=await offlineText(meta,url);
 else{
  const response=await fetch(url);
  if(!response.ok)throw new Error('正文请求失败 '+response.status);
  raw=await response.text()
 }
 const bytes=new TextEncoder().encode(raw);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(digest!==meta.contentSha256)throw new Error('正文与目录校验值不一致');
 const content=JSON.parse(raw);
 if(content.bookId!==meta.id||content.schemaVersion!==1||content.chapters.length!==meta.chapterCount)throw new Error('正文与目录版本不符');
 return content.chapters
}
function readBookOnce(index){
 const meta=catalogue[index];
 if(!meta)return Promise.reject(new Error('当前书库没有这部书'));
 if(!needsText(index))return Promise.resolve(libraryCache.get(index));
 if(!pendingBooks.has(index)){
  const request=loadBook(meta).finally(()=>pendingBooks.delete(index));
  pendingBooks.set(index,request)
 }
 return pendingBooks.get(index)
}
const readingDirectories=new Map(), loadingAssets=new Map();
function getChapters(index){return libraryCache.get(index)||[]}
function needsText(index){
 const chapters=libraryCache.get(index);
 return !chapters || chapters.some(chapter=>!chapter.blocks)
}
function hasReadingIndex(index){return location.protocol!=='file:' && !!catalogue[index]?.readingIndex}
function readerRangeReady(index,from,to){
 const chapters=getChapters(index);
 return !!chapters.length && chapters.slice(Math.max(0,from),Math.min(chapters.length,to+1)).every(c=>c.blocks)
}
function readingAsset(hash){
 if(!/^[0-9a-f]{64}$/.test(hash))throw Error('卷篇文件标识无效');
 if(!loadingAssets.has(hash)){
  const task=(async()=>{
   const response=await fetch('books/search/'+hash+'.json');
   if(!response.ok)throw Error('卷篇文件未能加载');
   const bytes=await response.arrayBuffer();
   const digest=await crypto.subtle.digest('SHA-256',bytes);
   if(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')!==hash)throw Error('卷篇文件校验失败');
   return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
  })().finally(()=>loadingAssets.delete(hash));
  loadingAssets.set(hash,task)
 }
 return loadingAssets.get(hash)
}
async function ensureBookDirectory(index){
 if(libraryCache.has(index))return getChapters(index);
 if(!hasReadingIndex(index))return ensureBookText(index);
 const meta=catalogue[index],data=await readingAsset(meta.readingIndex);
 if(libraryCache.has(index))return getChapters(index);
 if(data.schemaVersion!==1 || data.bookId!==meta.id || data.contentSha256!==meta.contentSha256 ||
    !Array.isArray(data.parts) || !data.parts.length || data.parts.some(p=>!/^[0-9a-f]{64}$/.test(p)) ||
    !Array.isArray(data.chapters) || data.chapters.length!==meta.chapterCount ||
    new Set(data.chapters.map(c=>c.id)).size!==data.chapters.length ||
    data.chapters.some(c=>!c.id || !c.title || !Number.isInteger(c.shard) || !data.parts[c.shard]))throw Error('卷篇目录与书目不符');
 readingDirectories.set(index,data.parts);libraryCache.set(index,data.chapters);
 return data.chapters
}
async function ensureReaderRange(index,from,to){
 const chapters=await ensureBookDirectory(index);
 const required=chapters.slice(Math.max(0,from),Math.min(to+1,chapters.length));
 const parts=readingDirectories.get(index);
 for(const shard of new Set(required.filter(c=>!c.blocks).map(c=>c.shard))){
  const data=await readingAsset(parts[shard]),targets=chapters.filter(c=>c.shard===shard);
  if(!Array.isArray(data)||data.length!==targets.length ||
     data.some((c,i)=>c.id!==targets[i].id || c.title!==targets[i].title || !Array.isArray(c.blocks)))throw Error('卷篇内容与目录不符');
  data.forEach((c,i)=>{targets[i].blocks=c.blocks;if(c.figures)targets[i].figures=c.figures})
 }
 return chapters
}
async function ensureBookText(index){
 if(hasReadingIndex(index))return ensureReaderRange(index,0,catalogue[index].chapterCount-1);
 const chapters=await readBookOnce(index);libraryCache.set(index,chapters);return chapters
}
