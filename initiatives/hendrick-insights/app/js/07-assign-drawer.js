/* ---------- C1–C8: Assign drawer + Assignments page ---------- */
const TODAY=new Date(2026,11,7);
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const Dt=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fmtD=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const unitT=(n,u)=>n+' '+(n===1?u.replace(/s$/,''):u);
const nm2=i=>FN[(i*7+3)%FN.length]+' '+LN[(i*11+5)%LN.length];
let POOL=null;
function pool(){if(POOL)return POOL;const sv=seed;POOL=['Hendrick Honda South Blvd','Hendrick Toyota Concord','Hendrick Kia of Concord','Hendrick Chevrolet Cary'].flatMap(n=>{const d=DEALERS.find(x=>x.name===n);return staff(d).active.slice(0,6).map(p=>({name:p.name,store:d.name,role:p.role}))});seed=sv;return POOL}
let ASG=null,asgSeq=1;
const mkA=o=>({id:asgSeq++,removed:[],status:'Active',notify:true,remind:'None',repeat:'One-time',anchor:'assign',future:false,note:'',tag:'',...o});
function asgInit(){if(ASG)return;const u=i=>pool()[i];
  ASG=[
   mkA({c:'Hendrick Inbound Sales Call Certification',t:'Certification',by:'Hendrick University',on:'2026-08-01',to:{stores:'ALL',roles:['Sales Associate','Service Advisor / BDC Rep'],users:[]},due:{m:'fixed',d:'2026-09-08'},learners:398,done:251,remind:'Weekly',note:'14 incomplete learners at Hendrick Honda South Blvd moved to a reassignment on Nov 20, 2026'}),
   mkA({c:'Hendrick Inbound Sales Call Certification',t:'Certification',by:nm2(3)+' (GSM)',on:'2026-11-20',to:{stores:['Hendrick Honda South Blvd'],roles:['Sales Associate'],users:[]},due:{m:'fixed',d:'2026-12-20'},learners:14,done:3,tag:'Reassignment'}),
   mkA({c:'Hendrick Inbound Sales Call Certification',t:'Certification',by:nm2(5)+' (Training Mgr)',on:'2026-12-01',to:{stores:[],roles:[],users:[u(0),u(7)]},due:{m:'rel',n:2,u:'weeks'},learners:2,done:0}),
   mkA({c:'Hendrick Inbound Sales Call Recertification',t:'Certification',by:'Hendrick University',on:'2026-01-05',to:{stores:'ALL',roles:['Sales Associate'],users:[]},due:{m:'rel',n:4,u:'weeks'},repeat:'Annually',anchor:'account',future:true,learners:380,done:122}),
   mkA({c:'JM&A F&I Process',t:'Certification',by:'Hendrick University',on:'2026-10-15',to:{stores:['Hendrick Honda South Blvd','Hendrick Toyota Concord','Hendrick Mercedes-Benz of Northlake'],roles:['F&I Manager / Business Manager / CNAC'],users:[]},due:{m:'fixed',d:'2027-01-15'},learners:9,done:4,remind:'Monthly'}),
   mkA({c:'JM&A F&I Process',t:'Certification',by:nm2(8)+' (F&I Director)',on:'2026-11-28',to:{stores:[],roles:[],users:[u(8),u(10)]},due:{m:'rel',n:2,u:'weeks'},learners:2,done:1}),
   mkA({c:'Tire Sales Certification',t:'Certification',by:nm2(11)+' (Service Director)',on:'2026-11-10',to:{stores:['Hendrick Honda South Blvd','Hendrick Toyota Concord'],roles:['Service Advisor / BDC Rep'],users:[]},due:{m:'fixed',d:'2026-12-31'},learners:21,done:9,remind:'Weekly'}),
   mkA({c:'Mastering the Discovery',t:'Journey',by:nm2(13)+' (Sales Mgr)',on:'2026-11-30',to:{stores:[],roles:[],users:[u(12),u(13),u(14)]},due:{m:'rel',n:1,u:'weeks'},learners:3,done:1,removed:[{n:1,who:u(15).name,reason:'Assigned in error',by:nm2(13),on:'2026-12-02'}]}),
   mkA({c:'Overcoming Price Objections',t:'AI Exercise',by:'Hendrick University',on:'2026-10-01',to:{stores:'ALL',roles:['Sales Associate','GSM / Sales Mgr / PO Mgr / Internet Mgr'],users:[]},due:{m:'rel',n:4,u:'weeks'},repeat:'Quarterly',future:true,learners:410,done:97})];
  S.aopen=new Set(['Hendrick Inbound Sales Call Certification'])}
