/* ---------- Reports › Content Analytics (F1 dashboard, F2 rooftop view, F3 item stats) ----------
   Consumption of all content (assigned or not). Sample data, scaled so "This Month" for the whole group matches the
   dashboard (611 active users, 9,713 learning units); a rooftop scope uses that store's own active users and LUs. */
const CTYPES=[['Stories','#622FEE'],['Guides','#0E9384'],['Journeys','#2E90FA'],['Collections','#EE46BC'],['Certifications','#344054'],['AI Exercises','#66C61C']];
const TCOL=Object.fromEntries(CTYPES);
const VIDEO=t=>t==='Stories'||t==='Guides';
const DSH={'Sales':.55,'Service & Parts':.25,'F&I / CNAC':.08,'Leadership/Corporate':.12};
const PF={'Last Week':1,'This Month (MTD)':1,'Last Month':4.3,'Last 30 days':4.3,'This Quarter':9.6,'Last Quarter':13,'YTD':48};
const CAT=(()=>{const L=[];const add=(t,names,dept,dur)=>names.forEach((n,i)=>L.push({n,t,dept:Array.isArray(dept)?dept[i%dept.length]:dept,dur:dur?dur[i%dur.length]:0}));
  add('Stories',['Why Customers Leave the Service Drive','The 3-Minute Walkaround','From Lot Porter to General Manager','EV Myths Your Customers Believe','The Follow-Up Call That Saved the Deal'],['Service & Parts','Sales','Leadership/Corporate','Sales','Sales'],[4,3,6,5,4]);
  add('Guides',['Handling Price Objections on the Phone','Presenting Vehicle Service Contracts','Tire Tread Depth, Explained','Brake Inspection Talk Track','Setting the First Appointment','Appraising a Trade-In'],['Sales','F&I / CNAC','Service & Parts','Service & Parts','Sales','Sales'],[3,4,2,3,3,4]);
  add('Journeys',JOURNEYS,['Sales','Service & Parts','Sales','Sales','Sales','Sales']);
  add('Collections',COLLS,['Leadership/Corporate','Sales','Service & Parts','Sales']);
  add('Certifications',CERTS.slice(0,6).map(c=>c[1]),'Sales');
  add('AI Exercises',AIX,'Sales');
  L.forEach(x=>{const h=hh('cat'+x.n);x.w=({Stories:2.2,Guides:1.8,Resources:.8,'AI Exercises':.9,Journeys:1,Collections:.5,Certifications:.6})[x.t]*(.5+(h%100)/100);
    x.cr=x.t==='Resources'?1:.35+(h%55)/100;x.tr=.72+((h>>3)%60)/100});return L})();
function caScope(f){const st=f.store?DEALERS.filter(d=>d.name===f.store):(f.mavp||f.grp)?DEALERS.filter(d=>(!f.mavp||d.mavp===f.mavp)&&(!f.grp||d.grp===f.grp)):null;
  return {st,key:st?st.map(d=>d.name).join('|'):'',A:st?st.reduce((s,d)=>s+d.act,0):611,LU:st?st.reduce((s,d)=>s+d.lu,0):9713}}
