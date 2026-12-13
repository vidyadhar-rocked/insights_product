/* ---------- Assign sidecar, production layout (shared by baseline and working prototype)
   Step 01 Assign To: dealership cards, Accessible / Non-Accessible tabs, Select All bar.
   Step 02 Select Dept/Role/User: Specific Departments and Roles (Department + Role per dealership) | Specific Users | Partner Job Roles. ---------- */
const DEPT_ROLES={'Sales':['Sales Associate','GSM / Sales Mgr / PO Mgr / Internet Mgr','BDC Rep','Delivery / Product Specialist / Receptionist'],'Service & Parts':['Service Advisor / BDC Rep','Service Manager','Parts Advisor / Counter'],'F&I / CNAC':['F&I Manager / Business Manager / CNAC'],'Leadership/Corporate':['HR / Training / Admin']};
const ADEPTS=Object.keys(DEPT_ROLES),NROLES=ADEPTS.reduce((s,d)=>s+DEPT_ROLES[d].length,0);
const PJR=[['JM&A','F&I Product Specialist'],['JM&A','Certified Finance Manager'],['Dealer Tire','Tire & Service Specialist'],['JD Power','Customer Experience Lead']];
const NONACC=[{name:'Hendrick Toyota Merriam',id:5512,en:64},{name:'Hendrick Chevrolet Shawnee Mission',id:5530,en:71}];
const ACC_N=117;
const afPer=(a,k)=>a.per[k]||(a.per[k]={deps:new Set(ADEPTS),roles:new Set()});
const afKeys=a=>a.all?['*']:[...a.stores];
const afStores=a=>a.all?DEALERS:DEALERS.filter(d=>a.stores.has(d.name));
const afStep2Valid=a=>a.who==='roles'?afKeys(a).some(k=>afPer(a,k).roles.size>0):a.who==='users'?a.users.size>0:a.pjr.size>0;
function afBase(o){return {step:0,stores:new Set(),all:false,per:{},who:'roles',users:new Set(),pjr:new Set(),dtab:'acc',mv:'',fr:'',dd:'',...o}}
function afPreviewBase(a){const it=a.items,t=it.length?it[0].t:'item';const P=[`${it.length} ${t}${it.length===1?'':'s'}`];
  if(a.all||a.stores.size)P.push(a.all?`${ACC_N} dealerships`:`${a.stores.size} dealership${a.stores.size===1?'':'s'}`);
  if(a.who==='roles'){const r=afKeys(a).reduce((s,k)=>s+(a.per[k]?a.per[k].roles.size:0),0);if(r)P.push(`${r} role${r===1?'':'s'}`)}
  if(a.who==='users'&&a.users.size)P.push(`${a.users.size} user${a.users.size===1?'':'s'}`);if(a.who==='pjr'&&a.pjr.size)P.push(`${a.pjr.size} partner job role${a.pjr.size===1?'':'s'}`);return P.join(' · ')}
function afShell(sub,steps,st,body,valid,last,nextLabel,preview){
  const stp=`<div class="stp">${steps.map((l,i)=>`${i?'<span class="ln"></span>':''}<span class="s ${i===st?'on':i<st?'dn':''}"><span class="n">${String(i+1).padStart(2,'0')}</span><span>STEP ${String(i+1).padStart(2,'0')}<b>${l}</b></span></span>`).join('')}</div>`;
  drawer(`Assign<div class="dsub">${sub}</div>`,`${stp}<div class="afbody">${body}</div>`,
   `<div class="afp"><a data-act="afPrevSel">Preview Selection</a><span class="note" style="font-size:13px">${preview}</span></div><div class="afb">${st?'<button class="btn" data-act="afBack">Back</button>':''}<span style="flex:1"></span><button class="btn" data-act="close">Cancel</button>${last?`<button class="btn pri" data-act="afGo" ${valid?'':'disabled'}>Assign</button>`:`<button class="btn pri" data-act="afNext" ${valid?'':'disabled'}>${nextLabel||'Next'}</button>`}</div>`,true)}
