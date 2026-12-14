/* Story player — Layer 2 for any prototype that defines window.PROTO (see an initiative's app/adapter.js).
   Shared by every initiative and product; each initiative keeps a vendored copy in its player/ folder.

   Reads:  window.STORY_FILES   list of story ids, from stories/manifest.js
           stories/<id>.js       each calls STORY({...}); format in player/STORY-FORMAT.md
   Deep links are plain hash names, because a claude.ai artifact link passes nothing else into the page:
     #story-b1   #story-b1--step-3   #story-b1--empty-group   #story-g2-1   (story id lower-cased, other characters → '-')
   In a Claude Design canvas the hash belongs to the canvas, so a story artboard mounts the prototype with a
   story prop and the adapter sets PROTO.startStory; that artboard's #play- link is the deep link.
   Scenarios reload the page so data setups never stack. Steps never reload. */
(()=>{
const SELF=(document.currentScript&&document.currentScript.src)||document.baseURI;
const STATUS={design:['Design','#B54708','#FFFAEB'],ready:['Ready for dev','#175CD3','#EFF8FF'],shipped:['Shipped','#027A48','#ECFDF3']};
const KIND={happy:'Happy path',alternative:'Alternative path',edge:'Edge case',empty:'Empty state',error:'Error state',role:'Role / permission',config:'Configuration'};
const DEC={designed:['Designed','#027A48','#ECFDF3'],rule:['Rule','#175CD3','#EFF8FF'],open:['Open question','#B42318','#FEF3F2']};
const stories=[];window.STORY=s=>stories.push(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const chip=([l,c,bg])=>`<span class="sp-chip" style="color:${c};background:${bg}">${esc(l)}</span>`;
const P=()=>window.PROTO;

/* ---- deep links ---- */
const slug=id=>String(id).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const link=(id,rest)=>'story-'+slug(id)+(rest?'--'+rest:'');
function parse(h){let m=null;try{m=/^#story-([a-z0-9-]+?)(?:--([a-z0-9-]+))?$/i.exec(h??location.hash)}catch(e){}if(!m)return null;
  const s=stories.find(x=>slug(x.id)===m[1].toLowerCase());if(!s)return null;const r=m[2]||'';const st=/^step-(\d+)$/.exec(r);
  return {id:s.id,st:st?Math.max(0,+st[1]-1):0,sc:st?null:(r||null)}}
/* With PROTO.reset (Design canvases, where an artboard can't reload) scenarios switch in place; otherwise the page reloads */
function jump(h){const p=P().reset?parse('#'+h):null;if(p){P().reset();pick(p.id,{st:p.st,sc:p.sc});return}location.hash=h;location.reload()}

/* ---- load story files ---- */
function waitProto(){const t0=Date.now();return new Promise(r=>{(function w(){if(window.PROTO&&PROTO.ready!==false&&document.body)return r(true);if(Date.now()-t0>10000)return r(false);setTimeout(w,60)})()})}
function load(){const pr=P(),base=new URL(pr.storyBase||'stories/',pr.storyBaseFrom==='player'?SELF:document.baseURI).href;const go=ids=>{let n=0;return new Promise(res=>{if(!ids.length)return res();
  ids.forEach(id=>{const s=document.createElement('script');s.src=`${base}${id}.js`;s.onload=s.onerror=()=>{if(++n===ids.length)res()};document.body.appendChild(s)})}).then(()=>stories.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id)))};
  if(stories.length)return Promise.resolve(); /* story files already included as <script> tags (Design canvases) */
  if(window.STORY_FILES)return go(window.STORY_FILES);
  return new Promise(res=>{const m=document.createElement('script');m.src=base+'manifest.js';m.onload=()=>go(window.STORY_FILES||[]).then(res);m.onerror=()=>res();document.body.appendChild(m)})}

/* ---- apply a step or scenario: route, state, clicks, then spotlight ---- */
let lastTarget={selector:null,found:null};
async function apply(x){const pr=P();
  try{if(/^#story-/.test(location.hash))history.replaceState(null,'','#'+(x.route||pr.route()))}catch(e){}
  if(x.route&&x.route!==pr.route()){if(pr.go)pr.go(x.route);else location.hash=x.route;await sleep(80)}
  pr.close();
  if(x.state)Object.entries(x.state).forEach(([k,v])=>{pr.state()[k]=JSON.parse(JSON.stringify(v))});
  pr.refresh();await sleep(60);
  for(const sel of x.click||[]){const el=document.querySelector(sel);if(el){el.click();await sleep(140)}else{lastTarget={selector:sel,found:false};spot(null);return}}
  await sleep(60);const t=findT(x.target);lastTarget={selector:x.target||null,found:x.target?!!t:null};
  if(t)t[0].scrollIntoView({block:'nearest',inline:'nearest'});await sleep(40);spot(t)}
/* target: a selector (its first match) or an array of selectors (all their matches, as one box) */
function findT(sel){if(!sel)return null;const L=Array.isArray(sel)?sel.flatMap(q=>[...document.querySelectorAll(q)]):[document.querySelector(sel)].filter(Boolean);return L.length?L:null}
function spot(els){const s=document.getElementById('sp-spot');if(!els){s.style.display='none';return}
  const R=els.map(e=>e.getBoundingClientRect()).filter(b=>b.width||b.height);if(!R.length){s.style.display='none';return}
  const r={left:Math.min(...R.map(b=>b.left)),top:Math.min(...R.map(b=>b.top)),right:Math.max(...R.map(b=>b.right)),bottom:Math.max(...R.map(b=>b.bottom))};
  Object.assign(s.style,{display:'block',left:r.left-6+'px',top:r.top-6+'px',width:r.right-r.left+12+'px',height:r.bottom-r.top+12+'px'});side(r)}
/* The panel floats over the prototype and never resizes it. It moves to the corner that hides the least of the highlight, sparing its start. */
function side(r){const p=document.getElementById('sp-panel');if(!p)return;const W=innerWidth,H=innerHeight,pw=p.offsetWidth,ph=p.offsetHeight,m=12;
  const ov=(x,y,L,R)=>Math.max(0,Math.min(x+pw,R)-Math.max(x,L))*Math.max(0,Math.min(y+ph,r.bottom+6)-Math.max(y,r.top-6));
  /* covering where the highlight starts (its labels) costs more than covering its trailing end */
  const area=(x,y)=>ov(x,y,r.left-6,r.right+6)+4*ov(x,y,r.left-6,Math.min(r.right+6,r.left+160));
  const C=[['',m,m],['sp-left',W-pw-m,m],['sp-bot',m,H-ph-m],['sp-left sp-bot',W-pw-m,H-ph-m]].map(([c,fromR,y])=>({c,a:area(W-fromR-pw,y)}));
  const best=C.reduce((b,x)=>x.a<b.a?x:b);document.body.classList.remove('sp-left','sp-bot');best.c.split(' ').filter(Boolean).forEach(c=>document.body.classList.add(c))}
addEventListener('resize',()=>{if(lastTarget.found)spot(findT(lastTarget.selector))});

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
function open(on){document.body.classList.toggle('sp-on',on);if(!on){spot(null);document.body.classList.remove('sp-min','sp-left','sp-bot')}}
/* Accepting a proposal. A typed canvas has no shared store a page can write, so an acceptance is kept in this browser
   and copied as a line to paste into the chat; Claude then applies it to the story file, the canvas and the ticket. */
const ASK='sp-accepted';let note='';
const acc=(()=>{try{return JSON.parse(localStorage.getItem(ASK)||'{}')}catch(e){return {}}})();
const saveAcc=()=>{try{localStorage.setItem(ASK,JSON.stringify(acc))}catch(e){}};
function akey(s,x){let h=0;for(const c of x.q)h=(h*31+c.charCodeAt(0))|0;return s.id+'_'+(h>>>0).toString(36)}
const aline=r=>`Accept proposal for ${r.story}: "${r.question}" → ${r.proposal}`;
async function copy(t,what){try{await navigator.clipboard.writeText(t);note=`Copied ${what}. Paste it into the chat with Claude to apply it.`}catch(e){note='Tell Claude in the chat: '+t}draw()}
function accept(k){const s=cur,x=(s.questions||[]).find(y=>akey(s,y)===k);if(!x)return;
  acc[k]={story:s.id,question:x.q,proposal:x.proposal,at:new Date().toISOString()};saveAcc();copy(aline(acc[k]),'the acceptance')}
function unaccept(k){delete acc[k];saveAcc();note='';draw()}
function copyAll(){const L=Object.values(acc).filter(r=>stories.some(s=>s.id===r.story&&(s.questions||[]).some(q=>!q.resolved&&q.q===r.question)));if(L.length)copy(L.map(aline).join('\n'),`${L.length} acceptance${L.length>1?'s':''}`)}
function act(a,v){
  if(a==='accept'){accept(v);return}
  if(a==='unaccept'){unaccept(v);return}
  if(a==='copyacc'){copyAll();return}
  if(a==='open'){open(true);draw()}
  if(a==='close'){open(false);cur=null}
  if(a==='min'){document.body.classList.toggle('sp-min');return}
  if(a==='list'){cur=null;scen=null;spot(null);draw()}
  if(a==='story')pick(v)
  if(a==='tab'){tab=v;draw()}
  if(a==='next'||a==='prev'||a==='step'){if(scen){jump(link(cur.id));return}
    const n=a==='step'?+v:step+(a==='next'?1:-1);if(n<0||n>=cur.steps.length)return;step=n;draw();apply(cur.steps[step])}
  if(a==='scen')jump(link(cur.id,v));
  if(a==='restart')jump(link(cur.id))}
function pick(id,{st=0,sc=null}={}){cur=stories.find(s=>s.id===id);if(!cur)return draw();step=st;scen=sc?(cur.scenarios||[]).find(x=>x.id===sc):null;tab=scen?'scen':'walk';
  draw();
  if(scen){const f=scen.setup&&P().setups[scen.setup];if(f)f();apply(scen)}else if(cur.steps?.length)apply(cur.steps[step]);else spot(null)}

/* Jira ticket of a story: a link in the panel header when the story has a key and the adapter gives PROTO.jiraBase */
function jiraHref(s){return s.jira&&P().jiraBase?P().jiraBase+s.jira:''}
function jiraChip(s){const h=jiraHref(s);return h?`<a class="sp-jira" href="${esc(h)}" target="_blank" rel="noopener" title="Open the Jira ticket">${esc(s.jira)} ↗</a>`:s.jira?`<span class="sp-jira off">${esc(s.jira)}</span>`:s.status!=='design'?'<span class="sp-jira off">No ticket yet</span>':''}
function draw(){const el=root.querySelector('#sp-panel');
  if(!cur){const by=k=>stories.filter(s=>s.status===k);
    el.innerHTML=`<header class="sp-hd"><div><b>Stories</b><div class="sp-mut">${esc(P().name)} · ${stories.length} stories</div></div><button data-sp="min" title="Minimise or expand the panel">▁</button><button data-sp="close" title="Close">✕</button></header>
    <div class="sp-body">${Object.keys(STATUS).map(k=>by(k).length?`<div class="sp-cap">${STATUS[k][0]} · ${by(k).length}</div>`+by(k).map(s=>`<button class="sp-row" data-sp="story" data-v="${esc(s.id)}"><span class="sp-id">${esc(s.id)}</span><span class="sp-grow">${esc(s.title)}${s.jira?`<small class="sp-mut"> · ${esc(s.jira)}</small>`:''}${s.steps?.length?'':'<small class="sp-mut"> · not specified yet</small>'}${s.depends?.length?`<small class="sp-mut" style="display:block">needs ${s.depends.map(esc).join(', ')}</small>`:''}</span></button>`).join(''):'').join('')}</div>`;return}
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
  const nAcc=Object.values(acc).filter(r=>stories.some(t=>t.id===r.story&&(t.questions||[]).some(y=>!y.resolved&&y.q===r.question))).length;
  if(tab==='q')body=(note?`<div class="sp-note">${esc(note)}</div>`:'')+(nAcc>1?`<button class="sp-accept" data-sp="copyacc">Copy all accepted proposals (${nAcc})</button>`:'')+(q.length?q.map(x=>{const k=akey(s,x),A=acc[k];return `<div class="sp-q"><b>${esc(x.q)}</b>${x.proposal?`<div class="sp-txt"><span class="sp-mut">Proposal:</span> ${esc(x.proposal)}</div>`+(A?`<div class="sp-acc">✓ Accepted. Paste it into the chat so Claude applies it. <button class="sp-link" data-sp="accept" data-v="${esc(k)}">Copy again</button> <button class="sp-link" data-sp="unaccept" data-v="${esc(k)}">Undo</button></div>`:`<button class="sp-accept" data-sp="accept" data-v="${esc(k)}" title="Accept this proposal as the answer">✓ Accept proposal</button>`):''}<div class="sp-mut">Owner: ${esc(x.owner||'—')}${x.blocks===false?' · does not block':' · blocks ready for dev'}</div></div>`}).join(''):'<div class="sp-empty">No open questions.</div>');
  if(tab==='why')body=`${(s.why||[]).map(w=>`<div class="sp-q"><div class="sp-mut">${esc(w.date)} · ${esc(w.source)}</div>${esc(w.note)}</div>`).join('')}<div class="sp-cap">Version history</div>${(s.history||[]).map(h=>`<div class="sp-hist"><b>${esc(h.version)}</b> <span class="sp-mut">${esc(h.date)}</span><div>${esc(h.change)}</div><div class="sp-mut">Why: ${esc(h.why)}</div></div>`).join('')||'<div class="sp-mut">No versions recorded yet</div>'}`;
  el.innerHTML=`<header class="sp-hd"><button data-sp="list" title="All stories">☰</button><div class="sp-grow"><div><span class="sp-id">${esc(s.id)}</span> ${chip(STATUS[s.status]||STATUS.design)} ${jiraChip(s)}</div><b>${esc(s.title)}</b></div><button data-sp="min" title="Minimise or expand the panel">▁</button><button data-sp="close" title="Close">✕</button></header>
   <div class="sp-sum">${esc(s.summary||'')}${s.depends?.length?`<div class="sp-mut" style="margin-top:6px">Needs: ${s.depends.map(esc).join(', ')}</div>`:''}${s.status==='design'&&blocking.length?`<div class="sp-warn">${blocking.length} open question${blocking.length>1?'s':''} must be settled before ready for dev</div>`:''}</div>
   <nav class="sp-tabs">${tabs.map(([k,l])=>`<button class="${tab===k?'on':''}" data-sp="tab" data-v="${k}">${l}</button>`).join('')}</nav><div class="sp-body">${body}</div>`}

/* ---- checks used by tools/check_prototype.py ---- */
window.StoryPlayer={
  stories,link,lastTarget:()=>lastTarget,act:(a,v)=>act(a,v),
  async audit(){const out=[];for(const s of stories){const issues=[];for(let i=0;i<(s.steps||[]).length;i++){await apply(s.steps[i]);if(lastTarget.found===false)issues.push(`step ${i+1} "${s.steps[i].title}": ${lastTarget.selector} not found`)}
    for(const x of s.scenarios||[])if(x.setup&&!P().setups[x.setup])issues.push(`scenario "${x.id}": setup "${x.setup}" missing from adapter`);
    if(s.status!=='design'&&(s.questions||[]).some(x=>!x.resolved&&x.blocks!==false))issues.push(`status is ${s.status} but blocking questions are open`);
    if(s.status!=='design'&&!s.jira)issues.push(`status is ${s.status} but there is no Jira key`);
    if(s.jira&&!P().jiraBase)issues.push(`has Jira key ${s.jira} but the adapter has no jiraBase, so the panel can't link to it`);
    out.push({id:s.id,jira:s.jira||'',jiraHref:jiraHref(s),steps:(s.steps||[]).length,scenarios:(s.scenarios||[]).length,issues,links:[link(s.id),...(s.scenarios||[]).map(x=>link(s.id,x.id))]})}
    P().close();spot(null);return out}};

waitProto().then(ok=>{if(!ok)return;load().then(()=>{mount();const p=parse()||(P().startStory?{id:P().startStory,st:0,sc:null}:null);if(p){open(true);pick(p.id,{st:p.st,sc:p.sc})}})});
})();