function caData(f){const sc=caScope(f),pf=PF[f.period],dsh=f.dept?DSH[f.dept]:1;
  const LUall=sc.LU*pf*dsh,Hall=LUall*323.8/9713,T=LUall/1.18;
  const raw=CAT.map(x=>x.w*(f.dept?(x.dept===f.dept?.7:.1):1)*(sc.key?.55+(hh(sc.key+x.n)%90)/100:1));const R=raw.reduce((a,v)=>a+v,0)||1;
  const items=CAT.map((x,i)=>{const v=T*raw[i]/R,tr=x.tr*(sc.key?.9+(hh(sc.key+x.n+'t')%25)/100:1);
    const rate=Math.min(.98,x.cr*(sc.key?.75+(hh(sc.key+x.n+'r')%50)/100:1)*(f.dept?.8+(hh(f.dept+x.n)%35)/100:1)),wp=VIDEO(x.t)?rate*.9+.08:null;
    const min=VIDEO(x.t)?x.dur*wp:({Journeys:12,Collections:15,Certifications:20,'AI Exercises':6})[x.t]*.6;
    const uniq=Math.round(v*.72);return {...x,v,uniq,ucomp:Math.round(uniq*rate),rate,rawH:v*min/60,tr}});
  const Hs=items.reduce((a,x)=>a+x.rawH,0)||1,Us=items.reduce((a,x)=>a+x.ucomp,0)||1;
  items.forEach(x=>{x.hrs=x.rawH*Hall/Hs;x.lus=LUall*x.ucomp/Us});
  const shown=items.filter(x=>!f.types.length||f.types.includes(x.t));
  const LU=shown.reduce((a,x)=>a+x.lus,0),H=shown.reduce((a,x)=>a+x.hrs,0);
  return {sc,items,shown,LU,LUp:shown.reduce((a,x)=>a+x.lus/x.tr,0),H,Hp:shown.reduce((a,x)=>a+x.hrs/x.tr,0),tr:LU/(shown.reduce((a,x)=>a+x.lus/x.tr,0)||1)}}
function caBuckets(p){const days=(a,n)=>Array.from({length:n},(_,i)=>addD(a,i)).map(d=>({l:d.toLocaleDateString('en-US',{month:'short',day:'numeric'}),w:[0,6].includes(d.getDay())?.45:1}));
  const weeks=(a,n,last)=>Array.from({length:n},(_,i)=>({l:addD(a,7*i).toLocaleDateString('en-US',{month:'short',day:'numeric'}),w:i===n-1?last:1}));
  if(p==='This Month (MTD)')return days(new Date(2026,11,1),7);if(p==='Last Week')return days(new Date(2026,10,30),7);
  if(p==='Last Month')return days(new Date(2026,10,1),30);if(p==='Last 30 days')return days(new Date(2026,10,8),30);
  if(p==='This Quarter'){const w=weeks(new Date(2026,9,5),10,.15);w[9].l+=' (so far)';return w}if(p==='Last Quarter')return weeks(new Date(2026,6,6),13,1);
  return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((l,i)=>({l:i===11?'Dec (so far)':l,w:i===11?.23:1}))}