const grpPart=a=>a.to.stores==='ALL'||a.to.stores.length>0||a.to.roles.length>0;
const storeOK=(a,s)=>a.to.stores==='ALL'||(!a.to.stores.length&&!a.to.per)||a.to.stores.includes(s);
const roleOK=(a,r,st)=>a.to.per&&st&&a.to.per[st]?(!a.to.per[st].length||a.to.per[st].includes(r)):(!a.to.roles.length||a.to.roles.includes(r));
const covers=(a,{store,role,name})=>(name&&a.to.users.some(u=>u.name===name&&u.store===store))||(grpPart(a)&&(!store||storeOK(a,store))&&(!role||roleOK(a,role,store)))||(!name&&a.to.users.some(u=>(!store||u.store===store)&&(!role||u.role===role)));
const dueEnd=a=>a.due.m==='fixed'?Dt(a.due.d):addD(Dt(a.on),a.due.n*(a.due.u==='weeks'?7:1));
const asgSt=a=>a.status==='Unassigned'?'Unassigned':a.done>=a.learners?'Completed':(a.repeat==='One-time'&&dueEnd(a)<TODAY)?'Overdue':'On track';
const stB=s=>`<span class="badge ${s==='Overdue'?'b-bad':s==='Completed'?'b-good':s==='Unassigned'?'b-grey':'b-info'}">${s}</span>`;
const dueTxt=a=>a.due.m==='fixed'?`${fmtD(Dt(a.due.d))}${asgSt(a)==='Overdue'?'<small class="note" style="display:block;color:var(--red)">Passed</small>':''}`:`Within ${unitT(a.due.n,a.due.u)}<small class="note" style="display:block">of ${a.anchor==='account'&&a.repeat!=='One-time'?'each cycle start':'being assigned'}</small>`;
function nextCycle(a){if(a.repeat==='One-time')return '';if(a.anchor==='account')return 'on each learner’s account anniversary';let d=Dt(a.on);const step=a.repeat==='Quarterly'?3:12;while(d<=TODAY)d=new Date(d.getFullYear(),d.getMonth()+step,d.getDate());return 'next '+fmtD(d)}
const pctB=(d,n)=>{const p=n?Math.round(d/n*100):0;return `<span class="pb"><i style="width:${p}%"></i></span>${p}%<small class="note" style="display:block">${d} of ${n}</small>`};
function toCell(a){const t=a.to,L=[];
  if(grpPart(a))L.push(`<span class="k">Rooftops:</span>${t.stores==='ALL'||!t.stores.length?'All (119)':t.stores.length===1?esc(t.stores[0]):`<span title="${esc(t.stores.join('\n'))}" style="text-decoration:underline dotted">${t.stores.length} rooftops</span>`}`);
  if(grpPart(a))L.push(`<span class="k">Roles:</span>${!t.roles.length?'All roles':t.roles.length===1?esc(t.roles[0]):`<span title="${esc(t.roles.join('\n'))}" style="text-decoration:underline dotted">${t.roles.length} roles</span>`}`);
  if(t.users.length)L.push(`<span class="k">Users:</span><span title="${esc(t.users.map(u=>u.name+' · '+u.store).join('\n'))}">${esc(t.users.slice(0,2).map(u=>u.name).join(', '))}${t.users.length>2?' +'+(t.users.length-2):''}</span>`);
  return L.map(x=>`<span class="ln2">${x}</span>`).join('')}
