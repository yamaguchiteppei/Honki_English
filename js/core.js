// 共通部品：保存、音声再生、ルーティング
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=window.HONKI,AU=window.HONKI_AUDIO||{};
const pad=n=>String(n).padStart(2,'0'),mmss=s=>{s=Math.max(0,Math.ceil(s));return`${Math.floor(s/60)}:${pad(s%60)}`};
const dayKey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const PART={1:['写真描写','L'],2:['応答','L'],3:['会話','L'],4:['説明文','L'],5:['短文穴埋め','R'],6:['長文穴埋め','R'],7:['読解','R']};
const SETS=D.sets,QS=SETS.flatMap(s=>s.qs.map(q=>({q,s})));

const KEY='honki-english-v1';
const store={d:{q:{},cards:{},custom:[],days:{},mocks:[],out:{},exam:'',goal:30,rate:1,run:null},
  load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j)Object.assign(this.d,j)}catch{}},
  save(){try{localStorage.setItem(KEY,JSON.stringify(this.d))}catch{if(!this.warned){this.warned=1;toast('このブラウザーでは記録を保存できません')}}}};
store.load();
const today=()=>store.d.days[dayKey()]??={n:0,sec:0};
// 1問ごとの記録：n=解答数 ok=正解数 last=直近の正誤 st=連続正解 ever=一度でも間違えた
function record(no,ok){const r=store.d.q[no]??={n:0,ok:0,last:0,st:0,ever:0};r.n++;if(ok){r.ok++;r.st++}else{r.st=0;r.ever=1}r.last=ok?1:0;r.t=Date.now();today().n++;store.save()}
const needsReview=no=>{const r=store.d.q[no];return!!r&&r.ever&&r.st<2};
let lastAct=Date.now();['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(!document.hidden&&(Date.now()-lastAct<90000||!player.el.paused)){today().sec+=10;store.save()}},10000);

let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('コピーしました')}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();toast(ok?'コピーしました':'コピーできませんでした')}}

// 音声：1ファイルに複数の文が入り、AU[id] に各文の [開始,終了] 秒がある
const player={el:new Audio(),id:null,cache:{},tok:0,raf:0,
  async load(id){if(this.id===id)return;let u=this.cache[id];
    if(!u){const f=`audio/${id}.mp3`;try{const r=await fetch(f);if(!r.ok)throw 0;u=URL.createObjectURL(await r.blob())}catch{u=f}this.cache[id]=u}
    this.id=id;this.el.src=u;this.el.load();
    await new Promise((res,rej)=>{if(this.el.readyState>=1)return res();this.el.onloadedmetadata=res;this.el.onerror=()=>{this.id=null;rej(new Error('audio'))}})},
  stop(){this.tok++;cancelAnimationFrame(this.raf);this.el.pause()},
  // from〜to 番目の文を再生。最後まで鳴ったら true、途中で止められたら false
  async play(id,from=0,to=from,{rate=store.d.rate,on}={}){this.stop();const t=this.tok;
    try{await this.load(id);if(t!==this.tok)return false;const g=AU[id];this.el.currentTime=g[from][0];this.el.playbackRate=rate;await this.el.play();
      return await new Promise(done=>{let done1=0;const fin=v=>{if(done1)return;done1=1;clearInterval(iv);done(v)};
        const tick=()=>{if(t!==this.tok)return fin(false);const c=this.el.currentTime;
          if(on){let k=from;while(k<to&&c>=g[k+1][0])k++;on(k,(c-g[from][0])/(g[to][1]-g[from][0]))}
          if(c>=g[to][1]||this.el.ended){this.el.pause();return fin(true)}
          if(this.el.paused){fin(false)}};
        const iv=setInterval(tick,50)})}
    catch(e){if(t===this.tok)toast(e.name==='NotAllowedError'?'もう一度再生ボタンを押してください':'音声を再生できませんでした');return false}}};
const ICON={play:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2l13 8-13 8z"/></svg>',stop:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4h12v12H4z"/></svg>'};
const speedUI=()=>`<div class="speed" role="group" aria-label="再生速度">${[.8,1,1.2].map(r=>`<button data-rate="${r}" aria-pressed="${store.d.rate===r}">${r}倍</button>`).join('')}</div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rate]');if(!b)return;store.d.rate=+b.dataset.rate;store.save();player.el.playbackRate=store.d.rate;$$('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.rate===store.d.rate))});

// ルーティング：#name で画面を切り替える。leave は画面を離れるときの後始末
const routes={};let leave=null;
const NAV=[['home','ホーム'],['vocab','単語'],['listening','リスニング'],['reading','リーディング'],['speaking','スピーキング'],['writing','ライティング'],['mock','模試'],['review','復習'],['log','記録']];
function nav(cur){const due=dueCount(),rv=QS.filter(x=>needsReview(x.q.no)).length;
  $('#nav').innerHTML=NAV.map(([h,t])=>`<a href="#${h}"${h===cur?' aria-current="page"':''}>${t}${h==='vocab'&&due?`<i>${due}</i>`:h==='review'&&rv?`<i>${rv}</i>`:''}</a>`).join('');
  $('#nav [aria-current]')?.scrollIntoView({inline:'nearest',block:'nearest'})}
function view(html,cur){player.stop();leave?.();leave=null;$('#app').innerHTML=html;nav(cur);scrollTo(0,0)}
function go(h){if(location.hash==='#'+h)route();else location.hash=h}
function route(){const h=location.hash.slice(1)||'home',m=h.match(/^([a-z]+)(?:-(.+))?$/)||[];(routes[m[1]]||routes.home)(m[2])}
addEventListener('hashchange',route);
// 今いる画面へのリンクを押したときも、最初から描き直す
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===(location.hash||'#home')){e.preventDefault();route()}});
