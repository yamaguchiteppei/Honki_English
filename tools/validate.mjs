// 問題データの検査。node tools/validate.mjs （エラーがあれば終了コード1）
import {readFileSync,existsSync} from 'node:fs';
const w={};new Function('window',readFileSync(new URL('../data/content.js',import.meta.url),'utf8'))(w);const D=w.HONKI,E=[],W=[];
const a={};if(existsSync(new URL('../data/audio.js',import.meta.url)))new Function('window',readFileSync(new URL('../data/audio.js',import.meta.url),'utf8'))(a);const AU=a.HONKI_AUDIO||{};
const need={1:6,2:25,3:39,4:30,5:30,6:16,7:54},cnt={},pos={};let long=0,tot=0,no=0;
for(const s of D.sets){const text=[...(s.lines||[]).map(l=>l[1]),...(s.docs||[]).flatMap(d=>[d.title,d.body,d.foot,...[...(d.rows||[]),...(d.table||[]),...(d.chat||[]),...(d.head||[])].flat()])].filter(Boolean);
  for(const q of s.qs){cnt[s.part]=(cnt[s.part]||0)+1;if(q.no!==++no)E.push(`${q.no}: 番号が連続していない`);
    const n=s.part===2?3:4;if(q.c.length!==n)E.push(`${q.no}: 選択肢が${n}つでない`);if(new Set(q.c).size!==q.c.length)E.push(`${q.no}: 同じ選択肢がある`);if(!(q.a>=0&&q.a<n))E.push(`${q.no}: 正解番号が不正`);
    if(!q.ja||!q.t)E.push(`${q.no}: 解説または設問タイプがない`);if([3,4,7].includes(s.part)){if(!q.ev)E.push(`${q.no}: 根拠がない`);for(const e of [].concat(q.ev||[]))if(!text.some(t=>t.includes(e)))E.push(`${q.no}: 根拠が本文にない「${e}」`)}
    if(s.part===5&&q.s.split('___').length!==2)E.push(`${q.no}: 空所が1つでない`);if(/選択肢[A-D]|\([A-D]\)/.test(q.ja))E.push(`${q.no}: 解説が選択肢の記号に依存している`);
    if(s.part!==5&&s.part!==6){tot++;if(q.c.every((c,i)=>i===q.a||c.length<q.c[q.a].length))long++}(pos[s.part]??=[0,0,0,0])[q.a]++}
  if(s.skill==='L'){const g=s.part===1?4:s.part===2?4:s.lines.length+s.qs.length;if(!AU[s.id])W.push(`${s.id}: 音声なし`);else if(AU[s.id].length!==g)E.push(`${s.id}: 音声の区切り数が違う`);if(AU[s.id]&&!existsSync(new URL(`../audio/${s.id}.mp3`,import.meta.url)))E.push(`${s.id}: mp3 がない`)}
  if(s.part===6)for(const q of s.qs)if(!s.docs[0].body.includes(`{${q.n}}`))E.push(`${q.no}: 空所番号が本文にない`)}
for(const p in need)if(cnt[p]!==need[p])E.push(`Part ${p}: ${cnt[p]}問（${need[p]}問のはず）`);
const ws=D.units.flatMap(u=>u.words);if(new Set(ws.map(x=>x.w)).size!==ws.length)E.push('単語が重複');for(const x of ws)if(!/\*[^*]+\*/.test(x.ex))E.push(`${x.w}: 例文に印がない`);
for(const s of D.speaking)for(const t of s.tasks)if(!AU[`s${s.set}${t.no}`])W.push(`s${s.set}${t.no}: 音声なし`);D.units.forEach((u,i)=>{if(!AU[`v${i+1}`])W.push(`v${i+1}: 音声なし`)});
for(const s of D.writing){const m=s.tasks.at(-1).model.split(/\s+/).length;if(m<300)E.push(`Writing ${s.set}: エッセイのお手本が${m}語`)}
console.log('問題数',cnt,'\n正解位置',JSON.stringify(pos),`\n正解が最も長い選択肢の割合 ${Math.round(long/tot*100)}%（偶然なら約25〜33%）`,'\n単語',ws.length);
W.length&&console.log('注意',W.length,W.slice(0,5));E.length?(console.error('エラー\n'+E.join('\n')),process.exit(1)):console.log('エラーなし');
