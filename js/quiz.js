// リスニング・リーディングの出題（練習／模試）
const L4=['A','B','C','D'];
const setById=id=>SETS.find(s=>s.id===id);
// ev（根拠）を本文中で <mark> にする
function hl(text,qs){text=String(text);const r=[];for(const q of qs)for(const e of [].concat(q.ev||[])){const i=text.indexOf(e);if(i>=0)r.push([i,i+e.length,q.no])}
  r.sort((a,b)=>a[0]-b[0]);let o='',p=0;for(const[a,b,n]of r){if(a<p)continue;o+=esc(text.slice(p,a))+`<mark data-ev="${n}">${esc(text.slice(a,b))}</mark>`;p=b}return o+esc(text.slice(p))}
const table=(rows,qs,head=1)=>`<div class="scroll"><table>${rows.map((r,i)=>`<tr>${r.map(c=>i<head?`<th scope="col">${esc(c)}</th>`:`<td>${hl(c,qs)}</td>`).join('')}</tr>`).join('')}</table></div>`;
function docHTML(d,s,shown){const qs=s.qs.filter(q=>shown(q));
  const body=t=>t.split('\n\n').map(p=>{let h=hl(p,qs);if(s.part===6)h=h.replace(/\{(\d)\}/g,(_,n)=>{const q=s.qs.find(q=>q.n==n);return shown(q)?`<span class="blank in">${esc(q.c[q.a])}</span>`:`<span class="blank">${q.no}</span>`});return`<p>${h}</p>`}).join('');
  return`<article class="doc" lang="en">${d.kind?`<div class="kind">${esc(d.kind)}</div>`:''}${d.title?`<h3>${esc(d.title)}</h3>`:''}${d.head?`<dl>${d.head.map(([k,v])=>`<dt>${esc(k)}:</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}${d.rows?`<dl>${d.rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${hl(v,qs)}</dd>`).join('')}</dl>`:''}${d.chat?d.chat.map(([n,t,m])=>`<p><b>${esc(n)}</b> <span class="sub">[${esc(t)}]</span>\n${hl(m,qs)}</p>`).join(''):''}${d.body?body(d.body):''}${d.table?table(d.table,qs):''}${d.foot?`<p>${hl(d.foot,qs)}</p>`:''}</article>`}
const graphic=s=>s.g?`<div class="doc" lang="en"><h3>${esc(s.g.title)}</h3>${table(s.g.rows,[])}</div>`:'';
const WHO={W1:'女性',W2:'女性',M1:'男性',M2:'男性'};
function names(s){const v=[...new Set(s.lines.map(l=>l[0]))],o={};for(const x of v){const same=v.filter(y=>y[0]===x[0]);o[x]=WHO[x]+(same.length>1?same.indexOf(x)+1:'')}return o}
// スクリプト：文を押すとその文だけ再生（シャドーイング用）
function scriptHTML(s){const q=s.qs[0];let rows;
  if(s.part===1)rows=q.c.map((c,i)=>[L4[i],esc(c)]);
  else if(s.part===2)rows=[['Q',esc(q.q)],...q.c.map((c,i)=>[L4[i],esc(c)])];
  else{const n=names(s);rows=s.lines.map(l=>[s.part===4?'':n[l[0]],hl(l[1],s.qs)])}
  return`<div class="script" lang="en">${rows.map(([a,b],i)=>`<button class="line" data-seg="${i}" title="この文を再生"><b lang="ja">${a||'▶'}</b><span>${b}</span></button>`).join('')}</div>`}

const Q={r:null,
  start(o){this.r={i:0,ans:{},graded:{},res:[],...o};leave=()=>{this.r=null};this.show()},
  get s(){return setById(this.r.sets[this.r.i])},
  show(){const r=this.r,s=this.s,lis=s.skill==='L';const g=n=>r.graded[n];const all=s.qs.every(q=>g(q.no));
    const left=s.part===1?scene(s.scene,all):s.part===2?'':lis?graphic(s)||'':s.docs?s.docs.map(d=>docHTML(d,s,q=>g(q.no))).join(''):'';
    const pl=lis?`<div class="player"><button class="icon" id="pp" aria-label="再生">${ICON.play}</button><div class="track"><i></i></div>${speedUI()}</div>`:'';
    const split=s.part===1||s.part===6||s.part===7||(lis&&s.part>2);
    const qs=s.qs.map(q=>this.qHTML(s,q)).join('');
    const multi=s.qs.length>1;
    const main=`${qs}<div class="navq">${multi&&!all?`<button class="btn main" id="grade">採点する</button>`:''}${all?`<button class="btn main" id="next">${r.i+1<r.sets.length?'次の問題へ':'結果を見る'}</button>`:''}${!all&&!multi?`<button class="btn quiet" id="skip">わからない</button>`:''}</div>`;
    const trans=lis&&all?`<section><h3>スクリプト</h3><p class="sub">文を押すと、その文だけ再生します。重ねて発音すればシャドーイングになります。黄色は答えの根拠です。</p>${scriptHTML(s)}</section>`:'';
    const pane=[pl,left,trans].filter(Boolean).map(x=>`<div>${x}</div>`).join('');
    const html=`<div class="wrap page"><div class="qhead row between"><div><b>Part ${s.part} ${PART[s.part][0]}</b> <span class="sub">${r.i+1} / ${r.sets.length}</span></div><a class="btn quiet small" href="#${r.back}">やめる</a></div>
    <div class="${split||trans?'split':'solo'}" style="padding-top:18px">${split||lis?`<div class="pane stack">${pane}</div>`:''}<div>${main}</div></div></div>`;
    const keep=r.kept===r.i;player.stop();$('#app').innerHTML=html;nav('');if(!keep)scrollTo(0,0);r.kept=r.i;if(lis&&!all&&!keep)this.playAll()},
  qHTML(s,q){const r=this.r,a=r.ans[q.no],g=r.graded[q.no],hide=(s.part<=2)&&!g;
    const stem=s.part===1?'絵の内容を最もよく表す文は？':s.part===2?(g?q.q:'最も適切な応答は？'):s.part===5?q.s:s.part===6?`空所 ${q.no}`:q.q;
    const stemH=s.part===5?esc(stem).replace('___',g?`<span class="blank in">${esc(q.c[q.a])}</span>`:'<span class="blank">&nbsp;</span>'):esc(stem);
    return`<section class="q" id="q${q.no}"><p><span class="no">${q.no}.</span><span${s.part===1||(s.part===2&&!g)||s.part===6?'':' lang="en"'}>${stemH}</span></p>
    <div class="opts" role="group" aria-label="選択肢">${q.c.map((c,i)=>{const cls=g?(i===q.a?' ok':i===a?' ng':''):'';return`<button class="opt${cls}" data-no="${q.no}" data-i="${i}" aria-pressed="${a===i}"${g?' disabled':''}><span class="oval">${L4[i]}</span><span lang="en">${hide?'':esc(c)}</span><em>${g?(i===q.a?'正解':i===a?'あなたの答え':''):''}</em></button>`}).join('')}</div>
    ${g?`<div class="why"><div class="row"><span class="verdict ${a===q.a?'ok':'ng'}">${a===q.a?'正解':'不正解'}</span><span class="tag">${esc(q.t)}</span></div><p>${esc(q.ja)}</p>${q.ev?`<p class="sub">根拠： ${[].concat(q.ev).map(e=>`<q lang="en">${esc(e)}</q>`).join(' ＋ ')} <button class="btn small" data-jump="${q.no}">本文で見る</button></p>`:''}</div>`:''}</section>`},
  async playAll(){const s=this.s,n=AU[s.id]?.length;if(!n)return toast('音声ファイルがありません');const b=$('#pp'),bar=$('.player .track i');b.innerHTML=ICON.stop;b.setAttribute('aria-label','停止');b.dataset.on=1;
    const last=s.lines?s.lines.length-1:n-1;await player.play(s.id,0,last,{on:(k,p)=>{bar.style.width=p*100+'%';$$('.line').forEach((x,i)=>x.classList.toggle('on',i===k))}});
    if(b.isConnected){b.innerHTML=ICON.play;b.setAttribute('aria-label','再生');delete b.dataset.on;$$('.line').forEach(x=>x.classList.remove('on'))}},
  gradeSet(){const r=this.r,s=this.s;for(const q of s.qs)if(!r.graded[q.no]){const ok=r.ans[q.no]===q.a;r.graded[q.no]=1;r.res.push([q.no,ok]);record(q.no,ok)}this.show()},
  next(){const r=this.r;if(++r.i<r.sets.length)this.show();else finish(r)}};

function finish(r){const ok=r.res.filter(x=>x[1]).length,ng=r.res.filter(x=>!x[1]).map(x=>x[0]);
  view(`<div class="wrap page stack solo"><h1>${ok} / ${r.res.length} 問正解</h1><p class="lead">${ng.length?`間違えた問題は「復習」に入りました。2回続けて正解すると外れます。`:'全問正解です。次は時間を意識して解いてみましょう。'}</p>
  ${tagBars(r.res)}<div class="row">${r.again?`<button class="btn main" id="again">続けて解く</button>`:''}<a class="btn" href="#${r.back}">メニューへ</a></div></div>`,r.back);
  if(r.again)$('#again').onclick=r.again}
const qByNo=no=>QS.find(x=>x.q.no===no);
function tagBars(res){const m={};for(const[no,ok]of res){const t=qByNo(no).q.t;(m[t]??=[0,0])[1]++;if(ok)m[t][0]++}
  return`<div>${Object.entries(m).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([t,[a,b]])=>meter(t,a,b)).join('')}</div>`}
const meter=(t,a,b)=>`<div class="meter"><span>${esc(t)}</span><div class="bar${b&&a/b<.6?' low':''}"><i style="width:${pct(a,b)}%"></i></div><span>${b?`${pct(a,b)}%（${a}/${b}）`:'未回答'}</span></div>`;

document.addEventListener('click',e=>{const r=Q.r;if(!r)return;const t=e.target;
  const o=t.closest('.opt');if(o&&r.mode!=='mock'){const no=+o.dataset.no;r.ans[no]=+o.dataset.i;if(Q.s.qs.length===1)Q.gradeSet();else $$(`[data-no="${no}"]`).forEach(x=>x.setAttribute('aria-pressed',x===o));return}
  if(t.closest('#pp')){$('#pp').dataset.on?player.stop():Q.playAll();return}
  const l=t.closest('.line');if(l){const k=+l.dataset.seg;$$('.line').forEach(x=>x.classList.toggle('on',x===l));player.play(Q.s.id,k).then(()=>l.classList.remove('on'));return}
  const j=t.closest('[data-jump]');if(j){const m=$$(`[data-ev="${j.dataset.jump}"]`);if(m[0]){m[0].scrollIntoView({block:'center',behavior:'smooth'});m.forEach(x=>{x.classList.add('flash');setTimeout(()=>x.classList.remove('flash'),1800)})}else toast('他の問題と同じ箇所が根拠です');return}
  if(t.closest('#grade')){const m=Q.s.qs.filter(q=>r.ans[q.no]==null);if(m.length)return toast(`未回答：${m.map(q=>q.no).join('、')}番`);Q.gradeSet();scrollTo({top:0});return}
  if(t.closest('#skip')){Q.gradeSet();return}
  if(t.closest('#next'))Q.next()});
addEventListener('keydown',e=>{const r=Q.r;if(!r||r.mode==='mock'||e.target.matches('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;
  const k='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());
  if(k>=0){const q=Q.s.qs.find(q=>r.ans[q.no]==null)||(Q.s.qs.length===1?Q.s.qs[0]:null);if(q&&!r.graded[q.no])$(`[data-no="${q.no}"][data-i="${k}"]`)?.click()}
  else if(e.key==='Enter'&&!e.target.closest('button,a')){($('#next')||$('#grade'))?.click()}
  else if(e.key===' '&&!e.target.closest('button,a')){const p=$('#pp');if(p){e.preventDefault();p.click()}}});

// 出題の順番：未回答 → 正答率の低いもの → 古いもの
function pick(part,n){const w=s=>{const rs=s.qs.map(q=>store.d.q[q.no]);if(rs.some(r=>!r))return-1e15+SETS.indexOf(s);return Math.min(...rs.map(r=>r.ok/r.n))*1e14+Math.min(...rs.map(r=>r.t))};
  const l=SETS.filter(s=>s.part===part).sort((a,b)=>w(a)-w(b)),o=[];let c=0;for(const s of l){if(c>=n)break;o.push(s.id);c+=s.qs.length}return o}
const partRun=(part,n)=>{const back=PART[part][1]==='L'?'listening':'reading';const f=()=>Q.start({sets:pick(part,n),back,again:f});f()};

// ---------------- 模試 ----------------
const MOCKS={full:{t:'フル模試',d:'200問・約2時間。本番と同じ問題数と時間配分',L:1,R:75},L:{t:'リスニング模試',d:'100問・約40分。音声は1回だけ流れ、止まりません',L:1},R:{t:'リーディング模試',d:'100問・75分',R:75},mini:{t:'ミニ模試',d:'約50問・約25分。実力の目安をつかみたい日に',mini:1,L:1,R:16}};
const Mock={
  start(k){const m=MOCKS[k];let sets=SETS;if(m.mini){const n={1:2,2:6,3:6,4:6,5:10,6:4,7:13};sets=Object.entries(n).flatMap(([p,c])=>pick(+p,c)).map(setById)}
    const l=m.L?sets.filter(s=>s.skill==='L').map(s=>s.id):[],r=m.R?sets.filter(s=>s.skill==='R').map(s=>s.id):[];
    const run=store.d.run={k,l,r,ans:{},phase:l.length?'L':'R',i:0,left:(m.R||0)*60,date:Date.now()};store.save();this.resume()},
  resume(){const run=store.d.run;if(!run)return go('mock');Q.r={mode:'mock',back:'mock'};leave=()=>{clearInterval(this.iv);this.tok=(this.tok||0)+1;Q.r=null;store.save()};nav('');run.phase==='L'?this.listen():this.read()},
  async listen(){const run=store.d.run,tok=this.tok=(this.tok||0)+1;const wait=(s,el)=>new Promise(r=>{const t0=Date.now();const iv=setInterval(()=>{const x=(Date.now()-t0)/1000;if(el?.isConnected)el.style.width=Math.min(100,x/s*100)+'%';if(x>=s||tok!==this.tok){clearInterval(iv);r()}},100)});
    for(;run.i<run.l.length;run.i++){const s=setById(run.l[run.i]);store.save();
      const first=s.qs[0].no;$('#app').innerHTML=`<div class="wrap page"><div class="qhead row between"><div><b>リスニング　Part ${s.part}</b> <span class="sub">${run.i+1} / ${run.l.length}　音声は1回だけ流れます</span></div><button class="btn quiet small" data-quit>中断する</button></div>
      <div class="${s.part===2?'solo':'split'}" style="padding-top:18px">${s.part===2?'':`<div class="pane stack">${s.part===1?scene(s.scene):graphic(s)||`<p class="note">${s.part===3?'会話':'トーク'}を聞いて、${s.qs.length}つの設問に答えてください。<br>流れる前に設問を先読みしましょう。</p>`}</div>`}<div><div class="timer"><span class="sub" id="ph">音声を再生中</span><div class="bar"><i style="width:0"></i></div></div>${s.qs.map(q=>this.q(s,q)).join('')}</div></div></div>`;scrollTo(0,0);
      const bar=$('.timer i'),ph=$('#ph'),on=(k,p)=>{if(bar.isConnected)bar.style.width=p*100+'%'},say=t=>{ph.textContent=t};
      if(!run.started){run.started=1}
      if(s.part>2){say('設問を先読みする時間です');await wait(5,bar);if(tok!==this.tok)return;say('音声を再生中')}
      const n=AU[s.id].length;const lastSeg=s.lines?s.lines.length-1:n-1;await player.play(s.id,0,lastSeg,{rate:1,on});if(tok!==this.tok)return;
      if(s.lines)for(let j=0;j<s.qs.length;j++){$$('.q').forEach((x,i)=>x.classList.toggle('now',i===j));say(`${s.qs[j].no}番の設問`);await player.play(s.id,s.lines.length+j,s.lines.length+j,{rate:1,on});if(tok!==this.tok)return;say(`${s.qs[j].no}番の解答時間`);await wait(8,bar);if(tok!==this.tok)return}
      else{say('解答時間');await wait(5,bar);if(tok!==this.tok)return}}
    if(run.r.length){run.phase='R';run.i=0;store.save();this.read()}else this.done()},
  q(s,q){const run=store.d.run,a=run.ans[q.no],hide=s.part<=2;return`<section class="q" id="q${q.no}"><p><span class="no">${q.no}.</span><span lang="en">${s.part===5?esc(q.s).replace('___','<span class="blank">&nbsp;</span>'):s.part===6?`<span lang="ja">空所 ${q.no}</span>`:hide?'':esc(q.q)}</span></p><div class="opts">${q.c.map((c,i)=>`<button class="opt" data-no="${q.no}" data-i="${i}" aria-pressed="${a===i}"><span class="oval">${L4[i]}</span><span lang="en">${hide?'':esc(c)}</span></button>`).join('')}</div></section>`},
  read(){const run=store.d.run;const pages=[];let p5=[];for(const id of run.r){const s=setById(id);if(s.part===5){p5.push(id);if(p5.length===10){pages.push(p5);p5=[]}}else{if(p5.length){pages.push(p5);p5=[]}pages.push([id])}}if(p5.length)pages.push(p5);
    const draw=()=>{const ss=pages[run.i].map(setById),s=ss[0],docs=s.docs?s.docs.map(d=>docHTML(d,s,()=>false)).join(''):'';
      const nos=run.r.flatMap(id=>setById(id).qs.map(q=>q.no)),un=nos.filter(n=>run.ans[n]==null).length;
      $('#app').innerHTML=`<div class="wrap page"><div class="qhead row between"><div><b>リーディング　Part ${s.part}</b> <span class="sub">${run.i+1} / ${pages.length}ページ　<span id="un">残り${un}問</span></span></div><div class="row"><span class="clock" id="clk" role="timer">${mmss(run.left)}</span><button class="btn quiet small" data-quit>中断する</button></div></div>
      <div class="${docs?'split':'solo'}" style="padding-top:18px">${docs?`<div class="pane">${docs}</div>`:''}<div>${ss.flatMap(s=>s.qs.map(q=>this.q(s,q))).join('')}</div></div>
      <div class="navq"><button class="btn quiet" id="mp"${run.i?'':' disabled'}>前のページ</button>${run.i+1<pages.length?'<button class="btn main" id="mn">次のページ</button>':''}<button class="btn${run.i+1<pages.length?' quiet':' main'}" id="mf">提出して採点</button></div><div id="sure"></div></div>`;scrollTo(0,0);
      $('#mp').onclick=()=>{run.i--;store.save();draw()};$('#mn')&&($('#mn').onclick=()=>{run.i++;store.save();draw()});
      $('#mf').onclick=()=>{const u=nos.filter(n=>run.ans[n]==null).length;$('#sure').innerHTML=`<div class="note row between" style="margin-top:14px"><span>${u?`未回答が${u}問あります。`:''}提出すると解答を変更できません。</span><button class="btn main small" id="mf2">提出する</button></div>`;$('#mf2').onclick=()=>this.done();$('#mf2').focus()}};
    draw();clearInterval(this.iv);let t=Date.now();this.iv=setInterval(()=>{const n=Date.now();run.left-=(n-t)/1000;t=n;const c=$('#clk');if(c){c.textContent=mmss(run.left);c.classList.toggle('hurry',run.left<300)}if(Math.floor(n/1000)%10===0)store.save();if(run.left<=0){toast('時間です');this.done()}},500)},
  done(){clearInterval(this.iv);this.tok++;const run=store.d.run;store.d.run=null;const res=[...run.l,...run.r].flatMap(id=>setById(id).qs.map(q=>{const ok=run.ans[q.no]===q.a;record(q.no,ok);return[q.no,ok,run.ans[q.no]??null]}));
    store.d.mocks.unshift({k:run.k,date:Date.now(),res,used:run.r.length?Math.round(MOCKS[run.k].R*60-Math.max(0,run.left)):0});store.d.mocks.length=Math.min(store.d.mocks.length,30);store.save();leave=null;Q.r=null;go('result-0')}};
document.addEventListener('click',e=>{if(Q.r?.mode!=='mock')return;const o=e.target.closest('.opt');if(o){const run=store.d.run,no=+o.dataset.no;run.ans[no]=+o.dataset.i;$$(`[data-no="${no}"]`).forEach(x=>x.setAttribute('aria-pressed',x===o));const u=$('#un');if(u)u.textContent=`残り${run.r.flatMap(id=>setById(id).qs).filter(q=>run.ans[q.no]==null).length}問`;return}
  if(e.target.closest('[data-quit]')){store.save();go('mock')}});
