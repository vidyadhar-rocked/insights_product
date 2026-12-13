/* ---------- actions ---------- */
const A={
 toast:(e)=>toast(e.dataset.v),go:e=>location.hash=e.dataset.v,close:closeAll,back:()=>history.length>1?history.back():location.hash='overview',
 copilot:()=>$('#cp').classList.toggle('on'),cpx:()=>$('#cp').classList.remove('on'),walk:()=>{closeAll();toast('Guided walkthrough starts here')},
 refresh:()=>{const d=new Date();S.last=`Dec ${d.getDate()}, ${((d.getHours()+11)%12)+1}:${String(d.getMinutes()).padStart(2,'0')}${d.getHours()<12?'AM':'PM'}`;rr();toast('Data refreshed')},
 dashMenu:e=>openPop(e,DASHES.map(d=>`<button class="mi ${S.dash===d?'sel':''}" data-act="dash" data-v="${d}">${d}</button>`).join(''),'right'),
 dash:e=>{closePop();if(e.dataset.v!==DASHES[0])toast(`${e.dataset.v}: only Hendrick - VP Dashboard has data in this prototype`);else toast('Hendrick - VP Dashboard')},
 filters:e=>{S.fd=JSON.parse(JSON.stringify(S.f));S.fsub=null;openPop(e,filterPop())},
 fsub:e=>{S.fsub=e.dataset.v;pop.innerHTML=filterPop()},
 fchk:e=>{const k=e.dataset.k,v=e.dataset.v,a=S.fd[k];e.checked?a.push(v):a.splice(a.indexOf(v),1);pop.innerHTML=filterPop()},
 fall:e=>{const k=e.dataset.v;S.fd[k]=e.checked?(k==='mavp'?[...MAVPS]:k==='rep'?[...REPS]:k==='grp'?[...GROUPS]:['Below Average','Average','Good']):[];pop.innerHTML=filterPop()},
 freset:e=>{S.fd[e.dataset.v]=[];pop.innerHTML=filterPop()},
 fresetall:()=>{S.f={mavp:[],rep:[],grp:[],health:[]};S.period='This Month (MTD)';closePop();rr();toast('Filters reset')},
 fapply:()=>{S.f=S.fd;closePop();rr()},
 period:e=>{S.period=e.dataset.v;closePop();rr();toast(`Period: ${S.period}`)},
 exportMenu:e=>openPop(e,`<div style="width:330px;padding:8px 0">${['Dealer Engagement Report','User Activity Report'].map(r=>`<label class="rad"><input type="radio" name="xt" data-act="xt" data-v="${r}" ${S.xt===r?'checked':''}> ${r}</label>`).join('')}<div class="cap">CONTENT COMPLETION REPORTS</div>${['Assigned Training Completion','All Content Completion'].map(r=>`<label class="rad"><input type="radio" name="xt" data-act="xt" data-v="${r}" ${S.xt===r?'checked':''}> ${r}</label>`).join('')}<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px 6px;border-top:1px solid var(--bd);margin-top:8px"><a style="font-weight:700" data-act="schedule">Schedule Report</a><button class="btn pri" data-act="doExport" style="min-width:140px;justify-content:center">Export ${ic('down','width:14px')}</button></div></div>`,'right'),
 xt:e=>{S.xt=e.dataset.v},
 doExport:()=>{closePop();S.rTab='one';S.exports.unshift({n:S.xt,d:S.dash,p:S.period,t:new Date().toLocaleString()});toast(`${S.xt} is being prepared — see Reports & Analytics`)},
 schedule:()=>{closePop();S.editSch=null;S.freq=null;S.day=null;schedDrawer()},
 freq:e=>{S.freq=e.dataset.v;S.day=null;schedDrawer()},day:e=>{S.day=e.dataset.v;schedDrawer()},
 doSched:()=>{const o={n:S.xt,rep:S.xt.replace(/ Report$/,''),freq:S.freq,day:S.day};S.rTab='sch';
   if(S.editSch){Object.assign(S.scheds.find(r=>r.id===S.editSch),o);S.editSch=null;closeAll();if(cur==='reports')rr();toast('Schedule updated')}
   else{S.scheds.push(mkSched(o));closeAll();if(cur==='reports')rr();toast('Report scheduled — see Reports & Analytics › Scheduled Reports')}},
 unsched:e=>{S.scheds.splice(+e.dataset.v,1);rr()},
 manage:e=>{S.hd=[...S.hide];openPop(e,manPop(),'right')},
 mchk:e=>{const v=e.dataset.v;e.checked?S.hd.splice(S.hd.indexOf(v),1):S.hd.push(v);pop.innerHTML=manPop()},
 mall:e=>{S.hd=e.checked?[]:COLS.map(c=>c[0]);pop.innerHTML=manPop()},
 msave:()=>{S.hide=S.hd;closePop();rr()},
 left:e=>{S.left=e.dataset.v;S.lsel='ALL';rr()},lsel:e=>{S.lsel=e.dataset.v;rr()},
 sort:e=>{const k=e.dataset.v;S.sort=S.sort.k===k?{k,d:-S.sort.d}:{k,d:-1};rr()},
 dealer:e=>{S.dealer=DEALERS[+e.dataset.v];S.dTab='Learning Activity';location.hash='dealership'},
 dtab:e=>{S.dTab=e.dataset.v;rr()},auSort:()=>{S.auSort=S.auSort===1?-1:1;rr()},cc:e=>{S.cc=e.dataset.v;rr()},at:e=>{S.at=e.dataset.v;rr()},lb:e=>{S.lb=e.dataset.v;rr()},tree:e=>{S.open[e.dataset.v]=!S.open[e.dataset.v];rr()},
 emailRep:()=>toast('Report emailed (prototype — nothing was sent)'),
 otp:()=>{const st=staff(S.dealer);modal('OTP Details',tbl('<th>Email</th><th>Login OTP</th><th>OTP Type</th><th>Login OTP Expiry</th>',st.active.slice(0,6).map((p,k)=>`<tr><td>${esc(p.email)}</td><td>••••••</td><td>App</td><td>2026-${['09-22','08-27','08-26','10-03','11-14','11-30'][k]} 13:50</td></tr>`).join(''),tfoot(6)))},
 invite:()=>modal('Invite Code',`<b>Dealership invite code</b><p class="note">Share this invite code for users onboarding with personal email</p><div style="display:flex;gap:10px;align-items:center"><div style="flex:1;border:1px dashed var(--p);border-radius:8px;padding:12px;font-size:20px;font-weight:800;letter-spacing:3px;text-align:center;background:var(--p50)">HND${S.dealer.id}</div><button class="btn pri" data-act="copy" data-v="HND${S.dealer.id}">${ic('copy','width:14px')} Copy Code</button></div>`),
 copy:async e=>{try{await navigator.clipboard.writeText(e.dataset.v);toast('Code copied')}catch(_){toast('Copy not allowed here')}},
 learner:e=>{S.chip='Certification';learnerDrawer(e.dataset.v)},chip:e=>{S.chip=e.dataset.v;learnerDrawer(e.dataset.p)},
 kebab:e=>openPop(e,`<button class="mi" data-act="learner" data-v="${esc(e.dataset.v)}">View completion stats</button><button class="mi" data-act="toast" data-v="Resend invite (prototype)">Resend invite</button><button class="mi" data-act="toast" data-v="Disable user (prototype)">Disable user</button>`,'right'),
 vlist:e=>modal(e.dataset.v,tbl('<th>Dealership</th><th>ID</th><th class="n">Users</th>',BD.slice(2,7).map(b=>`<tr><td>${esc(b[0])}</td><td>${b[1]}</td><td class="n">${b[3]}</td></tr>`).join(''))+'<p class="note">Sample list</p>'),
 vusers:()=>modal('Configured Users',tbl('<th>Dealership</th><th class="n">Configured Users</th>',BD.map(b=>`<tr><td>${esc(b[0])}</td><td class="n">${b[3]}</td></tr>`).join('')+'<tr><td><b>Total</b></td><td class="n"><b>146</b></td></tr>')),
 bcmp:e=>{S.bcmp=e.dataset.v;rr()},bprod:e=>{S.bp=+e.dataset.v;if(cur==='booster-product')rr();else location.hash='booster-product'},bdeal:e=>{S.bdeal=+e.dataset.v;if(cur==='booster-dealer')render();else location.hash='booster-dealer'},
 ct:e=>{S.ct=e.dataset.v;rr()},partner:e=>{S.partner=e.dataset.v;rr()},cat:e=>{S.cat=e.dataset.v;rr()},
 cover:e=>{const [ct,id,t]=e.dataset.v.split('|');S.cst='done';contentDrawer(ct,id,t)},
 cst:e=>{S.cst=e.dataset.v;const [ct,id]=e.dataset.c.split('|');contentDrawer(ct,id,'cs')},
 assign:()=>{S.assign=true;S.sel=new Set();rr()},assignOff:()=>{S.assign=false;rr()},
 selc:e=>{const id=+e.dataset.v;e.checked?S.sel.add(id):S.sel.delete(id);rr()},
 selall:()=>{CONTENT[S.ct].filter(c=>c.p===S.partner&&c.c===S.cat).forEach(c=>S.sel.add(c.id));rr()},
 assignNext:()=>{const sing=S.ct.replace(/s$/,'');afNew(CONTENT[S.ct].filter(c=>S.sel.has(c.id)).map(c=>({n:c.n,t:sing})),[],'content')},
 assignOne:e=>{const [ct,id]=e.dataset.v.split('|');const c=CONTENT[ct].find(x=>x.id==id);closeAll();setTimeout(()=>afNew([{n:c.n,t:ct.replace(/s$/,'')}],[],'content'),240)},
 rtab:e=>{S.rTab=e.dataset.v;rr()}
};
function manPop(){return `<div style="width:260px"><label class="chk"><input type="checkbox" data-act="mall" ${S.hd.length?'':'checked'}> <b>Select All</b></label><label class="chk" style="opacity:.6"><input type="checkbox" checked disabled> Dealership Name</label>${COLS.map(c=>`<label class="chk"><input type="checkbox" data-act="mchk" data-v="${c[0]}" ${S.hd.includes(c[0])?'':'checked'}> ${c[1]}</label>`).join('')}<div class="pf"><button class="btn sm" data-act="closepop">Cancel</button><button class="btn sm pri" data-act="msave">Save</button></div></div>`}
A.closepop=closePop;
Object.assign(A,{
 fNew:()=>fNew([]),fOpen:e=>fOpen(+e.dataset.v),fEdit:e=>fEdit(+e.dataset.v),
 fDel:e=>{const id=+e.dataset.v,f=FOLD.find(x=>x.id===id);FOLD=FOLD.filter(x=>x.id!==id);closeAll();rr();toast(`Deleted “${f.name}” — it’s gone from learners’ Bookmarks`)},
 fPath:()=>{S.af.fpath=!S.af.fpath;afRender()},fCt:e=>{S.af.fct=e.dataset.v;afRender()},
 fItem:e=>{const a=S.af,v=e.dataset.v;if(e.checked){if(!a.fitems.some(x=>x.n===v))a.fitems.push({n:v,t:e.dataset.t})}else a.fitems=a.fitems.filter(x=>x.n!==v);afRender()},
 fMv:e=>{const a=S.af,i=+e.dataset.v,j=i+ +e.dataset.d;[a.fitems[i],a.fitems[j]]=[a.fitems[j],a.fitems[i]];afRender()},
 fRm:e=>{S.af.fitems.splice(+e.dataset.v,1);afRender()},
 fAddOpen:e=>openPop(e,fAddPop(e.dataset.v,e.dataset.t),'right'),
 fTog:e=>{const f=FOLD.find(x=>x.id===+e.dataset.f),n=e.dataset.v;if(e.checked){f.items.push({n,t:e.dataset.t});toast(`Added to “${f.name}”`)}else{f.items=f.items.filter(i=>i.n!==n);toast(`Removed from “${f.name}”`)}pop.innerHTML=fAddPop(n,e.dataset.t)},
 fNewWith:e=>{closePop();fNew([{n:e.dataset.v,t:e.dataset.t}])}
});
Object.assign(A,AF_SHARED_ACTIONS);
Object.assign(A,{
 schToggle:e=>{const r=S.scheds.find(x=>x.id===+e.dataset.v);r.on=!r.on;rr();toast(r.on?'Schedule turned on':'Schedule paused — no reports will be sent')},
 schSort:()=>{S.schSort=(S.schSort||1)*-1;rr()},
 schHist:e=>schHistory(S.scheds.find(x=>x.id===+e.dataset.v)),
 schEdit:e=>{const r=S.scheds.find(x=>x.id===+e.dataset.v);S.editSch=r.id;S.xt=r.n;S.freq=r.freq;S.day=r.day;schedDrawer()}
});
Object.assign(A,{
 afNext:()=>{S.af.step++;afRender()},afBack:()=>{S.af.step--;afRender()},afGo,
 afAll:e=>{S.af.all=e.checked;afRender()},
 afStore:e=>{const v=e.dataset.v;e.checked?S.af.stores.add(v):S.af.stores.delete(v);afRender()},
 afTab:e=>{S.af.tab=e.dataset.v;afRender()},
 afRole:e=>{const v=e.dataset.v;e.checked?S.af.roles.add(v):S.af.roles.delete(v);afRender()},
 afUser:e=>{const v=e.dataset.v;e.checked?S.af.users.add(v):S.af.users.delete(v);afRender()},
 afDm:e=>{S.af.dm=e.dataset.v;afRender()},
 afRel:e=>{const [n,u]=e.dataset.v.split('|');S.af.rn=+n;S.af.ru=u;afRender()},
 afRep:e=>{S.af.rep=e.dataset.v;afRender()},afAnchor:e=>{S.af.anchor=e.dataset.v;afRender()},afFuture:e=>{S.af.future=e.checked},
 afNotify:()=>{S.af.notify=!S.af.notify;afRender()},afRemind:e=>{S.af.remind=e.dataset.v;afRender()},
 afReport:e=>{S.af.report=e.checked;afRender()},afRf:e=>{S.af.rf=e.dataset.v;afRender()},
 caType:e=>{const f=caF(),t=e.dataset.v;f.types=f.types.includes(t)?f.types.filter(x=>x!==t):[...f.types,t];rr()},caAllT:()=>{caF().types=[];rr()},
 caMetric:e=>{caF().metric=e.dataset.v;rr()},caClear:()=>{const f=caF();Object.assign(f,{types:[],dept:'',mavp:'',grp:'',store:'',q:''});rr()},
 caSort:e=>{const f=caF(),k=e.dataset.v;f.sort=f.sort.k===k?{k,d:-f.sort.d}:{k,d:k==='n'?1:-1};rr()},
 caOpen:e=>{const f=caF();if(e.dataset.s){f.store=e.dataset.s;f.mavp='';f.grp=''}S.cItem=e.dataset.v;location.hash='content-stats'},
 caExport:e=>{const f=caF();S.exports.unshift({n:'Content Analytics – Top content'+(f.types.length?' ('+f.types.join(', ')+')':''),d:e.dataset.v,p:f.period,t:new Date().toLocaleString()});toast('Export is being prepared — see Reports & Analytics › One Time Exports')},
 caSched:e=>{const f=caF();S.scheds.push(mkSched({n:'Content Analytics Report',rep:'Top Content'+(f.types.length?' ('+f.types.join(', ')+')':''),fmts:['xls','pdf'],time:[8,0]}));toast('Scheduled weekly — see Reports & Analytics › Scheduled Reports')},
 afCt:e=>{S.af.ct=e.dataset.v;afRender()},afPartner:e=>{S.af.partner=e.dataset.v;afRender()},afCat:e=>{S.af.cat=e.dataset.v;afRender()},
 afItem:e=>{const v=e.dataset.v,a=S.af;if(e.checked){if(!a.items.some(x=>x.n===v))a.items.push({n:v,t:e.dataset.t})}else a.items=a.items.filter(x=>x.n!==v);afRender()},
 pAssign:()=>{S.passign=true;S.psel=new Set();rr()},pAssignOff:()=>{S.passign=false;rr()},
 pSel:e=>{const v=e.dataset.v;e.checked?S.psel.add(v):S.psel.delete(v);rr()},
 pSelAll:()=>{(S.pshown||[]).forEach(k=>S.psel.add(k));rr()},
 pNext:()=>afNew([],[...S.psel],'people'),
 pClear:()=>{S.pf={store:'',dept:'',role:'',q:''};rr()},
 psort:e=>{const k=e.dataset.v;S.ps=S.ps&&S.ps.k===k?{k,d:-S.ps.d}:{k,d:k==='name'||k==='nx'||k==='la'?1:-1};rr()},
 pOpen:e=>{const q=byKey(e.dataset.v);S.dealer=DEALERS.find(d=>d.name===q.store);S.chip='Assigned Training';learnerDrawer(q.name)}
});
function schedDrawer(){const w=S.freq==='w',m=S.freq==='m';
  drawer(`Schedule ${S.xt}`,`<div class="note" style="margin-bottom:8px">Select Frequency:</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['w','Every Week','Choose a day of the week'],['m','Every Month','Choose a day or occurence']].map(([k,t,s])=>`<label class="card" style="padding:14px;display:flex;gap:10px;cursor:pointer;${S.freq===k?'border-color:var(--p);background:var(--p50)':''}"><input type="radio" name="fq" data-act="freq" data-v="${k}" ${S.freq===k?'checked':''} style="accent-color:var(--p)"><span><b>${t}</b><div class="note">${s}</div></span></label>`).join('')}</div>
  ${w?`<div class="note" style="margin:18px 0 8px">Day of the week</div><div class="pills">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<button class="pill ${S.day===d?'on':''}" data-act="day" data-v="${d}">${d}</button>`).join('')}</div>`:''}
  ${m?`<div class="note" style="margin:18px 0 8px">Day of the month</div><div class="pills">${[1,5,10,15,20,25,28].map(d=>`<button class="pill ${S.day==d?'on':''}" data-act="day" data-v="${d}">${d}</button>`).join('')}</div>`:''}`,
  `<button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="doSched" ${S.freq&&S.day?'':'disabled'}>${S.editSch?'Save Changes':'Schedule Report'}</button>`)}

document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');
  if(!el){if(pop.classList.contains('on')&&!pop.contains(e.target))closePop();if(e.target===scrim)closeAll();return}
  if(pop.classList.contains('on')&&!pop.contains(el)&&el!==pop._anchor)closePop();
  const f=A[el.dataset.act];if(f){if(el.tagName!=='INPUT')e.preventDefault();f(el,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(!k)return;const v=e.target.value;
  if(k==='schQ'){S.schQ=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=schQ]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='afSq'||k==='afUq'){document.querySelectorAll('#afopts .chk').forEach(l=>l.style.display=l.textContent.toLowerCase().includes(v.toLowerCase())?'':'none')}
  if(k==='cby'){S.cby=v;rr()}
  if(k==='fq'){S.fq=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=fq]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='fName'){S.af.fname=v;const b=$('#drawer .afb .pri');if(b)b.disabled=!(v.trim()&&S.af.fitems.length);const d=$('#drawer .dsub');if(d)d.textContent=v||'New folder'}
  if(k==='fDesc')S.af.fdesc=v;
  if(k==='caF'){const f=caF(),kk=e.target.dataset.k;f[kk]=v;if(kk==='store'&&v){f.mavp='';f.grp=''}if((kk==='mavp'||kk==='grp')&&v)f.store='';rr()}
  if(k==='caQ'){caF().q=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=caQ]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='pf'){const f=S.pf,kk=e.target.dataset.k;f[kk]=v;if(kk==='dept'&&f.role&&DEPT_OF[f.role]!==v)f.role='';if(kk==='role'&&v)f.dept=DEPT_OF[v];rr()}
  if(k==='pq'){S.pf.q=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=pq]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='cq'){S.cq=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=cq]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='afDd'){S.af.dd=v;document.querySelectorAll('#drawer .afb .pri').forEach(b=>b.disabled=!v)}
  if(k==='afDq'){document.querySelectorAll('#afdr .dr').forEach(l=>l.style.display=l.dataset.n.includes(v.toLowerCase())?'':'none')}
  if(k==='afMv'){S.af.mv=v;afRender()}if(k==='afFr'){S.af.fr=v;afRender()}
if(k==='afRn'){S.af.rn=Math.max(1,+v||1)}if(k==='afRu'){S.af.ru=v}if(k==='afRto')S.af.rto=v;
  if(k==='tq'){S.q=v;const vis=COLS.filter(c=>!S.hide.includes(c[0]));$('#ovb').innerHTML=ovBody(rowsOv(),vis)}
  if(k==='bq'){S.bq=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=bq]');i.focus();i.setSelectionRange(pos,pos)}
  if(k==='fsq'){document.querySelectorAll('#fopts .chk').forEach(l=>l.style.display=l.textContent.toLowerCase().includes(v.toLowerCase())?'':'none')}
  if(k==='gsearch'){if(!v.trim()){closePop();return}const q=v.toLowerCase();
    const ds=DEALERS.filter(d=>d.name.toLowerCase().includes(q)).slice(0,5);const cs=Object.entries(CONTENT).flatMap(([t,a])=>a.filter(c=>c.n.toLowerCase().includes(q)).map(c=>[t,c])).slice(0,4);const ms=MAVPS.filter(m=>m.toLowerCase().includes(q)).slice(0,3);
    openPop(e.target,`<div style="width:${e.target.parentElement.offsetWidth}px">${ds.length?'<div class="cap">DEALERSHIPS</div>'+ds.map(d=>`<button class="mi" data-act="dealer" data-v="${d.i}">${esc(d.name)}</button>`).join(''):''}${ms.length?'<div class="cap">MAVP</div>'+ms.map(m=>`<button class="mi" data-act="gm" data-v="${esc(m)}">${esc(m)}</button>`).join(''):''}${cs.length?'<div class="cap">CONTENT</div>'+cs.map(([t,c])=>`<button class="mi" data-act="cover" data-v="${t}|${c.id}|ov">${esc(c.n)} <small class="note">${t}</small></button>`).join(''):''}${ds.length+cs.length+ms.length?'':'<div class="empty" style="padding:20px">No results</div>'}</div>`);
    pop.style.left=e.target.parentElement.getBoundingClientRect().left+'px'}});
A.gm=e=>{S.left='MAVP';S.lsel=e.dataset.v;closePop();if(cur==='overview')rr();else location.hash='overview'};

$('#cp').innerHTML=`<div class="cph">${ic('spark','color:var(--p)')} RockED CoPilot <div class="srch" style="flex:1;width:auto;margin-left:8px">${ic('srch')}<input placeholder="Search"></div><button data-act="cpx">${ic('x')}</button></div><div class="cap" style="padding:12px 14px 8px">▾ Step By Step Walkthroughs</div><div class="cpg">${['Booster Walkthrough Homepage','Product Page Walkthrough','Booster Dealership Page Walkthrough','Dealer Performance Overview'].map(t=>`<button data-act="walk"><div class="wt">${ic('spark','width:14px')} Guided Walkthrough</div><small>${t}</small></button>`).join('')}</div><div class="cap" style="padding:4px 14px 8px">▾ Frequently Performed Tasks On Insights</div><div class="cpg">${['How to find AI Roleplay completions and transcripts?','How do I assign content to my team?'].map(t=>`<button data-act="toast" data-v="Video plays here"><div class="vid" style="background:#98A2B3">${ic('play','width:28px;height:28px')}</div><small>${t}</small></button>`).join('')}</div>`;
render();
