/* Story player — Layer 2 for any prototype that defines window.PROTO (see an initiative's app/adapter.js).
   Shared by every initiative and product; each initiative keeps a vendored copy in its player/ folder.

   Reads:  window.STORY_FILES   list of story ids, from stories/manifest.js
           stories/<id>.js       each calls STORY({...}); format in player/STORY-FORMAT.md
   Deep links (in the hash, after the route):  #overview?story=B1&step=2   #overview?story=B1&scenario=empty-group
   Scenarios reload the page so data setups never stack. Steps never reload. */
(()=>{
const STATUS={design:['Design','#B54708','#FFFAEB'],ready:['Ready for dev','#175CD3','#EFF8FF'],shipped:['Shipped','#027A48','#ECFDF3']};
const KIND={happy:'Happy path',alternative:'Alternative path',edge:'Edge case',empty:'Empty state',error:'Error state',role:'Role / permission',config:'Configuration'};
const DEC={designed:['Designed','#027A48','#ECFDF3'],rule:['Rule','#175CD3','#EFF8FF'],open:['Open question','#B42318','#FEF3F2']};
const stories=[];window.STORY=s=>stories.push(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const chip=([l,c,bg])=>`<span class="sp-chip" style="color:${c};background:${bg}">${esc(l)}</span>`;
const P=()=>window.PROTO;

/* ---- deep-link params live in the hash after '?' ---- */
function params(){const q=new URLSearchParams((location.hash.split('?')[1]||'')+'&'+location.search.slice(1));return Object.fromEntries(q)}
function setParams(o,{reload=false}={}){const route=location.hash.slice(1).split('?')[0]||P().route();const q=new URLSearchParams();
  Object.entries(o).forEach(([k,v])=>v!=null&&v!==''&&q.set(k,v));const h='#'+route+(q.toString()?'?'+q:'');
  if(reload){location.hash=h;location.reload()}else history.replaceState(null,'',h)}

/* ---- load story files ---- */
function load(){const ids=window.STORY_FILES||[];let n=0;return new Promise(res=>{if(!ids.length)return res();
  ids.forEach(id=>{const s=document.createElement('script');s.src=`stories/${id}.js`;s.onload=s.onerror=()=>{if(++n===ids.length)res()};document.body.appendChild(s)})}).then(()=>stories.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id)))}

/* ---- apply a step or scenario: route, state, clicks, then spotlight ---- */
let lastTarget={selector:null,found:null};
async function apply(x){const pr=P();
  if(x.route&&x.route!==pr.route()){const q=location.hash.split('?')[1];location.hash=x.route+(q?'?'+q:'');await sleep(80)}
  pr.close();
  if(x.state)Object.entries(x.state).forEach(([k,v])=>{pr.state()[k]=JSON.parse(JSON.stringify(v))});
  pr.refresh();await sleep(60);
  for(const sel of x.click||[]){const el=document.querySelector(sel);if(el){el.click();await sleep(140)}else{lastTarget={selector:sel,found:false};spot(null);return}}
  await sleep(60);const t=x.target?document.querySelector(x.target):null;lastTarget={selector:x.target||null,found:x.target?!!t:null};
  if(t)t.scrollIntoView({block:'nearest',inline:'nearest'});await sleep(40);spot(t)}
function spot(el){const s=document.getElementById('sp-spot');if(!el){s.style.display='none';return}
  const r=el.getBoundingClientRect();Object.assign(s.style,{display:'block',left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'})}
addEventListener('resize',()=>{if(lastTarget.found)spot(document.querySelector(lastTarget.selector))});

/* ---- UI ---- */
let root,cur=null,tab='walk',step=0,scen=null;
function mount(){root=document.createElement('div');root.id='sp-root';
  root.innerHTML=`<div id="sp-spot"></div><button id="sp-launch" data-sp="open"></button><aside id="sp-panel"></aside>`;
  document.body.appendChild(root);
  /* clicks inside the player must not reach the prototype's own document handlers */
  root.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-sp]');if(b)act(b.dataset.sp,b.dataset.v)});
  root.querySelector('#sp-launch').textContent=`Stories · ${stories.length}`;
  addEventListener('keydown',e=>{if(!document.body.classList.contains('sp-on')||!cur||tab!=='walk'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    if(e.key==='ArrowRight')act('next');if(e.key==='ArrowLeft')act('prev')})}
function open(on){document.body.classList.toggle('sp-on',on);(P().dock||[]).forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.style.right=on?'400px':''));if(!on){spot(null);setParams({})}}
function act(a,v){
  if(a==='open'){open(true);draw()}
  if(a==='close'){open(false);cur=null}
  if(a==='list'){cur=null;scen=null;setParams({});spot(null);draw()}
  if(a==='story')pick(v)
  if(a==='tab'){tab=v;draw()}
  if(a==='next'||a==='prev'||a==='step'){if(scen){scen=null;setParams({story:cur.id,step}, {reload:true});return}
    const n=a==='step'?+v:step+(a==='next'?1:-1);if(n<0||n>=cur.steps.length)return;step=n;setParams({story:cur.id,step});draw();apply(cur.steps[step])}
  if(a==='scen'){setParams({story:cur.id,scenario:v},{reload:true})}
  if(a==='restart'){setParams({story:cur.id,step:0},{reload:true})}}
function pick(id,{st=0,sc=null}={}){cur=stories.find(s=>s.id===id);if(!cur)return draw();step=st;scen=sc?(cur.scenarios||[]).find(x=>x.id===sc):null;tab=scen?'scen':'walk';
  setParams({story:id,...(scen?{scenario:scen.id}:{step})});draw();
  if(scen){const f=scen.setup&&P().setups[scen.setup];if(f)f();apply(scen)}else if(cur.steps?.length)apply(cur.steps[step]);else spot(null)}

function draw(){const el=root.querySelector('#sp-panel');
  if(!cur){const by=k=>stories.filter(s=>s.status===k);
    el.innerHTML=`<header class="sp-hd"><div><b>Stories</b><div class="sp-mut">${esc(P().name)} · ${stories.length} stories</div></div><button data-sp="close" title="Close">✕</button></header>
    <div class="sp-body">${Object.keys(STATUS).map(k=>by(k).length?`<div class="sp-cap">${STATUS[k][0]} · ${by(k).length}</div>`+by(k).map(s=>`<button class="sp-row" data-sp="story" data-v="${esc(s.id)}"><span class="sp-id">${esc(s.id)}</span><span class="sp-grow">${esc(s.title)}${s.steps?.length?'':'<small class="sp-mut"> · not specified yet</small>'}${s.depends?.length?`<small class="sp-mut" style="display:block">needs ${s.depends.map(esc).join(', ')}</small>`:''}</span></button>`).join(''):'').join('')}</div>`;return}
  const s=cur,q=(s.questions||[]).filter(x=>!x.resolved),blocking=q.filter(x=>x.blocks!==false);
  const tabs=[['walk','Walkthrough'],['scen',`Scenarios · ${(s.scenarios||[]).length}`],['rules','Rules & AC'],['q',`Questions · ${q.length}`],['why','Why']];
  let body='';
  if(tab==='walk'){const t=s.steps||[];body=t.length?`<ol class="sp-steps">${t.map((x,i)=>`<li class="${i===step&&!scen?'on':''}"><button data-sp="step" data-v="${i}"><b>${esc(x.title)}</b>${i===step&&!scen?`<div class="sp-txt">${esc(x.body)}</div>`:''}</button></li>`).join('')}</ol>
     <div class="sp-nav"><button data-sp="prev" ${step===0?'disabled':''}>← Back</button><span class="sp-mut">${step+1} of ${t.length}</span><button class="sp-pri" data-sp="next" ${step===t.length-1?'disabled':''}>Next →</button></div>`
    :`<div class="sp-empty">Not specified yet. Run the story spec step to add the walkthrough, scenarios and rules.</div>${(s.changes||[]).length?`<div class="sp-cap">Changes in this story</div><ul class="sp-list">${s.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}`}
  if(tab==='scen'){const L=s.scenarios||[];body=scen?`<div class="sp-now"><div class="sp-cap" style="margin:0 0 4px">Now showing</div><b>${esc(scen.name)}</b> ${chip(DEC[scen.decision])}<div class="sp-txt">${esc(scen.note)}</div><button data-sp="restart" class="sp-link">Back to the walkthrough</button></div>`:'';
    body+=L.length?Object.keys(KIND).filter(k=>L.some(x=>x.kind===k)).map(k=>`<div class="sp-cap">${KIND[k]}</div>`+L.filter(x=>x.kind===k).map(x=>`<button class="sp-row ${scen&&scen.id===x.id?'on':''}" data-sp="scen" data-v="${esc(x.id)}"><span class="sp-grow"><b>${esc(x.name)}</b><small class="sp-mut" style="display:block">${esc(x.note)}</small></span>${chip(DEC[x.decision])}</button>`).join('')).join(''):'<div class="sp-empty">No scenarios yet.</div>'}
  if(tab==='rules')body=`<div class="sp-cap">Rules</div><ul class="sp-list">${(s.rules||[]).map(r=>`<li>${esc(r)}</li>`).join('')||'<li class="sp-mut">None yet</li>'}</ul>
    <div class="sp-cap">Acceptance criteria</div>${(s.acceptance||[]).map((a,i)=>`<div class="sp-ac"><b>AC${i+1}</b> <span class="sp-mut">Given</span> ${esc(a.given)} <span class="sp-mut">when</span> ${esc(a.when)} <span class="sp-mut">then</span> ${esc(a.then)}</div>`).join('')||'<div class="sp-mut">None yet</div>'}`;
  if(tab==='q')body=q.length?q.map(x=>`<div class="sp-q"><b>${esc(x.q)}</b>${x.proposal?`<div class="sp-txt"><span class="sp-mut">Proposal:</span> ${esc(x.proposal)}</div>`:''}<div class="sp-mut">Owner: ${esc(x.owner||'—')}${x.blocks===false?' · does not block':' · blocks ready for dev'}</div></div>`).join(''):'<div class="sp-empty">No open questions.</div>';
  if(tab==='why')body=`${(s.why||[]).map(w=>`<div class="sp-q"><div class="sp-mut">${esc(w.date)} · ${esc(w.source)}</div>${esc(w.note)}</div>`).join('')}<div class="sp-cap">Version history</div>${(s.history||[]).map(h=>`<div class="sp-hist"><b>${esc(h.version)}</b> <span class="sp-mut">${esc(h.date)}</span><div>${esc(h.change)}</div><div class="sp-mut">Why: ${esc(h.why)}</div></div>`).join('')||'<div class="sp-mut">No versions recorded yet</div>'}`;
  el.innerHTML=`<header class="sp-hd"><button data-sp="list" title="All stories">☰</button><div class="sp-grow"><div><span class="sp-id">${esc(s.id)}</span> ${chip(STATUS[s.status]||STATUS.design)}</div><b>${esc(s.title)}</b></div><button data-sp="close" title="Close">✕</button></header>
   <div class="sp-sum">${esc(s.summary||'')}${s.depends?.length?`<div class="sp-mut" style="margin-top:6px">Needs: ${s.depends.map(esc).join(', ')}</div>`:''}${s.status==='design'&&blocking.length?`<div class="sp-warn">${blocking.length} open question${blocking.length>1?'s':''} must be settled before ready for dev</div>`:''}</div>
   <nav class="sp-tabs">${tabs.map(([k,l])=>`<button class="${tab===k?'on':''}" data-sp="tab" data-v="${k}">${l}</button>`).join('')}</nav><div class="sp-body">${body}</div>`}

/* ---- checks used by tools/check_prototype.py ---- */
window.StoryPlayer={
  stories,lastTarget:()=>lastTarget,
  async audit(){const out=[];for(const s of stories){const issues=[];for(let i=0;i<(s.steps||[]).length;i++){await apply(s.steps[i]);if(lastTarget.found===false)issues.push(`step ${i+1} "${s.steps[i].title}": ${lastTarget.selector} not found`)}
    for(const x of s.scenarios||[])if(x.setup&&!P().setups[x.setup])issues.push(`scenario "${x.id}": setup "${x.setup}" missing from adapter`);
    if(s.status!=='design'&&(s.questions||[]).some(x=>!x.resolved&&x.blocks!==false))issues.push(`status is ${s.status} but blocking questions are open`);
    out.push({id:s.id,steps:(s.steps||[]).length,scenarios:(s.scenarios||[]).length,issues,links:(s.scenarios||[]).map(x=>`${x.route||'overview'}?story=${s.id}&scenario=${x.id}`)})}
    P().close();spot(null);return out}};

load().then(()=>{mount();const p=params();if(p.story){open(true);pick(p.story,{st:+(p.step||0),sc:p.scenario})}});
})();
