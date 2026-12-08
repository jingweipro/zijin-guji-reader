import assert from 'node:assert/strict';
import {createHash,webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import {createSearchIndex} from '../tools/search-index.mjs';

const root=new URL('../',import.meta.url);
const shell=readFileSync(new URL('shell.js',root),'utf8');
const loader=readFileSync(new URL('library/loader.js',root),'utf8');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');

test('读取目录、单卷重试与完整离线数据在同一章节坐标系内',async()=>{
  const bookId='reader-fixture';
  const chapters=Array.from({length:5},(_,i)=>({
    id:'ch-'+i,title:'卷'+i,part:'上卷',blocks:[{main:String.fromCodePoint(0x20000+i).repeat(9000)},{note:'夹注'}]
  }));
  chapters[0].figures=[{id:'first-leaf',title:'卷首圖'}];
  const raw=JSON.stringify({schemaVersion:1,bookId,chapters});
  const meta={id:bookId,aliases:[],chapterCount:chapters.length,contentSha256:sha(raw)};
  const assets=new Map(),calls=[];
  const index=createSearchIndex(shell);
  meta.readingIndex=index.index(meta,JSON.parse(raw));
  index.finish((file,bytes)=>assets.set(file,bytes));
  let bad=false;
  async function fetch(file){
    calls.push(file);
    const data=bad?'[]':assets.get(file);
    await Promise.resolve();
    return new Response(data||raw,{status:data || file.startsWith('books/'+bookId+'/content.json?')?200:404});
  }
  const reader=runInNewContext(loader+';({ensureBookDirectory,ensureReaderRange,ensureBookText,readerRangeReady,readBookOnce})',{
    GujiCatalog:{books:[meta]},location:{protocol:'https:'},fetch,crypto:webcrypto,TextEncoder,TextDecoder
  });
  const directory=await reader.ensureBookDirectory(0);
  assert.deepEqual(Array.from(directory,c=>c.part),chapters.map(c=>c.part));
  assert.equal(calls.length,1);
  assert.equal(reader.readerRangeReady(0,0,0),false);
  await Promise.all([reader.ensureReaderRange(0,0,0),reader.ensureReaderRange(0,0,0)]);
  assert.equal(calls.length,2);
  assert.equal(directory[0].blocks[1].note,'夹注');
  assert.deepEqual(JSON.parse(JSON.stringify(directory[0].figures)),chapters[0].figures);
  assert.equal(directory[4].blocks,undefined);
  bad=true;
  await assert.rejects(reader.ensureReaderRange(0,4,4),/校验/);
  assert.equal(directory[4].blocks,undefined);
  bad=false;
  await reader.ensureReaderRange(0,4,4);
  assert.equal(directory[4].blocks[0].main,chapters[4].blocks[0].main);
  assert.equal(calls.some(c=>c.includes('content.json?')),false);
  const whole=await reader.readBookOnce(0);
  assert.equal(whole.length,5);
  assert.equal(whole[2].blocks[0].main,chapters[2].blocks[0].main);
  assert.equal(await reader.ensureBookText(0),directory);
  assert(reader.readerRangeReady(0,-1,6));
});
