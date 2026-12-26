// スピーキング・ライティング・ディクテーション
const TYPE={read:'音読',picture:'写真描写',qa:'応答',info:'資料を見て応答',opinion:'意見を述べる',sentence:'写真描写（1文）',email:'メール返信',essay:'意見エッセイ'};
const tok=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean);
const wc=s=>(s.match(/[A-Za-z0-9][A-Za-z0-9’'\-]*/g)||[]).length;
// 最長共通部分列で、お手本のどの語が言えた（書けた）かを調べる
function align(ref,hyp){const a=tok(ref),b=tok(hyp),n=a.length,m=b.length,T=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=a[i]===b[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
  const hit=[];let i=0,j=0;while(i<n){if(j<m&&a[i]===b[j]){hit.push(1);i++;j++}else if(j<m&&T[i][j+1]>T[i+1][j])j++;else{hit.push(0);i++}}return{hit,rate:n?T[0][0]/n:0}}
function alignHTML(ref,hit){let k=0;return ref.split(/(\s+)/).map(w=>{const n=tok(w).length;if(!n)return esc(w);const h=hit.slice(k,k+n);k+=n;return h.every(Boolean)?esc(w):`<span class="miss">${esc(w)}</span>`}).join('')}
const taskDoc=d=>`<article class="doc" lang="en"><h3>${esc(d.title)}</h3><p>${esc(d.place)}</p><div class="scroll"><table>${d.rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</table></div></article>`;
const checks=(type,key)=>{const v=store.d.out[key]?.self||[];return`<section><h3>自己採点</h3><p class="sub">録音や原稿を見直して、できたものにチェックを入れてください。</p><ul class="checks">${D.rubric[type].map((t,i)=>`<li><label><input type="checkbox" data-self="${i}"${v[i]?' checked':''}><span>${esc(t)}</span></label></li>`).join('')}</ul></section>`};
function bindChecks(key){$$('[data-self]').forEach(c=>c.onchange=()=>{const o=store.d.out[key]??={n:0};o.self=$$('[data-self]').map(x=>x.checked);store.save()})}
const doneTag=key=>{const o=store.d.out[key];if(!o?.n)return'';const s=o.self?.filter(Boolean).length;return`<span class="tag">${o.n}回練習${s?`　自己採点 ${s}/${o.self.length}`:''}</span>`};
function aiPrompt(kind,type,task,ans){return`あなたは英語の${kind}指導の専門家です。次の課題に対する私の解答を、日本語で添削してください。

【課題の種類】${TYPE[type]}
【課題】
${task}

【私の解答${kind==='スピーキング'?'（音声認識による文字起こし。認識ミスの可能性あり）':''}】
${ans||'（ここに解答を貼り付け）'}

【お願い】
1. 観点ごとに5段階で評価し、根拠となる私の文を引用してください：${D.rubric[type].join('／')}
2. 文法・語彙の誤りを「元の文 → 直した文 → 理由」の形で挙げてください。
3. 私の言いたいことを変えずに、少しだけ上のレベルに書き直した例を示してください。
4. 次に練習すべき点を1つだけ選んでください。
※公式テストの点数の予想は不要です。`}

// 添削：claude.ai 上で開いたときだけ、その場で Claude に頼める。それ以外では依頼文をコピーする
let sampler=null;try{window.claude?.use?.('sample').then(x=>{sampler=x;$$('[data-aigo]').forEach(b=>b.hidden=!x)}).catch(()=>{})}catch{}
const aiBox=(kind,text)=>`<section><h3>添削</h3>${kind==='スピーキング'?`<label class="f">話した内容（文字起こしの直しや、手入力もできます）<textarea id="aitx" rows="4" lang="en" spellcheck="false">${esc(text)}</textarea></label>`:''}<div class="row" style="margin-top:10px"><button class="btn main" data-aigo${sampler?'':' hidden'}>Claudeに添削してもらう</button><button class="btn quiet" id="aicp">AIに添削を頼む文をコピー</button></div><div id="aiout" aria-live="polite"></div></section>`;
function bindAI(kind,type,task,get){const box=()=>$('#aitx')?$('#aitx').value:get();$('#aicp').onclick=()=>copy(aiPrompt(kind,type,task,box()));
  $('[data-aigo]').onclick=async e=>{const b=e.currentTarget,out=$('#aiout'),t=box().trim();if(!t)return toast('先に話した内容を入力してください');b.disabled=true;out.innerHTML='<p class="note">添削しています…</p>';
    try{const r=await sampler.json(aiPrompt(kind,type,task,t)+`\n\n次の形の JSON だけを返してください。説明は日本語、英文は英語のまま：{"scores":[{"name":"観点","score":1から5の整数,"quote":"私の文からの短い引用","comment":"一言"}],"fixes":[{"before":"","after":"","why":""}],"rewrite":"少し上のレベルの書き直し例","next":"次に練習する点を1つ"}`,{modelTier:'default',cache:false});
      if(!out.isConnected)return;const A=x=>Array.isArray(x)?x:[];
      out.innerHTML=`<div class="stack" style="margin-top:14px"><div>${A(r.scores).map(x=>{const n=Math.max(0,Math.min(5,Number(x.score)||0));return`<div style="padding:9px 0;border-bottom:1px solid var(--rule)"><div class="row between"><b>${esc(x.name)}</b><span aria-label="5段階中${n}" style="color:var(--omr);letter-spacing:2px">${'●'.repeat(n)}${'○'.repeat(5-n)}</span></div><p class="sub">${x.quote?`<q lang="en">${esc(x.quote)}</q>　`:''}${esc(x.comment)}</p></div>`}).join('')}</div>${A(r.fixes).length?`<div><h3>直すところ</h3>${r.fixes.map(x=>`<div style="padding:9px 0"><p lang="en"><span class="miss">${esc(x.before)}</span> → <b>${esc(x.after)}</b></p><p class="sub">${esc(x.why)}</p></div>`).join('')}</div>`:'<p>直すべき誤りは見つかりませんでした。</p>'}<div><h3>書き直し例</h3><p class="model" lang="en">${esc(r.rewrite)}</p></div><p class="note"><b>次の一歩：</b>${esc(r.next)}</p><p class="sub">AIによる添削です。誤りを含むことがあり、公式の採点とは異なります。</p></div>`}
    catch(x){if(out.isConnected)out.innerHTML=`<p class="note">${x?.code==='rate_limited'?'利用が集中しています。しばらくしてからもう一度お試しください。':'添削を受けられませんでした。「AIに添削を頼む文をコピー」を使ってください。'}</p>`}b.disabled=false}}

// ---------------- スピーキング ----------------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const Sp={mic:null,
  menu(){view(`<div class="wrap page stack"><div><h1>スピーキング</h1><p class="lead">本番と同じ準備時間・解答時間で話し、録音を聞き直して自己採点します。録音はこの端末のメモリー内だけで扱い、画面を離れると消えます。</p></div><div class="two">${D.speaking.map((s,si)=>`<section><div class="row between" style="padding-bottom:12px"><h2>セット ${s.set}</h2><button class="btn main small" data-all="${si}">11問を通しで解く</button></div><div class="list">${s.tasks.map((t,i)=>`<div class="item"><div><b>Q${t.no}　${TYPE[t.type]}</b><p class="sub">準備 ${t.prep}秒　解答 ${t.ans}秒　${doneTag(`s${s.set}${t.no}`)}</p></div><a class="btn small" href="#speaking-${s.set}${t.no}">練習する</a></div>`).join('')}</div></section>`).join('')}</div></div>`,'speaking');
    $$('[data-all]').forEach(b=>b.onclick=()=>{this.chain=1;go(`speaking-${D.speaking[b.dataset.all].set}1`)})},
  open(k){const set=D.speaking.find(s=>s.set===k[0]),i=set?.tasks.findIndex(t=>t.no===+k.slice(1)),t=set?.tasks[i];if(!t)return this.menu();this.t=t;this.k='s'+k;this.set=set;this.i=i;
    const doc=t.doc||(t.type==='info'?set.tasks.find(x=>x.doc)?.doc:null),ctx=t.ctx||(t.type==='qa'?set.tasks.find(x=>x.no===5).ctx:'');this.doc=doc;
    const body=t.type==='read'?`<p class="big" lang="en" id="rt">${esc(t.text)}</p>`:t.type==='picture'?scene(t.scene):doc?taskDoc(doc):t.type==='opinion'?`<p class="big" lang="en">${esc(t.q)}</p>`:`<p class="note" lang="en">${esc(ctx)}</p>`;
    view(`<div class="wrap page stack"><div class="row between"><div><h1>Q${t.no}　${TYPE[t.type]}</h1><p class="sub">セット ${set.set}　準備 ${t.prep}秒 → 解答 ${t.ans}秒</p></div><a class="btn quiet" href="#speaking">一覧へ</a></div><div class="split"><div class="stack">${body}${(t.type==='qa'||t.type==='info')?`<p class="big" lang="en" id="qtext">${t.type==='qa'?esc(t.q):''}</p>`:''}</div><div class="stack" id="side"><button class="btn main" id="st">始める</button><details><summary>話す前にコツを見る</summary><ul class="tips">${t.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details><p class="sub">録音にはマイクの許可が必要です。許可しなくても、タイマーとお手本で練習できます。${SR?'文字起こしにはブラウザーの音声認識を使います。Chrome などでは音声が提供元のサーバーに送られます。<br><label class="row" style="margin-top:6px"><input type="checkbox" id="sr" style="width:22px;height:22px"> 文字起こしを使う</label>':'このブラウザーは文字起こしに対応していません。'}</p></div></div></div>`,'speaking');
    const c=$('#sr');if(c){c.checked=store.d.sr===1;c.onchange=()=>{store.d.sr=c.checked?1:0;store.save()}}
    $('#st').onclick=()=>this.run();leave=()=>this.kill();if(this.chain===2)this.run()},
  kill(){this.tk=(this.tk||0)+1;try{this.rec?.state!=='inactive'&&this.rec?.stop()}catch{}try{this.sr?.abort()}catch{}this.mic?.getTracks().forEach(t=>t.stop());this.mic=null;this.ac?.close().catch(()=>{});this.ac=null;if(this.url){URL.revokeObjectURL(this.url);this.url=null}if(!location.hash.startsWith('#speaking-'))this.chain=0},
  count(sec,label,tk){return new Promise(r=>{$('#side').innerHTML=`<div class="timer"><div class="row between"><b>${label}</b><span class="clock" role="timer">${mmss(sec)}</span></div><div class="bar"><i style="width:0"></i></div><button class="btn small" id="sk">${label.startsWith('話')?'話し終えた':'準備できた'}</button></div>`;const t0=Date.now(),end=()=>{clearInterval(iv);r(Math.min(sec,(Date.now()-t0)/1000))};$('#sk').onclick=end;const iv=setInterval(()=>{if(tk!==this.tk){clearInterval(iv);return}const x=(Date.now()-t0)/1000;$('.timer i').style.width=x/sec*100+'%';$('.timer .clock').textContent=mmss(sec-x);if(x>=sec)end()},100)})},
  beep(){try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();g.gain.value=.12;o.frequency.value=880;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.25);o.onended=()=>a.close()}catch{}},
  async run(){const t=this.t,tk=this.tk=(this.tk||0)+1,use=$('#sr')?.checked;if(this.chain)this.chain=2;let ok=true;
    try{this.mic=await navigator.mediaDevices.getUserMedia({audio:true})}catch{ok=false}if(tk!==this.tk)return;
    const seg=AU[this.k];
    if(t.type==='info'&&t.prep>3)await this.count(t.prep,'資料を読む時間',tk);
    if(t.type==='qa'||t.type==='info'){$('#side').innerHTML='<div class="timer"><b>質問を聞いてください</b></div>';const n=t.ctx?1:0;await player.play(this.k,0,n,{rate:1});if(tk!==this.tk)return;if(t.no===10){await player.play(this.k,0,n,{rate:1});if(tk!==this.tk)return}await this.count(3,'準備',tk)}
    else await this.count(t.prep,'準備',tk);
    if(tk!==this.tk)return;this.beep();await new Promise(r=>setTimeout(r,350));
    let chunks=[],text='',lv=[],stopped;
    if(ok){try{this.rec=new MediaRecorder(this.mic);this.rec.ondataavailable=e=>chunks.push(e.data);stopped=new Promise(r=>this.rec.onstop=r);this.rec.start();
        this.ac=new AudioContext();const an=this.ac.createAnalyser();an.fftSize=1024;this.ac.createMediaStreamSource(this.mic).connect(an);const b=new Float32Array(1024);this.lv=setInterval(()=>{an.getFloatTimeDomainData(b);lv.push(Math.sqrt(b.reduce((s,x)=>s+x*x,0)/1024))},100)}catch{ok=false}
      if(use&&SR)try{const s=this.sr=new SR();s.lang='en-US';s.continuous=true;s.interimResults=true;const fin=[];s.onresult=e=>{let it='';for(let i=0;i<e.results.length;i++){if(e.results[i].isFinal)fin[i]=e.results[i][0].transcript;else it+=e.results[i][0].transcript+' '}text=(fin.filter(Boolean).join(' ')+' '+it).trim()};s.onerror=()=>{};s.start()}catch{}}
    const sec=await this.count(t.ans,'話してください',tk);clearInterval(this.lv);if(tk!==this.tk)return;this.beep();
    try{this.sr?.stop()}catch{}if(ok&&this.rec){this.rec.stop();await stopped}if(this.sr)await new Promise(r=>setTimeout(r,700));this.sr=null;this.mic?.getTracks().forEach(x=>x.stop());this.mic=null;if(tk!==this.tk)return;
    if(ok)this.url=URL.createObjectURL(new Blob(chunks,{type:this.rec.mimeType}));const o=store.d.out[this.k]??={n:0};o.n++;today().s=(today().s||0)+1;store.save();this.result(ok,sec,text,lv)},
  result(ok,sec,text,lv){const t=this.t,seg=AU[this.k]||[],last=seg.length-1;let st='',tr='';
    if(ok&&lv.length>5){const s=[...lv].sort((a,b)=>a-b),th=Math.max(.008,s[Math.floor(s.length*.95)]*.18);let run=0,max=0,sp=0,started=0;for(const v of lv){if(v>th){sp++;started=1;run=0}else if(started){run++;max=Math.max(max,run)}}
      st+=`<div><b>${Math.round(sec)}秒</b><span>解答した時間（${t.ans}秒中）</span></div><div><b>${pct(sp,lv.length)}%</b><span>声が出ていた割合</span></div><div><b>${(max/10).toFixed(1)}秒</b><span>最も長い沈黙</span></div>`}
    if(text){const n=wc(text);st+=`<div><b>${n}語</b><span>1分あたり ${Math.round(n/sec*60)}語</span></div>`;if(t.type==='read'){const a=align(t.text,text);st+=`<div><b>${Math.round(a.rate*100)}%</b><span>お手本と一致した語</span></div>`;$('#rt').innerHTML=alignHTML(t.text,a.hit)}
      else{const f=(text.match(/\b(um+|uh+|er+|ah+|like|you know)\b/gi)||[]).length;if(f)st+=`<div><b>${f}回</b><span>um / like などのつなぎ</span></div>`}
      tr=`<section><h3>文字起こし</h3><p lang="en">${esc(text)}</p><p class="sub">${t.type==='read'?'左の英文の波線は、認識されなかった語です。発音か音声認識の誤りの可能性があります。':'音声認識の結果なので、誤りを含むことがあります。'}</p></section>`}
    if(t.type==='qa'||t.type==='info')$('#qtext').textContent=t.q;
    const task=[t.type==='qa'||t.type==='info'?this.t.ctx:'',t.text||t.q||'',this.doc&&t.type==='info'?`資料：${this.doc.title} / ${this.doc.place} / ${this.doc.rows.map(r=>r.join(' ')).join(' / ')}`:'',t.type==='picture'?`イラスト：${scene(t.scene,true).match(/aria-label="(.*?)"/)[1]}`:''].filter(Boolean).join('\n');
    const nx=this.set.tasks[this.i+1];
    $('#side').innerHTML=`${ok?`<section><h3>あなたの録音</h3><audio controls src="${this.url}" style="width:100%"></audio></section>`:'<p class="note">マイクを使えなかったため、録音はありません。ブラウザーのマイク設定を確認してください（Claudeのアプリ内では使えないことがあります。その場合はブラウザーで開いてください）。</p>'}${st?`<div class="stats">${st}</div>`:''}${tr}
    <section><h3>お手本</h3><div class="row" style="padding:6px 0 10px"><button class="btn small" id="md">お手本を聞く</button>${speedUI()}</div>${t.model?`<p class="model" lang="en">${esc(t.model)}</p>`:''}<ul class="tips" style="margin-top:10px">${t.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>${checks(t.type,this.k)}${aiBox('スピーキング',text)}
    <div class="row">${nx?`<a class="btn main" href="#speaking-${this.set.set}${nx.no}">次の問題へ</a>`:''}<button class="btn" id="re">もう一度話す</button></div>`;
    bindChecks(this.k);$('#md').onclick=()=>player.play(this.k,last,last);$('#re').onclick=()=>{const c=this.chain;this.kill();this.chain=c?1:0;this.open(this.k.slice(1));$('#st')?.focus()};bindAI('スピーキング',t.type,task,()=>text);nav('speaking')}};
routes.speaking=k=>k?Sp.open(k):Sp.menu();

// ---------------- ライティング ----------------
const KW=w=>w==='look at'?/\blook(s|ed|ing)?\s+at\b/i:w==='so that'?/\bso that\b/i:/^(to|if|because|while)$/.test(w)?new RegExp(`\\b${w}\\b`,'i'):new RegExp(`\\b${w}(s|es|ed|ing|ers?)?\\b`,'i');
const LINK=['first','second','third','also','however','for example','for instance','therefore','as a result','in addition','moreover','furthermore','on the other hand','in contrast','because of this','for these reasons','in conclusion','finally','unfortunately','although','while'];
function mech(t,s){const x=s.trim(),n=wc(x),o=[],sen=x.split(/(?<=[.!?])\s+/).filter(a=>/[a-z]/i.test(a)),pr=x.split(/\n\s*\n/).filter(a=>a.trim()),add=(ok,m)=>o.push([ok,m]);
  if(t.type==='sentence'){for(const w of t.words)add(KW(w).test(x),`「${w}」${KW(w).test(x)?'を使えています':'が見つかりません（語形の変化は自動判定できないことがあります）'}`);add(sen.length===1,sen.length===1?'1文で書けています':`${sen.length}文になっています。1文にまとめましょう`);add(/^[A-Z"“]/.test(x)&&/[.!?]["”]?$/.test(x),'大文字で始め、ピリオドで終える')}
  if(t.type==='email'){add(/^(dear|hello|hi|to)\b/i.test(x),'宛名で始める');add(/(sincerely|regards|best wishes|yours|thank you)[,.]?\s*\n?.{0,80}$/is.test(x),'結びのあいさつと署名で終える');add(n>=70,`${n}語（お手本は約${Math.round(wc(t.model)/10)*10}語）`);add(pr.length>=3,`段落 ${pr.length}つ（3つ以上あると読みやすい）`);if(t.need.some(a=>a.includes('質問')))add(/\?/.test(x),'質問文（?）が含まれている')}
  if(t.type==='essay'){add(n>=t.goal,`${n}語（目安は${t.goal}語以上）`);add(pr.length>=4,`段落 ${pr.length}つ（導入・理由2つ・結論で4つ以上）`);const l=LINK.filter(w=>new RegExp(`\\b${w}\\b`,'i').test(x));add(l.length>=5,`つなぎ言葉 ${l.length}種類${l.length?`：${l.join(', ')}`:''}`);const av=n/(sen.length||1);add(av>=10&&av<=24,`1文の長さは平均${av.toFixed(1)}語（10〜24語が読みやすい目安）`)}
  if(t.type!=='sentence'&&sen.length>2){const st=sen.map(a=>tok(a)[0]),r=st.filter((a,i)=>i>1&&a===st[i-1]&&a===st[i-2]);add(!r.length,r.length?`「${r[0]}」で始まる文が3つ以上続いています`:'同じ語で始まる文が3つ以上続いていない')}
  const i=x.match(/(^|\s)i(\s|'|’)/);if(i)add(false,'「I」が小文字になっている箇所があります');const dbl=x.match(/\b(\w+)\s+\1\b/i);if(dbl&&!/^(that|had)$/i.test(dbl[1]))add(false,`「${dbl[0]}」と同じ語が重なっています`);return o}
const Wr={
  menu(){view(`<div class="wrap page stack"><div><h1>ライティング</h1><p class="lead">書いたあとに、語数や構成の機械チェック、お手本との比較、自己採点ができます。下書きは自動で保存されます。</p></div><div class="two">${D.writing.map((s,si)=>`<section><div class="row between" style="padding-bottom:12px"><h2>セット ${s.set}</h2></div><div class="list">${s.tasks.map(t=>`<div class="item"><div><b>Q${t.no}　${TYPE[t.type]}</b><p class="sub">${t.words?`<span lang="en">${esc(t.words.join(' / '))}</span>`:t.type==='email'?`<span lang="en">${esc(t.mail.subject)}</span>　10分`:'30分・300語以上が目安'}　${doneTag(`w${s.set}${t.no}`)}</p></div><a class="btn small" href="#writing-${s.set}${t.no}">書く</a></div>`).join('')}</div></section>`).join('')}</div><p class="sub">Q1〜5は、本番では5問をまとめて解きます。1問あたり1分半ほどで書けるようにしておくと余裕が出ます。</p></div>`,'writing')},
  open(k){const s=D.writing.find(s=>s.set===k[0]),i=s?.tasks.findIndex(t=>t.no===+k.slice(1)),t=s?.tasks[i];if(!t)return this.menu();const key='w'+k,lim=(t.min||1.5)*60,o=store.d.out[key]||{},nx=s.tasks[i+1];
    const left=t.type==='sentence'?`${scene(t.scene)}<p class="big" lang="en" style="text-align:center"><b>${esc(t.words.join('　/　'))}</b></p>`:t.type==='email'?`<article class="doc" lang="en"><dl><dt>From:</dt><dd>${esc(t.mail.from)}</dd><dt>To:</dt><dd>${esc(t.mail.to)}</dd><dt>Subject:</dt><dd>${esc(t.mail.subject)}</dd></dl><p>${esc(t.mail.body)}</p></article><p lang="en"><b>${esc(t.dir)}</b></p>`:`<p class="big" lang="en">${esc(t.q)}</p><details><summary>構成のヒント</summary><ul class="tips">${t.outline.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
    view(`<div class="wrap page stack"><div class="row between"><div><h1>Q${t.no}　${TYPE[t.type]}</h1><p class="sub">セット ${s.set}　${t.type==='sentence'?'2つの語（句）を両方使い、絵に合う文を1つ書く':`制限時間 ${t.min}分`}</p></div><a class="btn quiet" href="#writing">一覧へ</a></div><div class="split"><div class="stack">${left}</div><div class="stack"><div class="row between"><span class="clock" id="wt" role="timer">${mmss(lim)}</span><span id="wn" class="sub"></span></div><textarea id="wx" lang="en" rows="${t.type==='sentence'?3:t.type==='email'?14:20}" spellcheck="false" aria-label="解答">${esc(o.draft||'')}</textarea><div class="row"><button class="btn main" id="wg">見直す</button><button class="btn quiet" id="wc">書き直す</button></div><div class="stack" id="wr"></div></div></div></div>`,'writing');
    const x=$('#wx'),cnt=()=>$('#wn').textContent=`${wc(x.value)}語`;let t0=0,iv;cnt();
    const start=()=>{if(t0)return;t0=Date.now();iv=setInterval(()=>{const r=lim-(Date.now()-t0)/1000,c=$('#wt');if(!c)return clearInterval(iv);c.textContent=r>=0?mmss(r):`+${mmss(-r)}`;c.classList.toggle('hurry',r<60)},500)};
    x.oninput=()=>{start();cnt();(store.d.out[key]??={n:0}).draft=x.value;store.save()};leave=()=>clearInterval(iv);
    $('#wc').onclick=()=>{x.value='';clearInterval(iv);t0=0;$('#wt').textContent=mmss(lim);if(store.d.out[key])store.d.out[key].draft='';store.save();cnt();$('#wr').innerHTML='';x.focus()};
    $('#wg').onclick=()=>{if(!wc(x.value))return toast('先に解答を書いてください');clearInterval(iv);const q=store.d.out[key]??={n:0};q.n++;q.draft=x.value;today().s=(today().s||0)+1;store.save();
      const task=t.type==='sentence'?`イラスト：${scene(t.scene,true).match(/aria-label="(.*?)"/)[1]}\n使う語句：${t.words.join(' / ')}（1文で書く）`:t.type==='email'?`${t.mail.body}\n\n指示：${t.dir}`:t.q;
      $('#wr').innerHTML=`<section><h3>機械チェック</h3><p class="sub">形式だけを確かめるもので、内容の採点ではありません。</p><ul class="mc" style="margin-top:8px">${mech(t,x.value).map(([a,m])=>`<li class="${a?'y':'n'}"><span>${esc(m)}</span></li>`).join('')}</ul></section>${t.need?`<p class="note">指示された内容：${t.need.map(esc).join('、')}。すべて入っているか確かめましょう。</p>`:''}<section><h3>お手本</h3>${Array.isArray(t.model)?t.model.map(m=>`<p class="model" lang="en">${esc(m)}</p>`).join(''):`<p class="model" lang="en">${esc(t.model)}</p><p class="sub" style="margin-top:6px">${wc(t.model)}語</p>`}</section>${checks(t.type,key)}${aiBox('ライティング','')}<div class="row">${nx?`<a class="btn main" href="#writing-${s.set}${nx.no}">次の問題へ</a>`:''}</div>`;
      bindChecks(key);bindAI('ライティング',t.type,task,()=>x.value);$('#wr').scrollIntoView({behavior:'smooth'})}}};
routes.writing=k=>k?Wr.open(k):Wr.menu();

// ---------------- ディクテーション ----------------
function dictation(){const pool=SETS.filter(s=>s.part===2||s.part===4||s.part===3).flatMap(s=>s.part===2?[[s.id,0,s.qs[0].q]]:s.lines.map((l,i)=>[s.id,i,l[1]])).filter(x=>{const n=wc(x[2]);return n>=5&&n<=16&&AU[x[0]]});let i=0,sum=0;const list=pool.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).slice(0,8).map(x=>x[1]);
  view('<div class="wrap page"><div class="stack solo" id="dc" style="margin:auto"></div></div>','listening');
  const draw=()=>{const x=list[i];if(!x){$('#dc').innerHTML=`<h1>平均 ${Math.round(sum/list.length*100)}%</h1><p class="lead">聞き取れなかった語は、知らない語か、弱く発音された語（a, to, have など）のどちらかです。弱い音は、文を重ねて発音すると聞こえるようになります。</p><div class="row"><button class="btn main" id="dg">もう一度</button><a class="btn" href="#listening">メニューへ</a></div>`;$('#dg').onclick=dictation;return}
    $('#dc').innerHTML=`<div class="row between"><div><h1>ディクテーション</h1><p class="sub">${i+1} / ${list.length}　聞こえたとおりに書いてください</p></div><a class="btn quiet small" href="#listening">やめる</a></div><div class="player"><button class="icon" id="dp" aria-label="再生">${ICON.play}</button><div class="track"><i></i></div>${speedUI()}</div><form id="df" class="stack"><textarea id="dx" rows="3" lang="en" spellcheck="false" autocapitalize="off" aria-label="聞き取った文"></textarea><button class="btn main">答え合わせ</button></form><div id="dr"></div>`;
    const p=()=>player.play(x[0],x[1],x[1],{on:(k,q)=>$('#dc .track i').style.width=q*100+'%'});$('#dp').onclick=p;p();$('#dx').focus({preventScroll:true});$('#dx').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#df').requestSubmit()}};
    $('#df').onsubmit=e=>{e.preventDefault();const a=align(x[2],$('#dx').value);sum+=a.rate;today().n++;store.save();$('#df').querySelector('button').remove();$('#dr').innerHTML=`<div class="why"><span class="verdict">${Math.round(a.rate*100)}% 聞き取れました</span><p class="big" lang="en">${alignHTML(x[2],a.hit)}</p><p class="sub">波線が、書けなかった語です。数字は算用数字（25 など）で書いた場合に一致します。</p></div><div class="row" style="margin-top:14px"><button class="btn main" id="dn">次の文へ</button><button class="btn" id="da">もう一度聞く</button></div>`;$('#da').onclick=p;$('#dn').onclick=()=>{i++;draw()};$('#dn').focus();p()}};draw()}
routes.dictation=dictation;
