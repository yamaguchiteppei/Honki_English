// content/*.mjs と content/vocab.txt から、アプリが読む data/content.js と、音声生成用の tools/speech.json を作る。
// 使い方: node tools/build.mjs
import {readFileSync, writeFileSync} from 'node:fs';
import {p1,p2,p3,p4} from '../content/listening.mjs';
import {p5,p6} from '../content/reading1.mjs';
import {p7} from '../content/reading2.mjs';
import {speaking,writing,rubric} from '../content/output.mjs';

let seed=20261226;
const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// 正解位置を均等に配る（同じ位置が4問以上続かない）
function keys(n,k){
  for(;;){const a=shuffle(Array.from({length:n},(_,i)=>i%k));
    if(!a.some((x,i)=>i>2&&x===a[i-1]&&x===a[i-2]&&x===a[i-3]))return a}
}
const num=s=>/^\$?[\d:,]+$/.test(s)?Number(s.replace(/[$,:]/g,'')):NaN;
function place(q,pos){
  if(q.fixed)return{c:q.c,a:q.a};
  if(q.c.every(x=>!isNaN(num(x)))){const c=[...q.c].sort((x,y)=>num(x)-num(y));return{c,a:c.indexOf(q.c[0])}}
  const rest=shuffle(q.c.slice(1));rest.splice(pos,0,q.c[0]);return{c:rest,a:pos};
}
const curly=x=>typeof x==='string'?x.replace(/(\w)'(\w)/g,'$1’$2').replace(/(\w)'/g,'$1’'):Array.isArray(x)?x.map(curly):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,curly(v)])):x;

const sets=[];let no=1;
const add=(part,skill,o,qs,k)=>{const ks=add.keys[part];
  const s={id:`p${part}-${sets.filter(x=>x.part===part).length+1}`,part,skill,...o,
    qs:qs.map(q=>{const{c,a}=place(q,ks.shift());const{fixed,a:_a,...r}=q;return{...r,c,a,no:no++}})};
  sets.push(curly(s));return s};
const count=a=>a.reduce((n,s)=>n+s.qs.length,0);
add.keys={1:keys(p1.length,4),2:keys(p2.length,3),3:keys(count(p3),4),4:keys(count(p4),4),5:keys(p5.length,4),6:keys(count(p6),4),7:keys(count(p7),4)};
for(const {scene,v,...q} of p1)add(1,'L',{scene,v},[{...q,t:'写真描写'}]);
for(const {v,...q} of p2)add(2,'L',{v},[q]);
for(const {qs,...s} of p3)add(3,'L',s,qs);
for(const {qs,...s} of p4)add(4,'L',s,qs);
for(const q of p5)add(5,'R',{},[q]);
for(const {qs,...s} of p6)add(6,'R',s,qs);
for(const {qs,...s} of p7)add(7,'R',s,qs);

const units=[];
for(const l of readFileSync(new URL('../content/vocab.txt',import.meta.url),'utf8').split('\n')){
  if(l.startsWith('# '))units.push({name:l.slice(2).trim(),words:[]});
  else if(l.trim()){const[w,pos,ja,ex,exja]=curly(l.split('|'));units.at(-1).words.push({w,pos,ja,ex,exja})}
}

// ---- 音声台本 ----
const L=['A','B','C','D'],N='W3',speech=[];
for(const s of sets.filter(s=>s.skill==='L')){
  const segs=[];const q=s.qs[0];
  if(s.part===1)q.c.forEach((c,i)=>segs.push([s.v,c,L[i]]));
  else if(s.part===2){segs.push([s.v[0],q.q]);q.c.forEach((c,i)=>segs.push([s.v[1],c,L[i]]))}
  else{s.lines.forEach(l=>segs.push(l));s.qs.forEach(q=>segs.push([N,q.q]))}
  speech.push({id:s.id,segs});
}
const SV={A:'W2',B:'M2'};
for(const s of curly(speaking))for(const t of s.tasks){const segs=[];
  if(t.type==='read')segs.push([s.set==='A'?'W1':'M2',t.text]);
  else{if(t.ctx)segs.push([SV[s.set],t.ctx]);if(t.q&&t.type!=='opinion')segs.push([SV[s.set],t.q]);segs.push([s.set==='A'?'M1':'W1',t.model])}
  speech.push({id:`s${s.set}${t.no}`,segs});}
units.forEach((u,i)=>speech.push({id:`v${i+1}`,segs:u.words.flatMap((x,j)=>{const v=['W1','M2','W2','M1'][j%4];return[[v,x.w],[v,x.ex.replace(/\*/g,'')]]})}));
writeFileSync(new URL('./speech.json',import.meta.url),JSON.stringify(speech,null,1));

const nb=JSON.parse(JSON.stringify(sets).replace(/(\d) m²/g,'$1\u00a0m²'));
const data={version:1,sets:nb,units,speaking:curly(speaking),writing:curly(writing),rubric};
writeFileSync(new URL('../data/content.js',import.meta.url),'// 自動生成: node tools/build.mjs （編集は content/ で）\nwindow.HONKI='+JSON.stringify(data)+';\n');
const dist={};for(const s of sets)for(const q of s.qs){(dist[s.part]??=[0,0,0,0])[q.a]++}
console.log('questions',no-1,'words',units.reduce((n,u)=>n+u.words.length,0),'正解位置',JSON.stringify(dist));
