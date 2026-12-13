"""Build the baseline canvas app (production replica, Hendrick flavour) from the 7 Dec HTML baseline
plus the corrections found walking production on 13 Dec 2026. Output: project/app/baseline-app.js, project/app/baseline.css"""
import re, pathlib, sys
src = pathlib.Path('/home/claude/src/baseline.html').read_text()
css = '\n'.join(re.findall(r'<style>\n?(.*?)</style>', src, flags=re.S))
js = re.search(r'<script>\n\{\n(.*)\n\}\n</script>', src, flags=re.S).group(1)
fails = []
def rep(old, new, count=1, regex=False):
    global js
    n = len(re.findall(old, js, flags=re.S)) if regex else js.count(old)
    if n != count:
        fails.append(f'{n}x (want {count}): {old[:90]!r}'); return
    js = re.sub(old, new, js, flags=re.S) if regex else js.replace(old, new)

# ---------- routing without the URL hash (an artboard can't own the hash) ----------
rep("NAV.map(([k,i,t])=>`<a class=\"nv ${sec===k?'on':''}\" href=\"#${k}\" data-tip=\"${t}\">",
    "NAV.map(([k,i,t])=>`<a class=\"nv ${sec===k?'on':''}\" data-act=\"go\" data-v=\"${k}\" data-tip=\"${t}\">")
rep('<a href="#booster">', '<a data-act="go" data-v="booster">')
rep('<a href="#booster-rocked">', '<a data-act="go" data-v="booster-rocked">')
rep('<a href="#overview">', '<a data-act="go" data-v="overview">')
rep("go:e=>location.hash=e.dataset.v,close:closeAll,back:()=>history.length>1?history.back():location.hash='overview',",
    "go:e=>nav(e.dataset.v),close:closeAll,back:()=>nav(({dealership:'overview','booster-rocked':'booster','booster-product':'booster-rocked','booster-dealer':'booster-rocked'})[cur]||'overview'),")
rep("location.hash='dealership'", "nav('dealership')")
rep("location.hash='booster-product'", "nav('booster-product')")
rep("location.hash='booster-dealer'", "nav('booster-dealer')")
rep("location.hash='overview'", "nav('overview')")
rep("function render(keepScroll){const h=location.hash.slice(1);", "let ROUTE='overview';\nfunction nav(r){ROUTE=r;closeAll();render()}\nfunction render(keepScroll){const h=ROUTE;")
rep("addEventListener('hashchange',()=>{closeAll();render()});\n", "")

# ---------- toasts look like production: white card, top centre, icon ----------
rep("let tt;function toast(m){toastEl.textContent=m;", "let tt;function toast(m,k){toastEl.innerHTML=`<span class=\"tic ${k==='err'?'err':''}\">${k==='err'?'!':'✓'}</span><span>${esc(m)}</span>`;")
css += """
#toast{top:18px;bottom:auto;background:#fff;color:var(--ink);border:1px solid var(--bd);box-shadow:0 8px 24px rgba(16,24,40,.14);display:flex;gap:10px;align-items:center;font-weight:600}
#toast .tic{width:20px;height:20px;border-radius:50%;background:#12B76A;color:#fff;display:grid;place-items:center;font-size:12px;flex:none}
#toast .tic.err{background:#F04438}
.olink{color:var(--p);font-weight:600;cursor:pointer}.olink.off{color:#98A2B3;cursor:default}
.plat{display:flex;gap:6px;align-items:center;font-size:12px}.plat i{font-style:normal;color:var(--mut);width:14px}
.sdx{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lbl{font-size:12px;color:var(--ink2);margin:14px 0 6px;font-weight:600}
.cbx{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--bd);border-radius:6px;padding:8px 10px;font-size:12px;margin:0 8px 8px 0;cursor:pointer;background:#fff}
"""

