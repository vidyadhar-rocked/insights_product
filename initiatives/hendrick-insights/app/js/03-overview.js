/* ---------- overview ---------- */
const COLS=[['mavp','MAVP'],['rep','Field Rep'],['grp','Group'],['en','Enabled Users',1],['act','Active Users',1],['pct','Active Users %',1],['lu','Learning Units',1],['score','RockED Score',1]];
function rowsOv(){let r=DEALERS;const f=S.f;
  if(S.lsel!=='ALL'){r=r.filter(d=>S.left==='MAVP'?d.mavp===S.lsel:S.left==='Field Representatives'?d.rep===S.lsel:d.grp===S.lsel)}
  if(f.mavp.length)r=r.filter(d=>f.mavp.includes(d.mavp));if(f.rep.length)r=r.filter(d=>f.rep.includes(d.rep));if(f.grp.length)r=r.filter(d=>f.grp.includes(d.grp));if(f.health.length)r=r.filter(d=>f.health.includes(d.h));
  if(S.q)r=r.filter(d=>d.name.toLowerCase().includes(S.q.toLowerCase()));return sorted(r)}
function grpHealth(list){const en=list.reduce((s,d)=>s+d.en,0),a=list.reduce((s,d)=>s+d.act,0);return health(en?a/en*100:0)}
function overview(){const fc=1+['mavp','rep','grp','health'].filter(k=>S.f[k].length).length;
  const items=S.left==='MAVP'?MAVPS:S.left==='Field Representatives'?REPS:GROUPS;
  const key=S.left==='MAVP'?'mavp':S.left==='Field Representatives'?'rep':'grp';
  const allL=S.left==='MAVP'?'ALL MAVP':S.left==='Field Representatives'?'ALL Field Reps':'ALL Groups';
  const rows=rowsOv();const vis=COLS.filter(c=>!S.hide.includes(c[0]));
  return hdr('Dealer Performance Overview',{info:1,refresh:1})+
  `<div class="tool"><button class="fbtn" data-act="filters">${ic('filt')} Filters <span class="cnt">${fc}</span></button><button class="btn" data-act="exportMenu">${ic('doc')} Export Data ${ic('down')}</button></div>
  <div class="band"><h3 class="sec-t">Dashboard Overview</h3><div class="kpis">
   <div class="kpi"><div><div class="l">Onboarded Dealerships <span class="ok">${ic('chk','width:14px')}</span> <span class="badge b-good">Good</span></div><div class="v">117 of 119 <small>(98.3%)</small></div></div><div class="ic" style="background:#EEF4FF;color:#3538CD">${ic('dash')}</div></div>
   <div class="kpi"><div><div class="l">Active Users <span class="badge b-bad">Below Average</span></div><div class="v">611 of 10612 <small>(5.8%)</small></div></div><div class="ic" style="background:#FDF2FA;color:#C11574">${ic('users')}</div></div>
   <div class="kpi"><div><div class="l">Total Learning Units <span class="ok">${ic('chk','width:14px')}</span></div><div class="v">9713 LUs</div></div><div class="ic" style="background:var(--p100);color:var(--p)">${ic('lu')}</div></div>
   <div class="kpi"><div><div class="l">Total Learning Time</div><div class="v">323.8 Hours</div></div><div class="ic" style="background:var(--p100);color:var(--p)">${ic('clock')}</div></div>
  </div><p class="note" style="margin:8px 0 0">Period: ${esc(S.period)}</p></div>
  <div class="split"><div class="lp"><div class="tabs">${['MAVP','Field Representatives','Group'].map(t=>`<button class="tab ${S.left===t?'on':''}" data-act="left" data-v="${t}">${t}</button>`).join('')}</div>
   <div class="ll"><button class="li ${S.lsel==='ALL'?'on':''}" data-act="lsel" data-v="ALL"><span>${allL}</span>${badge(grpHealth(DEALERS))}</button>${items.map(n=>{const g=DEALERS.filter(d=>d[key]===n);return `<button class="li ${S.lsel===n?'on':''}" data-act="lsel" data-v="${esc(n)}"><span title="${esc(n)}">${esc(n)}${key==='grp'?` <small class="note" style="font-weight:400">· ${g.length} stores</small>`:''}</span>${badge(g.length?grpHealth(g):'Below Average')}</button>`}).join('')}</div></div>
   <div class="rp"><div class="tabs"><span class="tab on">Dealerships</span></div>
    <div class="rbar"><div class="srch">${ic('srch')}<input data-in="tq" placeholder="Search" value="${esc(S.q)}"></div><button class="btn" data-act="manage">${ic('bars')} Manage Data (${vis.length+1} columns) ${ic('down')}</button></div>
    <div class="card" style="overflow:hidden"><div class="tw"><table class="t"><thead><tr>${sortTh('name','Dealership Name')}${vis.map(c=>sortTh(c[0],c[1],c[2])).join('')}</tr></thead><tbody id="ovb">${ovBody(rows,vis)}</tbody></table></div>${tfoot(rows.length,rows.length===DEALERS.length?119:rows.length)}</div>
    <p class="note">Showing ${DEALERS.length} of 119 stores in the prototype. Store-level figures below the KPI cards are sample values.</p></div></div>`}
function ovBody(rows,vis){return rows.map(d=>`<tr class="${d.h==='Below Average'?'flag':''}"><td style="min-width:230px"><a data-act="dealer" data-v="${d.i}" title="${esc(d.name)}">${esc(d.name)}</a></td>${vis.map(c=>`<td style="white-space:nowrap" class="${c[2]?'n':''}">${c[0]==='rep'&&d.rep.includes('Field Rep')?`<a>${esc(d.rep)}</a>`:esc(d[c[0]])}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${vis.length+1}" class="empty"><b>No dealerships match</b>Try clearing filters</td></tr>`}