const trTabs=k=>`<div class="trt"><div class="tabs">${[['content','Content'],['people','People'],['folders','Bookmark Folders']].map(([r,l])=>`<a class="tab ${k===r?'on':''}" href="#${r}">${l}</a>`).join('')}</div></div>`;
/* People data: staff of sample rooftops, with department derived from role */
const DEPTS=['Sales','Service & Parts','F&I / CNAC','Leadership/Corporate'];
const DEPT_OF={'GSM / Sales Mgr / PO Mgr / Internet Mgr':'Sales','Sales Associate':'Sales','F&I Manager / Business Manager / CNAC':'F&I / CNAC','Service Advisor / BDC Rep':'Service & Parts','Parts Advisor / Counter':'Service & Parts','HR / Training / Admin':'Leadership/Corporate'};
const PSTORES=['Hendrick Honda South Blvd','Hendrick Toyota Concord','Hendrick Kia of Concord','Hendrick Chevrolet Cary','Hendrick Mercedes-Benz of Northlake','Hendrick CDJRF of Concord','Hendrick Lexus Charlotte','Hendrick Subaru Southpoint'];
let PPL=null;
function people(){if(PPL)return PPL;const sv=seed;PPL=PSTORES.flatMap(n=>{const d=DEALERS.find(x=>x.name===n);const st=staff(d);return [...st.active,...st.zero].map(q=>({...q,store:d.name,dept:DEPT_OF[q.role],zero:!!q.inact}))});seed=sv;return PPL}
const pKey=q=>q.name+'|'+q.store;
const byKey=k=>{const [n,st]=k.split('|');return people().find(q=>q.name===n&&q.store===st)};
const hh=t=>{let h=7;for(const ch of t)h=(h*31+ch.charCodeAt(0))%100003;return h};
function nextDue(a){if(a.repeat==='One-time')return dueEnd(a);const n=a.due.m==='rel'?a.due.n*(a.due.u==='weeks'?7:1):0;const step=a.repeat==='Quarterly'?3:12;let d=Dt(a.on);while(addD(d,n)<TODAY)d=new Date(d.getFullYear(),d.getMonth()+step,d.getDate());return addD(d,n)}
/* One entry per content item assigned to a person; the most recent assignment of that content governs */
function personAsg(q){asgInit();const by={};ASG.forEach(a=>{if(a.status==='Unassigned')return;if(!covers(a,{store:q.store,role:q.role,name:q.name}))return;if(a.removed.some(r=>r.who&&r.who.split(', ').includes(q.name)))return;if(!by[a.c]||Dt(a.on)>=Dt(by[a.c].on))by[a.c]=a});
  return Object.values(by).map(a=>{const r=a.learners?a.done/a.learners:0;const h=hh(q.name+'|'+a.c)/100003;
    const st=q.zero||a.on===ymd(TODAY)?'ns':h<r?'done':h<r+(1-r)*.45?'ip':'ns';const due=nextDue(a);
    return {a,c:a.c,t:a.t,st,due,od:st!=='done'&&a.repeat==='One-time'&&due<TODAY,pct:st==='done'?100:st==='ip'?3+hh(q.name+a.c+'p')%90:0}})}

/* Training › People: people-first view. Filters cascade Rooftop › Department › Role; search runs within them. */
function pMetrics(q){const it=personAsg(q);const nx=it.filter(i=>i.st!=='done'&&i.due>=TODAY).map(i=>i.due).sort((x,y)=>x-y)[0];
  return {p:q,it,A:it.length,Dn:it.filter(i=>i.st==='done').length,Ip:it.filter(i=>i.st==='ip').length,Ns:it.filter(i=>i.st==='ns').length,Od:it.filter(i=>i.od).length,nx,la:lastDays(q)}}