# ---------- Dealer Performance Overview: Hendrick - VP's 8 columns ----------
rep("h:health(pct)}});", "h:health(pct)}});\n/* production columns added 13 Dec 2026 (sample values) */\nDEALERS.forEach(d=>{const f=n=>((d.i*9301+n*49297)%233280)/233280;Object.assign(d,{gw:Math.round(d.act*(2+f(1)*14)),cw:Math.round(d.act*f(2)*.3),sw:Math.round(d.act*f(3)*6),as:d.act?Math.round(20+f(4)*60):0,cs:d.act?Math.round(5+f(5)*40):0,ms:Math.round(f(6)*20),tlt:+(d.lu*.033).toFixed(1),qz:Math.round(d.act*f(7)*1.5),ax:Math.round(d.act*f(8)),ex:Math.round(d.act*f(9)*.4)})});")
rep("const COLS=[['mavp','MAVP'],['rep','Field Rep'],['en','Enabled Users',1],['act','Active Users',1],['pct','Active Users %',1],['lu','Learning Units',1],['score','RockED Score',1]];",
    # Hendrick - VP shows 8 columns (seen 13 Dec 2026). Index 3 = locked in Manage Data (greyed, can't be hidden).
    # RockED Internal shows 19; those extra values stay on DEALERS but are not shown on the Hendrick flavour.
    "const COLS=[['mavp','MAVP',0,1],['rep','Field Rep',0,1],['en','Enabled Users',1],['act','Active Users',1,1],['pct','Active Users %',1,1],['lu','Learning Units',1,1],['score','RockED Score',1]];")
# Manage Data: locked columns render greyed and disabled, Select All only toggles the free ones
rep("${COLS.map(c=>`<label class=\"chk\"><input type=\"checkbox\" data-act=\"mchk\" data-v=\"${c[0]}\" ${S.hd.includes(c[0])?'':'checked'}> ${c[1]}</label>`).join('')}",
    "${COLS.map(c=>c[3]?`<label class=\"chk\" style=\"opacity:.6\"><input type=\"checkbox\" checked disabled> ${c[1]}</label>`:`<label class=\"chk\"><input type=\"checkbox\" data-act=\"mchk\" data-v=\"${c[0]}\" ${S.hd.includes(c[0])?'':'checked'}> ${c[1]}</label>`).join('')}")
rep("mall:e=>{S.hd=e.checked?[]:COLS.map(c=>c[0]);", "mall:e=>{S.hd=e.checked?[]:COLS.filter(c=>!c[3]).map(c=>c[0]);")
rep(":esc(d[c[0]])}</td>", ":c[0]==='h'?badge(d.h):esc(d[c[0]])}</td>")
rep("<span>${allL}</span>${badge(grpHealth(DEALERS))}", "<span>${allL} ${ic('info','width:14px;color:var(--mut)')}</span>${badge(grpHealth(DEALERS))}")
rep("""tab on">Dealerships</span>""", """tab on">Dealerships ${ic('info','width:14px;color:var(--mut)')}</span>""")

# ---------- Dealership Insights ----------
rep('data-act="toast" data-v="Filters: Departments & Roles, Period"', 'data-act="dFilters"')
rep(r"  if\(T==='Zero Activity'\)body=[^\n]*\n", "  if(T==='Zero Activity')body=bar()+zeroTable(st);\n", regex=True)
rep("""body=`<div class="tabs" style="padding:0 18px">${sub.map(t=>`<button class="tab ${S.cc===t?'on':''}" data-act="cc" data-v="${t}">${t}</button>`).join('')}</div>`;""",
    """body=`<div class="pills" style="padding:14px 18px 0">${sub.map(t=>`<button class="pill ${S.cc===t?'on':''}" data-act="cc" data-v="${t}">${t} ${ic('info','width:13px;color:var(--mut)')}</button>`).join('')}</div>`;""")
rep("""data-act="at" data-v="${t}">${t}</button>`).join('')}</div>`+bar('',2)""", """data-act="at" data-v="${t}">${t}</button>`).join('')}</div>`+bar(`<div class="srch">${ic('srch')}<input placeholder="Search"></div>`,2)""")
rep("'<th>Email</th><th>Login OTP</th><th>OTP Type</th><th>Login OTP Expiry</th>'", "'<th>Email</th><th>Login OTP</th><th>OTP Type</th><th>Login OTP Expiry</th><th>Last Updated At</th>'")
rep("13:50</td></tr>", "13:50</td><td>2026-${['09-22','08-27','08-26','10-03','11-14','11-30'][k]} 13:45</td></tr>")
rep("HND${S.dealer.id}", "${invCode(S.dealer.id)}", count=2)
# learner drawer
rep("const stat=()=>pick(['Passed','Passed','Journey Completed','In Progress','Not Started']);", "const stat=()=>pick(['Passed','Completed','Journey Completed','In Progress','Not Started','Enrolled']);")
rep("s==='In Progress'?'st-prog':'st-ns'", "s==='In Progress'?'st-prog':s==='Enrolled'?'st-jc':'st-ns'")
rep('<button data-act="toast" data-v="Edit user opens here">', '<button data-act="lpen">')
rep('<a data-act="toast" data-v="More stats open here">View More</a></div></div></div>',
    '<a data-act="lvm" data-p="${esc(p.name)}">${S.lvm?\'View Less\':\'View More\'}</a></div></div>${S.lvm?`<div class="ust"><div>App Version<b>${p.ver||\'4.40.1\'}</b></div><div>Push Notifications<b>${p.push?\'Enabled\':\'Disabled\'}</b></div><div>Last Activity<b>2026-12-0${(p.name.length%6)+1}</b></div><div>Last Seen<b>2026-12-07</b></div></div>`:\'\'}</div>')