function afStep1(a){const list=DEALERS.filter(d=>(!a.mv||d.mavp===a.mv)&&(!a.fr||d.rep===a.fr));const n=a.all?ACC_N:a.stores.size;
  const sel=(k,ph,opts,cur)=>`<select class="msel" data-in="${k}"><option value="">${ph}</option>${opts.map(o=>`<option ${cur===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
  return `<div class="ah">Select Dealerships</div>
   <div class="afrow"><div class="srch wb" style="width:420px;max-width:100%">${ic('srch')}<input data-in="afSq" placeholder="Search"></div>${sel('afMv','Select MAVP',MAVPS.filter(m=>m!=='Unknown'),a.mv)}${sel('afFr','Select Field Rep',REPS.filter(r=>r!=='Unknown'),a.fr)}</div>
   <div class="tabs" style="margin:2px 0 14px">${[['acc',`Accessible Dealerships (${ACC_N})`],['non',`Non-Accessible Dealerships (${NONACC.length})`]].map(([k,l])=>`<button class="tab ${a.dtab===k?'on':''}" data-act="afDTab" data-v="${k}">${l}</button>`).join('')}</div>
   ${a.dtab==='acc'?`<div class="selbar"><label class="chk" style="padding:0;gap:12px;flex:none"><input type="checkbox" data-act="afSelAll" ${a.all?'checked':''}> <b style="font-weight:600">Select All</b></label><span class="note" style="font-size:13px">Note: Select All is not supported when specific dealerships are deselected or when browsing additional dealerships in the list.</span><span style="margin-left:auto;white-space:nowrap">${n} of ${ACC_N} Selected</span></div>
    <div class="dgrid" id="afopts">${list.map(d=>{const on=a.all||a.stores.has(d.name);return `<label class="dcard chk ${on?'on':''}"><input type="checkbox" data-act="afCard" data-v="${esc(d.name)}" ${on?'checked':''}><span style="flex:1;min-width:0"><b style="display:block">${esc(d.name)}</b><span class="note" style="display:block;font-size:13px">Dealership Id: ${d.id}</span><span class="note" style="display:block;font-size:13px">${d.en} employees</span></span><span class="en">Enabled</span></label>`}).join('')||'<div class="empty" style="grid-column:1/-1;padding:30px"><b>No dealerships match</b></div>'}</div>
    <p class="note" style="margin-top:12px">Prototype lists ${list.length} sample dealerships.</p>`:
   `<div class="dgrid">${NONACC.map(d=>`<div class="dcard chk" style="cursor:not-allowed;opacity:.65"><input type="checkbox" disabled><span style="flex:1;min-width:0"><b style="display:block">${esc(d.name)}</b><span class="note" style="display:block;font-size:13px">Dealership Id: ${d.id}</span><span class="note" style="display:block;font-size:13px">${d.en} employees</span></span><span class="note" style="align-self:flex-end;font-weight:600">Not accessible</span></div>`).join('')}</div>`}`}
function afStep2(a,ppl){const rows=a.all?[{k:'*',n:`All accessible dealerships (${ACC_N})`}]:afStores(a).map(d=>({k:d.name,n:d.name}));
  const radios=`<div class="afrow" style="gap:28px;margin-bottom:6px"><span class="note" style="font-size:14px">Assign To:</span>${[['roles','Specific Departments and Roles'],['users','Specific Users'],['pjr','Partner Job Roles']].map(([k,l])=>`<label class="rad" style="padding:0;font-weight:600"><input type="radio" name="afwho" data-act="afWho" data-v="${k}" ${a.who===k?'checked':''}> ${l}</label>`).join('')}</div>`;
  if(a.who==='roles')return radios+`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin:18px 0 10px"><div class="ah" style="margin:0">Select Departments and Roles</div><div class="srch wb" style="width:330px">${ic('srch')}<input data-in="afDq" placeholder="Search dealership"></div></div>
    <div class="drg"><b>Dealerships (${a.all?ACC_N:rows.length})</b><b>Departments</b><b>Roles</b></div>
    <div id="afdr">${rows.map(r=>{const p=afPer(a,r.k);return `<div class="drg dr" data-n="${esc(r.n.toLowerCase())}"><span style="color:var(--ink2)">${esc(r.n)}</span><button class="msel" data-act="afDepOpen" data-v="${esc(r.k)}"><span>Department</span>${p.deps.size?`<span class="cntb">${p.deps.size}</span>`:''}<span class="car">▾</span></button><button class="msel" data-act="afRoleOpen" data-v="${esc(r.k)}"><span style="${p.roles.size?'':'color:var(--mut);font-weight:400'}">Role</span>${p.roles.size?`<span class="cntb">${p.roles.size}</span>`:''}<span class="car">▾</span></button></div>`}).join('')}</div>`;
  if(a.who==='users')return radios+`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin:18px 0 10px"><div class="ah" style="margin:0">Select Users</div><div class="srch wb" style="width:330px">${ic('srch')}<input data-in="afUq" placeholder="Search users"></div></div>
    ${ppl.length?`<div class="dgrid" id="afopts">${ppl.map(p=>`<label class="dcard chk ${a.users.has(p.k)?'on':''}"><input type="checkbox" data-act="afUser" data-v="${esc(p.k)}" ${a.users.has(p.k)?'checked':''}><span style="flex:1;min-width:0"><b style="display:block">${esc(p.name)}</b><span class="note" style="display:block;font-size:13px">${esc(p.role)}</span><span class="note" style="display:block;font-size:13px">${esc(p.store)}</span></span></label>`).join('')}</div>`:'<div class="empty" style="padding:30px"><b>No sample users at these dealerships</b>Pick another dealership in Step 01.</div>'}`;
  return radios+`<div class="ah" style="margin-top:18px">Select Partner Job Roles</div><p class="note" style="margin:-6px 0 12px">Assigns to everyone holding a partner job role at the selected dealerships.</p>
    <div class="dgrid">${PJR.map(([pt,r])=>`<label class="dcard chk ${a.pjr.has(r)?'on':''}"><input type="checkbox" data-act="afPjr" data-v="${esc(r)}" ${a.pjr.has(r)?'checked':''}><span style="flex:1"><b style="display:block">${esc(r)}</b><span class="note" style="display:block;font-size:13px">${esc(pt)}</span></span></label>`).join('')}</div>`}
function afDepPop(k){const p=afPer(S.af,k);return `<div style="width:300px;padding:6px 0"><label class="chk"><input type="checkbox" data-act="afDepAll" data-v="${esc(k)}" ${p.deps.size===ADEPTS.length?'checked':''}> Select All</label>${ADEPTS.map(d=>`<label class="chk"><input type="checkbox" data-act="afDep" data-k="${esc(k)}" data-v="${esc(d)}" ${p.deps.has(d)?'checked':''}> ${esc(d)}</label>`).join('')}</div>`}
function afRolePop(k){const p=afPer(S.af,k);const opts=ADEPTS.filter(d=>p.deps.has(d)).flatMap(d=>DEPT_ROLES[d]);
  return `<div style="width:340px;padding:6px 0">${opts.length?`<label class="chk"><input type="checkbox" data-act="afRoleAll" data-v="${esc(k)}" ${opts.every(r=>p.roles.has(r))?'checked':''}> Select All</label>`+opts.map(r=>`<label class="chk" title="${esc(r)}"><input type="checkbox" data-act="afRoleP" data-k="${esc(k)}" data-v="${esc(r)}" ${p.roles.has(r)?'checked':''}> <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r)}</span></label>`).join(''):'<div class="note" style="padding:12px 14px">Pick a department first</div>'}</div>`}