function peoplePage(){const f=S.pf||(S.pf={store:'',dept:'',role:'',q:''});const so=S.ps&&S.ps.k!=='nx'?S.ps:(S.ps={k:'Od',d:-1});const selMode=S.passign;
  const roles=f.dept?ROLES.filter(r=>DEPT_OF[r]===f.dept):ROLES;
  const L=people().filter(q=>(!f.store||q.store===f.store)&&(!f.dept||q.dept===f.dept)&&(!f.role||q.role===f.role)&&(!f.q||(q.name+' '+q.email).toLowerCase().includes(f.q.toLowerCase()))).map(pMetrics);
  const sv=(m,k)=>k==='name'?m.p.name:k==='nx'?(m.nx?+m.nx:9e15):k==='la'?(m.la??1e9):m[k];
  L.sort((x,y)=>{const a=sv(x,so.k),b=sv(y,so.k);return (a>b?1:a<b?-1:0)*so.d||(y.Ns-x.Ns)||x.p.name.localeCompare(y.p.name)});
  const shown=L.slice(0,50);S.pshown=shown.map(m=>pKey(m.p));
  const th=(k,l,n)=>`<th class="s ${n?'n':''}" data-act="psort" data-v="${k}">${l}<span class="ar">${so.k===k?(so.d<0?'↓':'↑'):''}</span></th>`;
  const sel=(k,ph,opts)=>`<select class="fsel" data-in="pf" data-k="${k}"><option value="">${ph}</option>${opts.map(o=>`<option ${f[k]===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
  const dash=v=>`<span class="note">—</span>`;
  return hdr('Training')+trTabs('people')+`<div class="band"><div class="card" style="overflow:hidden">
   <div class="bar2"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="note">Filter by</span>${sel('store','All rooftops',PSTORES)}<span class="note">›</span>${sel('dept','All departments',DEPTS)}<span class="note">›</span>${sel('role','All roles',roles)}${f.store||f.dept||f.role||f.q?'<a data-act="pClear" style="font-size:13px;font-weight:600">Clear</a>':''}</div>${selMode?'':'<button class="btn pri" data-act="pAssign">Assign Content</button>'}</div>
   <div class="bar2" style="padding-top:0"><div class="srch">${ic('srch')}<input data-in="pq" placeholder="Search people" value="${esc(f.q)}"></div><span class="note">${L.length} ${L.length===1?'person':'people'}${L.length>shown.length?` · showing first ${shown.length}`:''}</span></div>
   ${tbl(`${selMode?'<th style="width:40px"></th>':''}${th('name','Name')}<th>Rooftop</th><th>Role</th>${th('A','Assigned',1)}${th('Dn','Completed',1)}${th('Ip','In Progress',1)}${th('Ns','Not Started',1)}${th('Od','Overdue',1)}${th('la','Last Active')}`,
    shown.map(m=>{const q=m.p,k=pKey(q);return `<tr>${selMode?`<td><input type="checkbox" data-act="pSel" data-v="${esc(k)}" ${S.psel.has(k)?'checked':''} style="width:16px;height:16px;accent-color:var(--p)"></td>`:''}<td style="min-width:200px"><a data-act="pOpen" data-v="${esc(k)}" style="font-weight:600">${esc(q.name)}</a><small class="note" style="display:block">${esc(q.email)}</small></td><td style="min-width:170px">${esc(q.store)}</td><td style="min-width:170px">${esc(q.role)}<small class="note" style="display:block">${esc(q.dept)}</small></td><td class="n"><b>${m.A||'—'}</b></td><td class="n" style="color:var(--grn);font-weight:600">${m.A?m.Dn:dash()}</td><td class="n" style="color:#B54708;font-weight:600">${m.A?m.Ip:dash()}</td><td class="n" style="color:#D92D20;font-weight:600">${m.A?m.Ns:dash()}</td><td class="n">${m.Od?`<span class="badge b-bad" style="font-size:12px">${m.Od}</span>`:'<span class="note">0</span>'}</td><td style="white-space:nowrap">${m.la==null?'<span class="note">Never</span>':m.la===0?'Today':m.la===1?'Yesterday':m.la+' days ago'}</td></tr>`}).join('')||`<tr><td colspan="12" class="empty"><b>No people match</b>Try clearing filters or search</td></tr>`)}
   ${tfoot(shown.length,L.length)}</div><p class="note">Prototype lists people from ${PSTORES.length} sample rooftops. Click a name to see everything assigned to them.</p></div>${selMode?`<div class="abar"><span><b>${S.psel.size}</b> ${S.psel.size===1?'person':'people'} selected &nbsp; <a data-act="pSelAll">Select all ${shown.length} shown</a></span><div style="display:flex;gap:10px"><button class="btn" data-act="pAssignOff">Cancel</button><button class="btn pri" ${S.psel.size?'':'disabled'} data-act="pNext">Next</button></div></div>`:''}`}

/* Assign drawer.
   From Content: Assign To → Select Dept/Role/User → Due Date → Notifications & Reports → Review & Confirm.
   From People:  Select Content → Due Date → Notifications & Reports → Review & Confirm. */
const AF_KINDS={content:[['to','Assign To'],['who','Select Dept/Role/User'],['due','Due Date'],['notif','Notifications & Reports'],['rev','Review & Confirm']],people:[['what','Select Content'],['due','Due Date'],['notif','Notifications & Reports'],['rev','Review & Confirm']],folder:[['fdet','Folder Details'],['to','Share With'],['who','Select Dept/Role/User'],['frev','Review & Share']]};
function afNew(items,users,mode){S.af=afBase({mode:mode||'content',items,users:new Set(users||[]),ct:S.ct||'Certifications',partner:S.partner||'JM&A',cat:S.cat||'Sales',dm:'fixed',dd:'',rn:2,ru:'weeks',rep:'One-time',anchor:'assign',future:true,notify:true,remind:'None',report:false,rf:'Weekly',rto:'Me'});afRender()}
const afGroup=()=>{const a=S.af;return a.all||a.stores.size>0};
function afLearners(){const a=S.af;if(a.mode==='people'||a.who==='users')return a.users.size;
  if(a.who==='pjr')return Math.max(1,Math.round((a.all?10612:afStores(a).reduce((t,d)=>t+d.en,0))*.03*a.pjr.size));
  if(a.all)return Math.round(10612*afPer(a,'*').roles.size/NROLES);return afStores(a).reduce((t,d)=>t+Math.round(d.en*afPer(a,d.name).roles.size/NROLES),0)}
const afValid=()=>{const a=S.af;if(a.mode==='folder')return !!(a.fname.trim()&&a.fitems.length&&afGroup()&&afStep2Valid(a));return (a.mode==='people'?a.items.length>0:(afGroup()&&afStep2Valid(a)))&&(a.dm!=='fixed'||!!a.dd)};
function afPreview(){const a=S.af;if(a.mode==='folder')return afPreviewBase({...a,items:a.fitems.map(()=>({t:'item'}))});if(a.mode==='people')return `${a.users.size} ${a.users.size===1?'person':'people'} · ${a.items.length} content item${a.items.length===1?'':'s'}`;return afPreviewBase(a)}
function afDueTxt(){const a=S.af;return a.dm==='fixed'?(a.dd?fmtD(Dt(a.dd)):'<span style="color:var(--red)">No date picked</span>'):`Within ${unitT(a.rn,a.ru)} of ${a.rep!=='One-time'&&a.anchor==='account'?'each cycle start':'being assigned'}`}
const uNames=a=>[...a.users].map(k=>byKey(k).name);
function afRender(){const a=S.af,st=a.step,K=AF_KINDS[a.mode],kind=K[st][0];
  const stp=`<div class="stp">${K.map(([,l],i)=>`${i?'<span class="ln"></span>':''}<span class="s ${i===st?'on':i<st?'dn':''}"><span class="n">${i<st?'✓':String(i+1).padStart(2,'0')}</span><span>STEP ${String(i+1).padStart(2,'0')}<b>${l}</b></span></span>`).join('')}</div>`;
  let b='';
  if(kind==='what'){const sing=a.ct.replace(/s$/,'');const list=CONTENT[a.ct].filter(c=>c.p===a.partner&&c.c===a.cat);
    const row=(l,act,opts,cur)=>`<span class="note" style="white-space:nowrap">${l}</span><div class="pills">${opts.map(t=>`<button class="pill ${cur===t?'on':''}" data-act="${act}" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
    b=`<p class="note" style="margin:0 0 10px">Pick what to assign to the ${a.users.size} selected ${a.users.size===1?'person':'people'}.</p>
     <div style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px 12px;align-items:center;background:#fff;border:1px solid var(--bd);border-radius:8px;padding:12px 14px;margin-bottom:10px">
      ${row('Content Type:','afCt',Object.keys(CONTENT),a.ct)}${row('Select Partners:','afPartner',['JM&A','RockED','Dealer Tire','JD Power','Hendrick'],a.partner)}${row('Select Categories:','afCat',['Sales','Service & Parts','F&I / CNAC','Leadership/Corporate'],a.cat)}</div>
     <div class="srch" style="background:#fff;border:1px solid var(--bd);width:100%;margin-bottom:8px">${ic('srch')}<input data-in="afUq" placeholder="Search ${a.ct}"></div>
     ${list.length?`<div class="ulist" id="afopts">${list.map(c=>`<label class="chk"><input type="checkbox" data-act="afItem" data-v="${esc(c.n)}" data-t="${sing}" ${a.items.some(x=>x.n===c.n)?'checked':''}> ${esc(c.n)} <small>${esc(c.p)} · ${esc(c.c)}</small></label>`).join('')}</div>`:`<div class="empty" style="padding:28px;background:#fff;border:1px solid var(--bd);border-radius:8px"><b>No content found.</b>Try another partner or category.</div>`}
     ${a.items.length?`<p class="note" style="margin-top:10px"><b style="color:var(--ink)">${a.items.length} selected:</b> ${a.items.map(x=>esc(x.n)).join(', ')}</p>`:''}`}
  if(kind==='to')b=afStep1(a);
  if(kind==='who')b=afStep2(a,people().filter(q=>!q.zero&&(a.all||a.stores.has(q.store))).map(q=>({k:pKey(q),name:q.name,role:q.role,store:q.store})));
  if(kind==='due'){const rel=[[1,'days'],[1,'weeks'],[2,'weeks'],[4,'weeks']];
    b=`<div class="ah2">Due Date</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
     <label class="opt ${a.dm==='fixed'?'on':''}"><input type="radio" name="dm" data-act="afDm" data-v="fixed" ${a.dm==='fixed'?'checked':''}><span><b>Fixed date</b><span class="note" style="display:block">Everyone is due on the same day</span></span></label>
     <label class="opt ${a.dm==='rel'?'on':''}"><input type="radio" name="dm" data-act="afDm" data-v="rel" ${a.dm==='rel'?'checked':''}><span><b>Time from assignment</b><span class="note" style="display:block">Each learner gets the same amount of time</span></span></label></div>
     <div style="margin-top:12px">${a.dm==='fixed'?`<input type="date" class="inp" data-in="afDd" value="${a.dd}" min="${ymd(TODAY)}">`:
      `<div class="pills" style="align-items:center">${rel.map(([n,u])=>`<button class="pill ${a.rn===n&&a.ru===u?'on':''}" data-act="afRel" data-v="${n}|${u}">${unitT(n,u)}</button>`).join('')}<span class="note">or</span><input type="number" min="1" class="inp" style="width:70px" data-in="afRn" value="${a.rn}"><select class="inp" data-in="afRu"><option ${a.ru==='days'?'selected':''}>days</option><option ${a.ru==='weeks'?'selected':''}>weeks</option></select></div>`}</div>
     <div class="fld">Repeat</div><div class="pills">${['One-time','Quarterly','Annually'].map(r=>`<button class="pill ${a.rep===r?'on':''}" data-act="afRep" data-v="${r}">${r}</button>`).join('')}</div>
     ${a.rep==='One-time'?'':`<div style="margin-top:12px;display:grid;gap:8px">
      <label class="opt ${a.anchor==='assign'?'on':''}"><input type="radio" name="anc" data-act="afAnchor" data-v="assign" ${a.anchor==='assign'?'checked':''}><span><b>Cycles start from today’s assignment</b><span class="note" style="display:block">Everyone recertifies on the same ${a.rep==='Quarterly'?'quarterly':'yearly'} schedule</span></span></label>
      <label class="opt ${a.anchor==='account'?'on':''}"><input type="radio" name="anc" data-act="afAnchor" data-v="account" ${a.anchor==='account'?'checked':''}><span><b>Cycles start from each learner’s account creation date</b><span class="note" style="display:block">Each person recertifies on their own anniversary</span></span></label>
      ${a.mode==='content'?`<label class="chk" style="padding:8px 2px"><input type="checkbox" data-act="afFuture" ${a.future?'checked':''}> Automatically assign to new learners who join these rooftops and roles</label>`:''}</div>`}`}
  if(kind==='notif'){const tip='Prototype note: only Super Users will see this option. Managers won’t.';
    b=`<div class="row2"><div><b>Notify learners</b><div class="note">Push notification and email when the content is assigned</div></div><button class="sw ${a.notify?'on':''}" data-act="afNotify" aria-label="Notify learners"></button></div>
     <div class="row2" style="display:block"><div style="display:flex;align-items:center;gap:8px"><b>Reminders until complete</b><span class="su">Super User</span><span class="tipi" data-tip="${tip}">${ic('info','width:15px;height:15px')}</span></div><div class="note" style="margin:2px 0 10px">Keeps reminding learners who haven’t finished, and stops once they complete or the due date passes</div><div class="pills">${['None','Weekly','Monthly'].map(r=>`<button class="pill ${a.remind===r?'on':''}" data-act="afRemind" data-v="${r}">${r}</button>`).join('')}</div></div>
     <div class="row2" style="display:block"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-act="afReport" ${a.report?'checked':''} style="accent-color:var(--p);margin-top:3px;width:16px;height:16px"><span><b>Email a completion report</b><span class="note" style="display:block">Runs until the due date. You can pause or edit it in Reports & Analytics › Scheduled Reports</span></span></label>
      ${a.report?`<div style="display:flex;gap:10px;align-items:center;margin:12px 0 0 26px;flex-wrap:wrap"><div class="pills">${['Weekly','Monthly'].map(r=>`<button class="pill ${a.rf===r?'on':''}" data-act="afRf" data-v="${r}">${r}</button>`).join('')}</div><span class="note">to</span><input class="inp" style="flex:1;min-width:200px" data-in="afRto" value="${esc(a.rto)}" placeholder="Me, plus emails separated by commas"></div>`:''}</div>`}
  if(kind==='rev'){const t=a.items;const nm=uNames(a);const kv=(k,v)=>`<div class="kv"><span>${k}</span><span style="color:var(--ink)">${v}</span></div>`;
    const whoRows=a.mode==='people'?kv('People',`${nm.slice(0,6).map(esc).join(', ')}${nm.length>6?` and ${nm.length-6} more`:''}`):
      kv('Dealerships',a.all?`All accessible dealerships (${ACC_N})`:esc([...a.stores].join(', '))||'<span class="note">None</span>')+
      (a.who==='roles'?kv('Departments and roles',afKeys(a).map(k=>{const p=afPer(a,k);return `${a.all?'':`<b>${esc(k)}</b>: `}${p.roles.size?[...p.roles].map(esc).join(', '):'<span class="note">No roles</span>'}`}).join('<br>')):
       a.who==='users'?kv('Specific users',esc(uNames(a).join(', '))||'<span class="note">None</span>'):kv('Partner job roles',esc([...a.pjr].join(', '))||'<span class="note">None</span>'));
    b=`<div class="rv">${kv('Content',t.map(x=>`<b>${esc(x.n)}</b> <span class="badge b-grey">${x.t}</span>`).join('<br>')||'<span class="note">None</span>')}${whoRows}
     ${kv('Learners',`<b>${a.mode==='people'?a.users.size:'About '+afLearners().toLocaleString()}</b> <span class="note">(${a.mode==='content'&&a.future&&a.rep!=='One-time'?'today; new matching learners are added automatically':a.mode==='people'?'the people you selected':'today; people who join later are not included'})</span>`)}
     ${kv('Due',afDueTxt())}${kv('Repeat',a.rep+(a.rep!=='One-time'?(a.anchor==='account'?', from each learner’s account creation date':', from today'):''))}
     ${kv('Notifications',`${a.notify?'Learners are notified':'<b>No notification</b> (silent assignment)'} · Reminders: ${a.remind}`)}${kv('Completion report',a.report?`${a.rf} to ${esc(a.rto)}, until the due date`:'None')}</div>
     ${afValid()?'':`<div class="warn">${a.mode==='people'&&!a.items.length?'Pick at least one content item. ':''}${a.mode==='content'&&!(afGroup()&&afStep2Valid(a))?'Pick dealerships and at least one role, user or partner job role. ':''}${a.dm==='fixed'&&!a.dd?'Pick a due date.':''}</div>`}`}
  if(kind==='fdet')b=fDetBody(a);if(kind==='frev')b=fRevBody(a);
  const sv={what:a.items.length>0,to:afGroup(),who:afStep2Valid(a),due:a.dm!=='fixed'||!!a.dd,fdet:!!(a.fname&&a.fname.trim()&&a.fitems.length)}[kind];const last=st===K.length-1;
  if(a.mode==='folder'){afShell(a.fname||'New folder',K.map(k=>k[1]),st,b,last?afValid():sv!==false,last,st===K.length-2?'Review':'Next',afPreview(),a.fedit?'Edit Bookmark Folder':'Create Bookmark Folder',a.fedit?'Save Folder':'Share Folder');return}
  const sub=a.mode==='people'?`${a.users.size} ${a.users.size===1?'person':'people'}`:`${a.items.length} ${a.items[0].t}${a.items.length===1?'':'s'}`;
  afShell(sub,K.map(k=>k[1]),st,b,last?afValid():sv!==false,last,st===K.length-2?'Review':'Next',afPreview())}
function afTo(a){const U=()=>[...a.users].map(k=>{const q=byKey(k);return {name:q.name,store:q.store,role:q.role}});
  if(a.mode==='people'||a.who==='users')return {stores:[],roles:[],users:U()};
  if(a.who==='pjr')return {stores:[],roles:[],users:[],pjr:[...a.pjr],pjrStores:a.all?'ALL':[...a.stores]};
  if(a.all)return {stores:'ALL',roles:[...afPer(a,'*').roles],users:[]};
  const per=Object.fromEntries([...a.stores].map(st=>[st,[...afPer(a,st).roles]]));return {stores:[...a.stores],roles:[...new Set(Object.values(per).flat())],per,users:[]}}
function afGo(){if(S.af.mode==='folder')return fSave();const a=S.af;asgInit();const n=a.mode==='people'?a.users.size:afLearners();
  a.items.forEach(x=>{ASG.unshift(mkA({c:x.n,t:x.t,by:'You',on:ymd(TODAY),to:afTo(a),due:a.dm==='fixed'?{m:'fixed',d:a.dd}:{m:'rel',n:a.rn,u:a.ru},repeat:a.rep,anchor:a.anchor,future:a.mode==='content'&&a.rep!=='One-time'&&a.future,notify:a.notify,remind:a.remind,learners:n,done:0,tag:'New'}));
    if(a.report)S.scheds.push(mkSched({n:'Completion Report',rep:x.n,rec:Math.max(1,a.rto.split(',').filter(t=>t.trim()).length),freq:a.rf==='Weekly'?'w':'m',day:a.rf==='Weekly'?'Mon':'1',time:[8,0],until:a.dm==='fixed'&&a.dd?new Date(Dt(a.dd).getFullYear(),Dt(a.dd).getMonth(),Dt(a.dd).getDate(),23,59):null}))});
  closeAll();S.assign=false;S.sel=new Set();S.passign=false;S.psel=new Set();rr();
  toast(a.mode==='people'?`Assigned ${a.items.length} item${a.items.length===1?'':'s'} to ${n} ${n===1?'person':'people'}`:`Assigned to about ${n.toLocaleString()} learners — track it here on Training › Content${a.report?' and in Reports & Analytics › Scheduled Reports':''}`)}