rep(r"  if\(c==='Assigned Training'\)t=tbl\([^\n]*\n", "  if(c==='Assigned Training')t=assignedChip(pill);\n", regex=True)

# ---------- Content Library ----------
rep('data-act="toast" data-v="Upload an Excel of users to bulk-assign"', 'data-act="uploadX"')
rep("""${K==='ns'?'':'<span class="badge b-grey">Assigned</span>'}""", """<span class="badge b-grey">Assigned</span> <span class="note">Due ${R(1,28)} ${['August','October','December'][R(0,2)]}, 2026</span>""")
rep("""<button class="btn sm">${ic('filt')} Filters <span class="cnt">1</span></button><button class="btn sm">⇅ Sort by</button>""",
    """<button class="btn sm" data-act="csFilters">${ic('filt')} Filters <span class="cnt">1</span></button><button class="btn sm" data-act="toast" data-v="Sort options open here">⇅ Sort by</button>""")
# assign sidecar: departments start empty; due date optional; role before department warns
rep("a.per[k]||(a.per[k]={deps:new Set(ADEPTS),roles:new Set()})", "a.per[k]||(a.per[k]={deps:new Set(),roles:new Set()})")
rep("afRoleOpen:e=>openPop(e,afRolePop(e.dataset.v)),", "afRoleOpen:e=>{if(!afPer(S.af,e.dataset.v).deps.size){toast('Please select a department first','err');return}openPop(e,afRolePop(e.dataset.v))},")
rep("valid=!!a.dd}", "valid=true/* production: due date is optional */}")
rep("b.disabled=!v)", "b.disabled=false)")

# ---------- Booster: aggregates as of 13 Dec ----------
rep("'7 Nov – 6 Dec, 2026'", "'13 Nov – 12 Dec, 2026'")
rep("'Products Showed Growth','3/7'", "'Products Showed Growth','5/7'")
rep("'Active Users','7/72'", "'Active Users','8/72'")
rep("'Active Users','2/24'", "'Active Users','3/24'")
rep("'CSI Data Synced','2/2'", "'CSI Data Synced','0/2'")
rep("'Data Sync Issues','0/2',1,'#039855'", "'Data Sync Issues','2/2',1,'#D92D20'")

# ---------- Reports ----------
rep("""${ic('bars','width:16px;color:var(--ink2);margin-right:8px')}${esc(r.n)}""", """${ic(/User Activity/.test(r.n)?'users':'bars','width:16px;color:var(--ink2);margin-right:8px')}${esc(r.n)}""")
rep("""<td>${r.fmts.map(""", """<td>${r.created>=SCH_NOW?`<span class="note" style="display:flex;gap:8px;align-items:center">${fileIco('na')} Available after first run</span>`:r.fmts.map(""", count=2)
rep("""<a data-act="schHist" data-v="${r.id}">Sent History</a>""", """${r.created<SCH_NOW?`<a data-act="schHist" data-v="${r.id}">Sent History</a>`:'<span class="olink off">Sent History</span>'}""")
rep("""fill="${f==='pdf'?'#E5484D':'#4CAF50'}"/>""", """fill="${f==='pdf'?'#E5484D':f==='na'?'#98A2B3':'#4CAF50'}"/>""")
rep("""fill="${f==='pdf'?'#F7A1A3':'#A5D6A7'}"/><text x="7.5" y="14" font-size="4.6" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">${f==='pdf'?'PDF':'XLS'}</text>""",
    """fill="${f==='pdf'?'#F7A1A3':f==='na'?'#D0D5DD':'#A5D6A7'}"/><text x="7.5" y="14" font-size="4.6" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">${f==='pdf'?'PDF':f==='na'?'':'XLS'}</text>""")
rep("doExport:()=>{closePop();S.exports.unshift({n:S.xt,d:S.dash,p:S.period,t:new Date().toLocaleString()});",
    "doExport:()=>{closePop();S.exports.unshift(mkExport(S.xt.replace(/ Report$/,''),'xlsx'));")