function spread(total,tr,B,salt){const n=B.length;const w=B.map((b,i)=>b.w*(1+(tr-1)*(n>1?i/(n-1)-.5:0))*(1+.08*Math.sin(i*1.7+salt)));const s=w.reduce((a,v)=>a+v,0)||1;return w.map(v=>Math.round(total*v/s))}
const niceStep=v=>{const p=10**Math.floor(Math.log10(v||1));const m=v/p;return (m<=1?1:m<=2?2:m<=5?5:10)*p};
const fmtN=n=>Math.round(n).toLocaleString();
const fmtH=n=>n.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
function lineChart(series,labels,o={}){const W=o.w||900,H=o.h||250,L=50,Rm=14,T=14,B=28,n=labels.length;const mx=o.max||Math.max(1,...series.flatMap(s=>s.vals));const st=niceStep(mx/4);const top=o.max||Math.ceil(mx/st)*st;
  const x=i=>L+(n===1?(W-L-Rm)/2:i*(W-L-Rm)/(n-1)),y=v=>T+(H-T-B)*(1-v/top);const yf=o.yf||fmtN;let g='';
  for(let v=0;v<=top+1e-9;v+=o.max?top/4:st)g+=`<line x1="${L}" x2="${W-Rm}" y1="${y(v)}" y2="${y(v)}" stroke="#EAECF0"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="#667085">${yf(v)}</text>`;
  const every=Math.ceil(n/9);labels.forEach((l,i)=>{if((i%every===0&&(i===n-1||n-1-i>=every))||i===n-1&&n<=12)g+=`<text x="${x(i)}" y="${H-8}" text-anchor="${n>1&&i===n-1?'end':n>1&&i===0?'start':'middle'}" font-size="11" fill="#667085">${esc(l)}</text>`});
  if(o.mark){const mx2=x(o.mark.i);g+=`<line x1="${mx2}" x2="${mx2}" y1="${T}" y2="${H-B}" stroke="#D92D20" stroke-dasharray="4 4"/><text x="${mx2+6}" y="${T+12}" font-size="11" font-weight="700" fill="#D92D20">${esc(o.mark.l)}</text>`}
  series.forEach(s=>{if(o.area)g+=`<polygon points="${x(0)},${y(0)} ${s.vals.map((v,i)=>`${x(i)},${y(v)}`).join(' ')} ${x(n-1)},${y(0)}" fill="${s.col}" opacity=".08"/>`;
    const pv=o.partial&&n>2?s.vals.slice(0,-1):s.vals;g+=`<polyline points="${pv.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${s.col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    if(o.partial&&n>2)g+=`<line x1="${x(n-2)}" y1="${y(s.vals[n-2])}" x2="${x(n-1)}" y2="${y(s.vals[n-1])}" stroke="${s.col}" stroke-width="2" stroke-dasharray="5 4" opacity=".7"/>`;
    if(n<=31)g+=s.vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${n>14?2.2:3.2}" fill="#fff" stroke="${s.col}" stroke-width="1.8"><title>${esc(s.name)} · ${esc(labels[i])}: ${yf(v)}</title></circle>`).join('')});
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="${esc(o.aria||'Line chart')}">${g}</svg>`}
function dualChart(lft,rgt,labels,o={}){const W=o.w||900,H=o.h||260,L=80,Rm=64,T=14,B=28,n=labels.length;
  const top=mx=>{let st=niceStep(mx/4||1);while(4*st<mx)st=niceStep(st*1.5);return 4*st};const tl=top(Math.max(1,...lft.vals)),trr=top(Math.max(1,...rgt.vals));
  const x=i=>L+(n===1?(W-L-Rm)/2:i*(W-L-Rm)/(n-1)),yl=v=>T+(H-T-B)*(1-v/tl),yr=v=>T+(H-T-B)*(1-v/trr);let g='';
  for(let k=0;k<=4;k++){const v=tl*k/4,yy=yl(v);g+=`<line x1="${L}" x2="${W-Rm}" y1="${yy}" y2="${yy}" stroke="#EAECF0"/><text x="${L-8}" y="${yy+4}" text-anchor="end" font-size="11" fill="${lft.col}">${fmtN(v)}</text><text x="${W-Rm+8}" y="${yy+4}" font-size="11" fill="${rgt.col}">${fmtN(trr*k/4)} h</text>`}
  g+=`<text x="12" y="${(H-B+T)/2}" font-size="11" font-weight="700" fill="${lft.col}" transform="rotate(-90 12 ${(H-B+T)/2})" text-anchor="middle">${esc(lft.name)}</text><text x="${W-10}" y="${(H-B+T)/2}" font-size="11" font-weight="700" fill="${rgt.col}" transform="rotate(90 ${W-10} ${(H-B+T)/2})" text-anchor="middle">${esc(rgt.name)}</text>`;
  const every=Math.ceil(n/9);labels.forEach((l,i)=>{if((i%every===0&&(i===n-1||n-1-i>=every))||i===n-1&&n<=12)g+=`<text x="${x(i)}" y="${H-8}" text-anchor="${n>1&&i===n-1?'end':n>1&&i===0?'start':'middle'}" font-size="11" fill="#667085">${esc(l)}</text>`});
  [[lft,yl,''],[rgt,yr,'6 4']].forEach(([s,y,dash])=>{const pv=o.partial&&n>2?s.vals.slice(0,-1):s.vals;
    g+=`<polyline points="${pv.map((v,i)=>`${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${s.col}" stroke-width="2.4" stroke-dasharray="${dash}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if(o.partial&&n>2)g+=`<line x1="${x(n-2)}" y1="${y(s.vals[n-2])}" x2="${x(n-1)}" y2="${y(s.vals[n-1])}" stroke="${s.col}" stroke-width="2" stroke-dasharray="2 4" opacity=".7"/>`;
    if(n<=31)g+=s.vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${n>14?2.2:3.2}" fill="#fff" stroke="${s.col}" stroke-width="1.8"><title>${esc(s.name)} · ${esc(labels[i])}: ${s.yf?s.yf(v):fmtN(v)}</title></circle>`).join('')});
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="${esc(o.aria||'Chart')}">${g}</svg>`}
const spark=(a,b,col,salt)=>{const vals=Array.from({length:8},(_,i)=>a+(b-a)*i/7+(Math.sin(i*2.1+salt)*.06*Math.max(a,b)));const mx=Math.max(...vals),mn=Math.min(...vals),r=mx-mn||1;
  return `<svg width="64" height="20" viewBox="0 0 64 20"><polyline points="${vals.map((v,i)=>`${2+i*60/7},${17-(v-mn)/r*14}`).join(' ')}" fill="none" stroke="${col}" stroke-width="1.6"/></svg>`};
const dTag=(cur,prev)=>{const p=prev?(cur-prev)/prev*100:0;const up=p>=0;return `<span class="kd ${up?'up':'dn'}">${up?'▲':'▼'} ${Math.abs(p).toFixed(1)}%</span>`};
function caF(lock){const f=S.ca||(S.ca={period:'This Month (MTD)',types:[],dept:'',mavp:'',grp:'',store:'',sort:{k:'uniq',d:-1},q:''});return lock?{...f,store:lock,mavp:'',grp:''}:f}
function caView(lock){const f=caF(lock),d=caData(f);const B=caBuckets(f.period);
  if(!['n','uniq','ucomp','rate','hrs'].includes(f.sort.k))f.sort={k:'uniq',d:-1};
  const sel=(k,ph,opts)=>`<select class="fsel" data-in="caF" data-k="${k}"><option value="">${ph}</option>${opts.map(o=>`<option ${f[k]===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
  const any=f.types.length||f.dept||(!lock&&(f.mavp||f.grp||f.store))||f.q;
  const scopeTxt=lock?esc(lock):f.store?esc(f.store):f.mavp||f.grp?[f.mavp&&'MAVP: '+esc(f.mavp),f.grp&&esc(f.grp)+' stores'].filter(Boolean).join(' · '):'All 119 rooftops';
  const typeTxt=f.types.length?f.types.join(', '):'all content types';
  const kpi=(l,v,p,ico,bg,col,tip)=>`<div class="kpi"><div><div class="l">${l} <span class="tipi" data-tip="${esc(tip)}">${ic('info','width:13px;height:13px')}</span></div><div class="v">${v}</div><div class="note" style="margin-top:4px">${dTag(parseFloat(String(v).replace(/[^0-9.]/g,'')),p)} vs previous period</div></div><div class="ic" style="background:${bg};color:${col}">${ic(ico)}</div></div>`;
  const tr=d.tr;const luS=spread(d.LU,tr,B,1),hS=spread(d.H*10,tr,B,1).map(v=>v/10);
  const LC='#622FEE',HC='#0E9384';
  const q=f.q.toLowerCase();const so=f.sort;const val=(x,k)=>k==='n'?x.n:x[k];
  const rows=d.shown.filter(x=>!q||x.n.toLowerCase().includes(q)).sort((a,b)=>{const p=val(a,so.k),r=val(b,so.k);return (p>r?1:p<r?-1:0)*so.d});
  const th=(k,l,n)=>`<th class="s ${n?'n':''}" data-act="caSort" data-v="${k}">${l}<span class="ar">${so.k===k?(so.d<0?'↓':'↑'):''}</span></th>`;
  const partial=B[B.length-1].w<1&&B.length>7;
  return `<div class="card" style="padding:14px 16px;margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
     <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select class="fsel" data-in="caF" data-k="period">${Object.keys(PF).map(p=>`<option ${f.period===p?'selected':''}>${p}</option>`).join('')}</select>
      ${sel('dept','All departments',DEPTS)}${lock?'':sel('mavp','All MAVPs',MAVPS.filter(m=>m!=='Unknown'))+sel('grp','All groups',GROUPS)+sel('store','All rooftops',DEALERS.map(x=>x.name))}${any?'<a data-act="caClear" style="font-size:13px;font-weight:600">Clear</a>':''}</div>
     <div style="display:flex;gap:8px"><button class="btn" data-act="caSched" data-v="${esc(scopeTxt)}">${ic('clock','width:15px')} Schedule</button><button class="btn" data-act="caExport" data-v="${esc(scopeTxt)}">${ic('doc','width:15px')} Export</button></div></div>
    <div class="pills" style="margin-top:12px;align-items:center"><span class="note" style="margin-right:4px">Content type:</span><button class="pill ${f.types.length?'':'on'}" data-act="caAllT">All types</button>${CTYPES.map(([t,c])=>`<button class="pill ${f.types.includes(t)?'on':''}" data-act="caType" data-v="${t}"><i style="width:8px;height:8px;border-radius:50%;background:${c};display:inline-block"></i>${t}</button>`).join('')}</div>
    <div class="note" style="margin-top:10px">Showing <b style="color:var(--ink)">${scopeTxt}</b> · ${f.dept?esc(f.dept):'All departments'} · ${esc(typeTxt)} · ${f.period} · compared with the previous period of the same length</div></div>
   <div class="kpis" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:16px">${kpi('Learning Units',fmtN(d.LU)+' LUs',d.LUp,'lu','#F4F3FF','#622FEE','Learning units earned by completing '+typeTxt)}${kpi('Time Learned',fmtH(d.H)+' Hours',d.Hp,'clock','#F0FDF9','#0E9384','Time spent learning in '+typeTxt)}</div>
   <div class="card" style="padding:16px;margin-bottom:16px"><b style="font-size:15px">Learning over time</b><div class="note">Learning units are earned when content is completed · ${esc(typeTxt)}</div>
    <div class="legend" style="margin:10px 0 4px"><span><i style="background:${LC}"></i>Learning Units (left axis) <b style="color:var(--ink)">${fmtN(d.LU)}</b></span><span><i style="background:${HC}"></i>Time Learned (right axis, dashed) <b style="color:var(--ink)">${fmtH(d.H)} h</b></span></div>
    ${dualChart({name:'Learning Units',col:LC,vals:luS},{name:'Time Learned (hours)',col:HC,vals:hS,yf:v=>v.toFixed(1)+' h'},B.map(b=>b.l),{aria:'Learning units and time learned over time',partial})}${partial?'<div class="note" style="margin-top:4px">The last period is still in progress.</div>':''}</div>
   <div class="card" style="overflow:hidden"><div class="bar2"><div><b style="font-size:15px">Top content</b><div class="note">${rows.length} items · click a row for its full stats</div></div><div class="srch">${ic('srch')}<input data-in="caQ" placeholder="Search content" value="${esc(f.q)}"></div></div>
    ${tbl(`<th class="n">#</th>${th('n','Content')}${th('uniq','Unique Views',1)}${th('ucomp','Unique Completions',1)}${th('rate','Completion Rate',1)}${th('hrs','Time Spent',1)}<th></th>`,
     rows.slice(0,25).map((x,i)=>`<tr style="cursor:pointer" data-act="caOpen" data-v="${esc(x.n)}" data-s="${esc(lock||'')}"><td class="n note">${i+1}</td><td style="min-width:300px"><b>${esc(x.n)}</b><small style="display:flex;align-items:center;gap:5px;margin-top:3px" class="note"><i style="width:7px;height:7px;border-radius:50%;background:${TCOL[x.t]};display:inline-block"></i>${x.t}${x.dur?` · ${x.dur} min`:''}</small></td><td class="n"><b>${fmtN(x.uniq)}</b></td><td class="n">${fmtN(x.ucomp)}</td><td class="n">${Math.round(x.rate*100)}%</td><td class="n">${fmtH(x.hrs)} h</td><td style="width:44px">${fBtn(x)}</td></tr>`).join('')||`<tr><td colspan="7" class="empty"><b>No content matches</b>Try another type or search</td></tr>`)}
    ${tfoot(Math.min(rows.length,25),rows.length)}</div>
   <p class="note">Unique views and completions count each person once. Completion rate = unique completions ÷ unique views.</p>`}
function cstats(){const f=caF(),d=caData(f),x=d.items.find(i=>i.n===S.cItem)||d.items[0];const B=caBuckets(f.period);
  const scopeTxt=f.store?esc(f.store):f.mavp||f.grp?[f.mavp&&'MAVP: '+esc(f.mavp),f.grp&&esc(f.grp)+' stores'].filter(Boolean).join(' · '):'All 119 rooftops';
  const kp=(l,v,s)=>`<div class="card" style="padding:14px 16px"><div class="note" style="color:var(--ink2);font-size:13px">${l}</div><div style="font-size:22px;font-weight:700;margin-top:6px">${v}</div>${s?`<div class="note" style="margin-top:2px">${s}</div>`:''}</div>`;
  const vSer=spread(x.uniq,x.tr,B,1),cSer=spread(x.ucomp,x.tr,B,1);
  let drop='';
  if(VIDEO(x.t)){const h=hh(x.n+'drop');const cliff=4+h%11;const pts=Array.from({length:21},(_,i)=>{let r=100*Math.exp(-.012*i*5*(.6+(h%40)/100));if(i>=cliff)r-=10+h%14;if(i===20)r-=4;return Math.max(4,+r.toFixed(1))});
    const dl=pts.map((v,i)=>i?pts[i-1]-v:0);const bi=dl.indexOf(Math.max(...dl));const sec=Math.round(x.dur*60*bi/20);const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
    drop=`<div class="card" style="padding:16px"><b style="font-size:15px">Where viewers drop off</b><div class="note">% of viewers still watching at each point of the ${x.dur}-minute video</div>
      ${lineChart([{name:'Still watching',col:TCOL[x.t],vals:pts}],pts.map((_,i)=>mm(Math.round(x.dur*60*i/20))),{w:500,h:250,max:100,yf:v=>Math.round(v)+'%',area:1,mark:{i:bi,l:`Biggest drop at ${mm(sec)} (−${dl[bi].toFixed(0)} pts)`},aria:'Viewer retention curve'})}
      <div class="note" style="margin-top:6px">${Math.round(pts[20])}% watch to the end. Look at what happens around ${mm(sec)}; that’s where most viewers leave.</div></div>`}
  else if(x.t==='Resources')drop=`<div class="card" style="padding:16px"><b style="font-size:15px">Completions only</b><p class="note" style="margin:6px 0 0">Resources are downloads (PDFs), so there’s no viewing time or drop-off to measure. This page counts how many people opened them.</p></div>`;
  else drop=`<div class="card" style="padding:16px"><b style="font-size:15px">Drop-off</b><p class="note" style="margin:6px 0 0">Drop-off curves cover single videos (stories and guides). For ${x.t.toLowerCase()}, use completion rate and the breakdowns below.</p></div>`;
  const deps=DEPTS.map(dp=>{const it=caData({...f,dept:dp}).items.find(i=>i.n===x.n);return {dp,views:it.uniq,rate:it.rate}});const dmx=Math.max(...deps.map(r=>r.views))||1;
  const sts=DEALERS.filter(s=>s.grp!=='Admin').map(s=>{const it=caData({...f,store:s.name,mavp:'',grp:''}).items.find(i=>i.n===x.n);return {s,views:it.uniq,ucomp:it.ucomp,rate:it.rate}});
  const gavg={};GROUPS.forEach(g=>{const L=sts.filter(r=>r.s.grp===g);gavg[g]=L.length?L.reduce((a,r)=>a+r.rate,0)/L.length:0});
  sts.sort((a,b)=>b.views-a.views);
  return crumbHdr(`<a href="#reports">Reports &amp; Analytics</a> &gt; <a href="#reports">Content Analytics</a> &gt; <b>${esc(x.t)}</b>`,x.n,`<span style="display:flex;align-items:center;gap:6px"><i style="width:8px;height:8px;border-radius:50%;background:${TCOL[x.t]};display:inline-block"></i>${x.t}</span>${x.dur?`<span>${x.dur} min video</span>`:''}<span>Most relevant to: ${esc(x.dept)}</span>`,
    `<div style="display:flex;gap:16px;align-items:center">${FTYPES.includes(x.t)?`<button class="btn" data-act="fAddOpen" data-v="${esc(x.n)}" data-t="${x.t}">${ic('bookmark','width:15px')} Add to Folder</button>`:''}<div class="note" style="text-align:right">${scopeTxt} · ${f.dept?esc(f.dept):'All departments'} · ${f.period}<br><a href="#reports" style="font-weight:600">Change filters</a></div></div>`)+
   `<div class="band"><div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:16px">${kp('Unique Views',fmtN(x.uniq))}${kp('Unique Completions',fmtN(x.ucomp))}${kp('Completion Rate',Math.round(x.rate*100)+'%')}${kp('Time Spent',fmtH(x.hrs)+' h')}${kp('Learning Units',fmtN(x.lus)+' LUs')}</div>
    <div style="display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;margin-bottom:16px">
     <div class="card" style="padding:16px"><b style="font-size:15px">Engagement over time</b><div class="legend" style="margin:8px 0 4px"><span><i style="background:${TCOL[x.t]}"></i>Unique views</span><span><i style="background:#12B76A"></i>Unique completions</span></div>${lineChart([{name:'Unique views',col:TCOL[x.t],vals:vSer},{name:'Unique completions',col:'#12B76A',vals:cSer}],B.map(b=>b.l),{w:560,h:250,aria:'Views and completions over time',partial:B[B.length-1].w<1&&B.length>7})}</div>
     ${drop}</div>
    <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:16px">
     <div class="card" style="padding:16px"><b style="font-size:15px">By department</b><div class="note" style="margin-bottom:12px">Unique views and completion rate</div>${deps.map(r=>`<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${esc(r.dp)}</span><span><b>${fmtN(r.views)}</b> <span class="note">· ${Math.round(r.rate*100)}%</span></span></div><div class="hb"><i style="width:${r.views/dmx*100}%;background:${TCOL[x.t]}"></i></div></div>`).join('')}</div>
     <div class="card" style="overflow:hidden"><div class="bar2"><div><b style="font-size:15px">By rooftop</b><div class="note">Completion rate compared with the average for the store’s group (Import, Domestic, Highline)</div></div></div>
      ${tbl('<th>Rooftop</th><th>Group</th><th class="n">Unique Views</th><th class="n">Unique Completions</th><th class="n">Completion Rate</th><th>vs Group Avg</th>',sts.slice(0,12).map(r=>{const g=gavg[r.s.grp];const tag=r.rate<g*.9?'<span class="badge b-bad">Below average</span>':r.rate>g*1.1?'<span class="badge b-good">Above average</span>':'<span class="badge b-grey">Average</span>';return `<tr ${f.store===r.s.name?'style="background:var(--p50)"':''}><td><a data-act="dealer" data-v="${r.s.i}">${esc(r.s.name)}</a></td><td>${r.s.grp}</td><td class="n">${fmtN(r.views)}</td><td class="n">${fmtN(r.ucomp)}</td><td class="n">${Math.round(r.rate*100)}%</td><td>${tag}</td></tr>`}).join(''))}
      <div class="tf">Top 12 of ${sts.length} rooftops by unique views</div></div></div></div>`}