const AF_SHARED_ACTIONS={
 afCard:e=>{const a=S.af,v=e.dataset.v;if(a.all){a.all=false;a.stores=new Set(DEALERS.map(d=>d.name))}e.checked?a.stores.add(v):a.stores.delete(v);afRender()},
 afSelAll:e=>{const a=S.af;a.all=e.checked;a.stores=new Set();afRender()},
 afDTab:e=>{S.af.dtab=e.dataset.v;afRender()},
 afWho:e=>{S.af.who=e.dataset.v;afRender()},
 afDepOpen:e=>openPop(e,afDepPop(e.dataset.v)),afRoleOpen:e=>openPop(e,afRolePop(e.dataset.v)),
 afDep:e=>{const k=e.dataset.k,p=afPer(S.af,k),v=e.dataset.v;if(e.checked)p.deps.add(v);else{p.deps.delete(v);DEPT_ROLES[v].forEach(r=>p.roles.delete(r))}afRender();pop.innerHTML=afDepPop(k)},
 afDepAll:e=>{const k=e.dataset.v,p=afPer(S.af,k);p.deps=e.checked?new Set(ADEPTS):new Set();if(!e.checked)p.roles=new Set();afRender();pop.innerHTML=afDepPop(k)},
 afRoleP:e=>{const k=e.dataset.k,p=afPer(S.af,k),v=e.dataset.v;e.checked?p.roles.add(v):p.roles.delete(v);afRender();pop.innerHTML=afRolePop(k)},
 afRoleAll:e=>{const k=e.dataset.v,p=afPer(S.af,k);const opts=ADEPTS.filter(d=>p.deps.has(d)).flatMap(d=>DEPT_ROLES[d]);opts.forEach(r=>e.checked?p.roles.add(r):p.roles.delete(r));afRender();pop.innerHTML=afRolePop(k)},
 afUser:e=>{const v=e.dataset.v;e.checked?S.af.users.add(v):S.af.users.delete(v);afRender()},
 afPjr:e=>{const v=e.dataset.v;e.checked?S.af.pjr.add(v):S.af.pjr.delete(v);afRender()},
 afNext:()=>{closePop();S.af.step++;afRender()},afBack:()=>{closePop();S.af.step--;afRender()},
 afPrevSel:()=>{const a=S.af;const li=x=>`<li style="margin:3px 0">${x}</li>`;
   const who=a.who==='roles'?afKeys(a).map(k=>{const p=afPer(a,k);return li(`<b>${esc(k==='*'?'All accessible dealerships':k)}</b>: ${p.roles.size?[...p.roles].map(esc).join(', '):'<span class="note">no roles yet</span>'}`)}).join(''):a.who==='users'?[...a.users].map(k=>li(esc(k.split('|')[0])+' <span class="note">· '+esc(k.split('|')[1])+'</span>')).join(''):[...a.pjr].map(r=>li(esc(r))).join('');
   modal('Preview Selection',`<div class="note" style="margin-bottom:6px">${a.items.length} content item${a.items.length===1?'':'s'}</div><ul style="margin:0 0 14px;padding-left:18px">${a.items.map(x=>li(esc(x.n))).join('')}</ul>
    <div class="note" style="margin-bottom:6px">${a.who==='roles'?'Dealerships and roles':a.who==='users'?'Users':'Partner job roles'}</div><ul style="margin:0;padding-left:18px">${who||li('<span class="note">Nothing selected yet</span>')}</ul>`);const x=md.querySelector('[data-act=close]');if(x)x.dataset.act='mclose'},
 mclose:()=>{md.classList.remove('on');if(!dr.classList.contains('on'))scrim.classList.remove('on')}
};
/* Baseline Assign flow = production: Assign To → Select Dept/Role/User → Due Date */
function afNew(items){S.af=afBase({items});afRender()}
const bPpl=a=>afStores(a).slice(0,8).flatMap(d=>staff(d).active.slice(0,6).map(p=>({k:p.name+'|'+d.name,name:p.name,role:p.role,store:d.name})));
function afRender(){const a=S.af,st=a.step;let body='',valid=true;
  if(st===0){body=afStep1(a);valid=a.all||a.stores.size>0}
  if(st===1){body=afStep2(a,bPpl(a));valid=afStep2Valid(a)}
  if(st===2){body=`<div class="ah2">Due Date</div><input type="date" class="inp" style="width:min(620px,100%);padding:12px 14px;font-size:14px" data-in="afDd" value="${a.dd}" min="2026-12-07">`;valid=!!a.dd}
  const t=a.items[0]?a.items[0].t:'item';afShell(`${a.items.length} ${t}${a.items.length===1?'':'s'}`,['Assign To','Select Dept/Role/User','Due Date'],st,body,valid,st===2,'Next',afPreviewBase(a))}
function afGo(){const a=S.af;closeAll();S.assign=false;S.sel=new Set();rr();toast(`Assigned ${a.items.length} ${a.items[0].t}${a.items.length===1?'':'s'} (prototype — nothing was saved)`)}