# replace whole functions
def replace_fn(name, new):
    global js
    m = re.search(r'^function ' + re.escape(name) + r'\(.*?(?=^(?:function |const |let |/\* -|document\.|A\.|Object\.assign|S\.|\$\(|render\(\)))', js, flags=re.S | re.M)
    if not m: fails.append('function not found: ' + name); return
    js = js[:m.start()] + new.strip() + '\n' + js[m.end():]

replace_fn('reports', r"""
function reports(){const tabs=`<div style="background:#fff;border-bottom:1px solid var(--bd)"><div class="tabs" style="padding:0 18px;border:0">${[['one','One Time Exports'],['sch','Scheduled Reports']].map(([k,l])=>`<button class="tab ${S.rTab===k?'on':''}" data-act="rtab" data-v="${k}">${l}</button>`).join('')}</div></div>`;
  if(S.rTab==='sch')return hdr('Reports',{search:false,refresh:1})+tabs+`<div class="band">${schView()}</div>`;
  const q=(S.exQ||'').toLowerCase();const L=S.exports.filter(r=>!q||(r.n+' '+r.file).toLowerCase().includes(q));
  return hdr('Reports',{search:false,refresh:1})+tabs+`<div class="band"><div style="display:flex;gap:10px;margin-bottom:16px"><div class="srch" style="background:#fff;border:1px solid var(--bd);width:300px">${ic('srch')}<input data-in="exQ" placeholder="Search Report" value="${esc(S.exQ||'')}"></div><button class="btn" data-act="exFilters">${ic('filt')} Filters</button></div>
  <div class="card" style="overflow:hidden">${L.length?tbl('<th>Report Name</th><th>Report</th><th>Period</th><th class="s">Generated On <span class="ar">↓</span></th><th>Action</th>',L.map(r=>`<tr><td style="white-space:nowrap">${ic(/User Activity/.test(r.n)?'users':'bars','width:16px;color:var(--ink2);margin-right:8px')}${esc(r.n)}</td><td><span style="display:flex;gap:8px;align-items:center">${fileIco(r.type==='pdf'?'pdf':'xls')}<a data-act="toast" data-v="Downloads are disabled in the prototype" style="text-decoration:underline">${esc(r.file)}</a></span></td><td style="white-space:nowrap">${esc(r.p)}</td><td style="white-space:nowrap">${esc(r.t)}</td><td><a data-act="toast" data-v="Report resent to your email">Resend</a></td></tr>`).join(''))+`<div class="tf"><span>Rows per page: &nbsp;10 ▾</span><span>1–${L.length} of ${L.length}</span><span class="pg">${ic('back','width:16px')}${ic('right','width:16px')}</span></div>`:
  `<div class="empty" style="padding:80px 20px"><b>${q?'No reports match your search':'No exports yet'}</b>${q?'Try another name':'Your downloads will appear here'}</div>`}</div></div>`}
""")

replace_fn('schedDrawer', r"""
function schedDrawer(){const d=S.sd,w=d.freq==='w',m=d.freq==='m';const ok=d.freq&&(w?d.days.size:d.mdays.size)&&d.time&&d.rec.size&&d.types.size;
  const cb=(on,act,v,l)=>`<label class="cbx"><input type="checkbox" data-act="${act}" data-v="${esc(v)}" ${on?'checked':''} style="accent-color:var(--p)"> ${l}</label>`;
  const times=Array.from({length:48},(_,i)=>tm([Math.floor(i/2),i%2?30:0]));
  drawer(`${S.editSch?'Edit Schedule':'Schedule '+esc(S.xt)}`,`<div class="note" style="margin-bottom:8px">Select Frequency:</div><div class="sdx">${[['w','Every Week','Choose a day of the week'],['m','Every Month','Choose a day or occurence']].map(([k,t,s])=>`<label class="card" style="padding:14px;display:flex;gap:10px;cursor:pointer;${d.freq===k?'border-color:var(--p);background:var(--p50)':''}"><input type="radio" name="fq" data-act="freq" data-v="${k}" ${d.freq===k?'checked':''} style="accent-color:var(--p)"><span><b>${t}</b><div class="note">${s}</div></span></label>`).join('')}</div>
  ${w?`<div class="lbl">Every Week On</div><div>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>cb(d.days.has(x),'day',x,x)).join('')}</div>`:''}
  ${m?`<div class="lbl">Every Month On</div><div>${['1st of every month','15th of every month','Last day of the month','2nd Monday of every month'].map(x=>cb(d.mdays.has(x),'sdM',x,x)).join('')}</div>`:''}
  ${d.freq?`<div class="lbl" style="font-size:13px;color:var(--ink)">Select Time Period</div><div class="sdx"><label><div class="note">Start Date</div><input type="date" class="inp" style="width:100%" data-in="sdStart" value="${d.start}"></label><label><div class="note">End Date</div><input type="date" class="inp" style="width:100%" data-in="sdEnd" value="${d.end}"></label></div>
  <div class="note" style="margin-top:12px">Send at EST</div><select class="inp" style="width:50%" data-in="sdTime"><option value="">Select Time</option>${times.map(t=>`<option ${d.time===t?'selected':''}>${t}</option>`).join('')}</select>
  <div class="lbl" style="font-size:13px;color:var(--ink)">Recipients</div><button class="msel" style="width:50%" data-act="sdRecOpen">${d.rec.size?`${d.rec.size} user${d.rec.size>1?'s':''} selected`:'<span style="color:var(--mut);font-weight:400">Select Users</span>'}<span class="car">▾</span></button>
  <div class="lbl" style="font-size:13px;color:var(--ink)">Select Report Type</div><div>${cb(d.types.has('pdf'),'sdType','pdf','PDF')}${cb(d.types.has('xls'),'sdType','xls','Excel')}</div>`:''}`,
  `<button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="doSched" ${ok?'':'disabled'}>Schedule Report</button>`)}
""")

# ---------- new helpers and actions (production behaviour found on 13 Dec 2026) ----------
extra = r"""
/* ---------- production sync 13 Dec 2026: helpers ---------- */
const invCode=id=>((id*7919+104729).toString(36)+'qxw').slice(0,6);
const REC_USERS=FN.slice(0,14).map((f,i)=>f+' '+LN[i]);
function mkExport(n,type){const d=new Date(2026,11,7,4+S.exports.length,10);return {n,type,file:n.replace(/ /g,'_')+'_'+((S.exports.length+1)*2654435761>>>0).toString(16).slice(0,8)+'.'+(type==='pdf'?'pdf':'xlsx'),p:'2026-12-01 - 2026-12-0'+(6-Math.min(4,S.exports.length)),t:fmtD2(d)+' | '+tm([d.getHours(),d.getMinutes()])}}
S.exports=[mkExport('Content Consumption','xlsx')];
S.nudged=new Set();S.sd={freq:null,days:new Set(),mdays:new Set(),start:'2026-12-07',end:'',time:'',rec:new Set(),types:new Set()};
function zeroTable(st){const L=st.zero.slice().sort((a,b)=>parseInt(b.inact)-parseInt(a.inact));
  const day=n=>{const d=new Date(2026,11,7-n);return `${String(d.getDate()).padStart(2,'0')} ${d.toLocaleDateString('en-US',{month:'long'})}, ${d.getFullYear()}`};
  const plat=p=>`<div class="plat"><i>🤖</i>${p.push?'<span style="color:var(--grn)">On</span>':'<span style="color:var(--mut)">Off</span>'}</div><div class="plat"><i></i>${p.name.length%2?'<span style="color:var(--grn)">On</span>':'<span style="color:var(--mut)">Off</span>'}</div>`;
  const ver=p=>`<div style="font-size:12px">${p.ver||'--'}</div><div style="font-size:12px">${p.ver?(p.name.length%3?'4.40.0':'4.39.0'):'--'}</div>`;
  const act=p=>{const done=S.nudged.has(p.name);const n=p.name.length%4;return `${done?'<span class="olink off">Nudged for today</span>':`<a class="olink" data-act="nudge1" data-v="${esc(p.name)}">${ic('nudge','width:14px;height:14px')} Nudge</a>`}<small class="note" style="display:block">Last nudged ${done?'07 Dec, 2026 | 9:00 AM':['08 Oct, 2026 | 3:16 AM','26 Nov, 2026 | 5:20 AM','26 Oct, 2026 | 3:13 AM','08 Oct, 2026 | 3:16 AM'][n]}</small>`};
  return tbl(`<th>Employee Name (${L.length})</th><th>Role</th><th class="s">Inactivity <span class="ar">↓</span></th><th>Push Notifications</th><th>App Version</th><th style="min-width:230px">Action <a class="olink" style="float:right" data-act="nudgeAll">Nudge All</a></th>`,
    L.map(p=>`<tr>${who(p)}<td>${esc(p.role)}</td><td style="white-space:nowrap">${parseInt(p.inact)} days<small class="note" style="display:block">Last Seen ${day(parseInt(p.inact))} |</small></td><td>${plat(p)}</td><td>${ver(p)}</td><td>${act(p)}</td></tr>`).join(''),tfoot(L.length))}
function assignedChip(pill){const sub=['Certification','Collection','Journey','AI Exercise'],k=S.chip2||'Certification';
  const chips=`<div class="pills" style="padding:12px 12px 0">${sub.map(x=>`<button class="pill ${k===x?'on':''}" data-act="chip2" data-v="${x}">${x} (${x==='Certification'?1:0})</button>`).join('')}</div><div style="padding:10px 12px"><button class="btn sm" data-act="toast" data-v="Filters: Completion Date, Due Date">${ic('filt')} Filters</button></div>`;
  return chips+(k==='Certification'?tbl('<th>Code</th><th>Certification Name</th><th>Assigned By</th><th>Due Date</th><th>Completion Status</th><th class="n">Exam Score</th><th>Completed On</th><th>Last Activity</th>',`<tr><td>CC3540</td><td>Hendrick Inbound Sales Call Certification</td><td>Hendrick University</td><td>2026-09-08</td><td>${pill('Passed')}</td><td class="n">90/100</td><td>2026-09-08</td><td>2026-09-08</td></tr>`):`<div class="empty"><b>No completion data for this view.</b>Try another tab, search, or filters.</div>`)}
const subPop=(title,items)=>`<div style="width:300px;padding:6px 0"><div class="cap">${title}</div>${items.map(x=>`<label class="chk"><input type="checkbox"> ${esc(x)}</label>`).join('')}<div class="pf"><button class="btn sm" data-act="closepop">Reset</button><button class="btn sm pri" data-act="closepop">Apply</button></div></div>`;
Object.assign(A,{
 nudge1:e=>{S.nudged.add(e.dataset.v);rr();toast('User has been nudged successfully.')},
 nudgeAll:()=>modal('Confirm Nudge All','<p style="margin-top:0">You are about to nudge all inactive users. This action will send a notification and an email to all the inactive users.</p>','<button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="nudgeAllGo">Confirm</button>'),
 nudgeAllGo:()=>{staff(S.dealer).zero.forEach(p=>S.nudged.add(p.name));closeAll();rr();toast('All inactive users have been nudged.')},
 emailRep:()=>toast('Report Emailed Successfully'),
 dFilters:e=>openPop(e,`<div class="fl"><div class="col"><div class="hd">Filter by <a data-act="closepop">Reset</a></div><button class="mi" data-act="dfSub" data-v="dr">Departments &amp; Roles ${ic('right','width:14px')}</button><button class="mi" data-act="dfSub" data-v="pe">Period <span style="display:flex;gap:6px;align-items:center"><span class="cnt">1</span>${ic('right','width:14px')}</span></button></div></div>`),
 dfSub:e=>{const html=e.dataset.v==='dr'?`<div class="col" style="width:280px"><label class="chk"><input type="checkbox"> <b>Select All</b></label>${ADEPTS.map(d=>`<label class="chk"><input type="checkbox"> ${esc(d)}</label>`).join('')}<div class="cap">ROLES</div><label class="chk"><input type="checkbox"> <b>Select All</b></label>${DEPT_ROLES.Sales.map(r=>`<label class="chk"><input type="checkbox"> ${esc(r)}</label>`).join('')}<div class="pf"><button class="btn sm" data-act="closepop">Reset</button><button class="btn sm pri" data-act="closepop">Apply</button></div></div>`:`<div class="col">${PERIODS.map(p=>`<button class="mi ${S.period===p?'sel on':''}" data-act="period" data-v="${p}">${p}</button>`).join('')}</div>`;
   const fl=pop.querySelector('.fl');fl.querySelectorAll('.col').forEach((c,i)=>i&&c.remove());fl.insertAdjacentHTML('beforeend',html)},
 lvm:e=>{S.lvm=!S.lvm;learnerDrawer(e.dataset.p)},
 lpen:e=>openPop(e,`<button class="mi" data-act="toast" data-v="Disable user (prototype)">Disable User</button><button class="mi" data-act="toast" data-v="Change role (prototype)">Change Role ${ic('right','width:14px')}</button>`),
 chip2:e=>{S.chip2=e.dataset.v;const n=dr.querySelector('.uhd b');learnerDrawer(n?n.textContent:'')},
 uploadX:()=>drawer('Assign',`<div class="sdx"><label><div class="lbl" style="margin-top:0">User Identifier *</div><select class="inp" style="width:100%"><option>Select</option><option>Email</option><option>External ID</option></select></label><label><div class="lbl" style="margin-top:0">Course Identifier *</div><select class="inp" style="width:100%"><option>Select</option><option>Content Code</option><option>Content ID</option></select></label></div>`,`<button class="btn" data-act="close">Cancel</button><button class="btn pri" disabled>Assign</button>`),
 csFilters:e=>openPop(e,`<div class="fl"><div class="col"><div class="hd">Filter by <a data-act="closepop">Reset</a></div>${['Countries','Dealerships','Departments & Roles','Completion Date','Assignment Status','Due Date'].map(x=>`<button class="mi" data-act="csSub" data-v="${esc(x)}">${esc(x)}<span style="display:flex;gap:6px;align-items:center">${x==='Completion Date'?'<span class="cnt">1</span>':''}${ic('right','width:14px')}</span></button>`).join('')}</div></div>`,'right'),
 csSub:e=>{const v=e.dataset.v;const lists={'Countries':MAVPS.filter(m=>m!=='Unknown'),'Dealerships':DEALERS.slice(0,8).map(d=>d.name),'Departments & Roles':ADEPTS,'Assignment Status':['All Users','Assigned Users','Not Assigned Users'],'Completion Date':['This Week','Last Week','This Month (MTD)','Last Month','This Quarter','Last Quarter','Last 6 Months','Last 12 Months','Year To Date (YTD)','+ Custom Date'],'Due Date':['This Week','Last Week','This Month (MTD)','Last Month','This Quarter','Last Quarter','Last 6 Months','+ Custom Date']};
   const fl=pop.querySelector('.fl');fl.querySelectorAll('.col').forEach((c,i)=>i&&c.remove());fl.insertAdjacentHTML('beforeend',`<div class="col" style="width:260px">${/Date|Status/.test(v)?lists[v].map(x=>`<button class="mi">${esc(x)}</button>`).join(''):`<label class="chk"><input type="checkbox"> <b>Select All</b></label>${lists[v].map(x=>`<label class="chk"><input type="checkbox"> ${esc(x)}</label>`).join('')}<div class="pf"><button class="btn sm" data-act="closepop">Reset</button><button class="btn sm pri" data-act="closepop">Apply</button></div>`}</div>`)},
 exFilters:e=>openPop(e,`<div class="fl"><div class="col"><div class="hd">Filter by <a data-act="closepop">Reset</a></div>${['Period','Category','Generated On','File Type'].map(x=>`<button class="mi" data-act="exSub" data-v="${x}">${x} ${ic('right','width:14px')}</button>`).join('')}</div></div>`),
 exSub:e=>{const v=e.dataset.v;const L={Category:['Dealer Engagement','User Activity','Assigned Training','Content Completion'],'File Type':['PDF','Excel']};const fl=pop.querySelector('.fl');fl.querySelectorAll('.col').forEach((c,i)=>i&&c.remove());
   fl.insertAdjacentHTML('beforeend',`<div class="col" style="width:240px">${L[v]?`<label class="chk"><input type="checkbox"> <b>Select All</b></label>${L[v].map(x=>`<label class="chk"><input type="checkbox"> ${x}</label>`).join('')}<div class="pf"><button class="btn sm" data-act="closepop">Reset</button><button class="btn sm pri" data-act="closepop">Apply</button></div>`:v==='Period'?`<div style="padding:12px"><input type="month" class="inp" value="2026-12"></div>`:['This Week','Last Week','This Month','Last Month','This Quarter','Last Quarter','+ Custom Date'].map(x=>`<button class="mi">${x}</button>`).join('')}</div>`)},
 schedule:()=>{closePop();S.editSch=null;S.sd={freq:null,days:new Set(),mdays:new Set(),start:'2026-12-07',end:'',time:'',rec:new Set(),types:new Set()};schedDrawer()},
 freq:e=>{S.sd.freq=e.dataset.v;schedDrawer()},
 day:e=>{const s=S.sd.days,v=e.dataset.v;s.has(v)?s.delete(v):s.add(v);schedDrawer()},
 sdM:e=>{const s=S.sd.mdays,v=e.dataset.v;s.has(v)?s.delete(v):s.add(v);schedDrawer()},
 sdType:e=>{const s=S.sd.types,v=e.dataset.v;s.has(v)?s.delete(v):s.add(v);schedDrawer()},
 sdRecOpen:e=>openPop(e,`<div style="width:320px"><div class="srch" style="margin:10px;width:auto">${ic('srch')}<input placeholder="Search User"></div><label class="chk"><input type="checkbox" data-act="sdRecAll" ${S.sd.rec.size===REC_USERS.length?'checked':''}> <b>Select All</b></label><div style="max-height:240px;overflow:auto">${REC_USERS.map(u=>`<label class="chk"><input type="checkbox" data-act="sdRec" data-v="${esc(u)}" ${S.sd.rec.has(u)?'checked':''}> ${esc(u)}</label>`).join('')}</div><div class="pf"><button class="btn sm" data-act="sdRecReset">Reset</button><button class="btn sm pri" data-act="sdRecApply">Apply</button></div></div>`),
 sdRec:e=>{const s=S.sd.rec,v=e.dataset.v;e.checked?s.add(v):s.delete(v)},
 sdRecAll:e=>{S.sd.rec=e.checked?new Set(REC_USERS):new Set();pop.querySelectorAll('[data-act=sdRec]').forEach(c=>c.checked=e.checked)},
 sdRecReset:()=>{S.sd.rec=new Set();closePop();schedDrawer()},sdRecApply:()=>{closePop();schedDrawer()},
 doSched:()=>{const d=S.sd,h=(()=>{const m=/(\d+):(\d+) (AM|PM)/.exec(d.time);let H=+m[1]%12+(m[3]==='PM'?12:0);return [H,+m[2]]})();
   const o={n:S.xt,rep:S.xt.replace(/ Report$/,''),freq:d.freq,day:d.freq==='w'?[...d.days][0]:({'1st of every month':'1','15th of every month':'15','Last day of the month':'28','2nd Monday of every month':'8'})[[...d.mdays][0]],time:h,rec:d.rec.size,fmts:[...d.types]};S.rTab='sch';
   if(S.editSch){Object.assign(S.scheds.find(r=>r.id===S.editSch),o);S.editSch=null;closeAll();if(cur==='reports')rr();toast('Schedule updated')}
   else{S.scheds.push(mkSched(o));closeAll();if(cur==='reports')rr();toast('Report scheduled successfully')}},
 schEdit:e=>{const r=S.scheds.find(x=>x.id===+e.dataset.v);S.editSch=r.id;S.xt=r.n;S.sd={freq:r.freq,days:new Set(r.freq==='w'?[r.day]:[]),mdays:new Set(r.freq==='m'?['1st of every month']:[]),start:'2026-10-01',end:'',time:tm(r.time),rec:new Set(REC_USERS.slice(0,r.rec)),types:new Set(r.fmts)};schedDrawer()},
 period:e=>{const v=e.dataset.v;if(v==='+ Custom Date'){closePop();modal('Select Date Range',`<div class="sdx" style="margin-bottom:14px"><input type="date" class="inp" value="2026-12-07"><input type="date" class="inp" placeholder="End"></div><p class="note">Future dates can't be picked.</p>`,`<button class="btn" data-act="close">Clear</button><button class="btn pri" data-act="close">Apply</button>`);return}S.period=v;closePop();rr();toast(`Period: ${S.period}`)}
});
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(!k)return;const v=e.target.value;
  if(k==='sdStart'){S.sd.start=v}if(k==='sdEnd'){S.sd.end=v}if(k==='sdTime'){S.sd.time=v;schedDrawer()}
  if(k==='exQ'){S.exQ=v;const pos=e.target.selectionStart;rr();const i=$('[data-in=exQ]');i.focus();i.setSelectionRange(pos,pos)}});
/* ---------- story-layer adapter (Layer 2): the only contract with the shared story player ---------- */
window.PROTO={name:'Insights baseline (production replica)',ready:true,routes:()=>ROUTES,route:()=>cur,go:r=>nav(r),state:()=>S,refresh(){closeAll();render(true)},close:()=>closeAll(),dock:['#drawer','#cpTab','#cp'],setups:{}};
"""
rep("$('#cp').innerHTML=", extra + "\n$('#cp').innerHTML=")
if fails:
    print('FAILED:'); [print(' -', f) for f in fails]; sys.exit(1)
out = pathlib.Path('/home/claude/baseline-build/project/app'); out.mkdir(parents=True, exist_ok=True)
(out / 'baseline-app.js').write_text("/* Insights baseline: production replica (Hendrick - VP Dashboard flavour). Synced from insights.rocked.us on 13 Dec 2026.\n   Runs inside a Claude Design artboard: Main.dc.html mounts the shell markup, then calls window.__bootBaseline(). */\nwindow.__bootBaseline=function(){\n" + js + "\n};\n")
(out / 'baseline.css').write_text(css)
print('ok', len(js))
