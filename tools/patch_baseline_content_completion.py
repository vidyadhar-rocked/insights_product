"""Baseline correction, 13 Dec 2026 (second walk): Dealership Insights > Content Completion as production shows it.

Applied to baseline/canvas/project/app/baseline-app.js (and .css) after tools/build_baseline.py, whose 7 Dec source
isn't kept in the repository. Seen on insights.rocked.us, RockED Internal > RockED Commercial Team, read-only:
- chip row: a scroll arrow, then chips with a coloured icon, the name and an info icon; the chip list comes from the server
- Challenge: tree "Challenge Name/Quiz Name"; a challenge name opens Challenge Details (quiz cards); a quiz opens a side panel;
  extra Status filter; Email Report has a menu caret
- AI Exercises: tree "Category Name/Exercise Name (n)" with Completed by and Avg. Score, exercise names link to an
  exercise page, and a Latest Activity panel on the right
- Topic of the Month: tree "Topic Name/Journey Name (n)" with Start Date, End Date, Completed, In Progress, Not Started
- Assigned Training: segmented Journeys / Collections / Certifications / AI Exercises, Search, Filters, Email Report
People's names are placeholders. Run from the repository root: python3 tools/patch_baseline_content_completion.py
"""
import pathlib, re, sys
app = pathlib.Path('baseline/canvas/project/app/baseline-app.js'); css = pathlib.Path('baseline/canvas/project/app/baseline.css')
js = app.read_text()
start = js.index("  if(T==='Content Completion'){")
end = js.index("  if(T==='Leaderboard')", start)
new = r"""  if(T==='Content Completion'){const sub=[['Challenge','#4E5BA6'],['AI Exercises','#6941C6'],['Topic of the Month','#667085'],['Assigned Training','#3B7C0F']];
    const top=(fc,caret)=>`<div class="ccbar"><div class="srch">${ic('srch')}<input placeholder="Search"></div><button class="fbtn ccf" data-act="dFilters">${ic('filt')} Filters ${fc?`<span class="cnt">${fc}</span>`:''}</button><span style="flex:1"></span><button class="btn" data-act="emailRep">${ic('mail')} Email Report${caret?` ${ic('down','width:14px')}`:''}</button></div>`;
    body=`<div class="ccchips"><button class="ccarr" aria-label="Scroll left">${ic('back','width:16px')}</button>${sub.map(([t,c])=>`<button class="ccchip ${S.cc===t?'on':''}" data-act="cc" data-v="${t}"><span class="ccic" style="background:${c}"></span>${t}<span class="tipi" title="${t}">${ic('info','width:14px')}</span></button>`).join('')}</div>`;
    if(S.cc==='Challenge'){body+=top(0,1)+`<div class="tw" style="max-height:none"><table class="t tree"><thead><tr><th>Challenge Name/Quiz Name (${CHG.length})</th><th class="n">Participated By</th><th class="n">Average Points</th><th>Status</th></tr></thead><tbody>${CHG.map(([c,qs],i)=>`<tr class="cat"><td><span data-act="chg" data-v="${i}" style="cursor:pointer">${S.copen[i]?'▾':'▸'}</span> <a data-act="toast" data-v="Challenge Details opens here: one card per quiz (not replicated)">${esc(c)}</a></td><td></td><td></td><td></td></tr>`+(S.copen[i]?qs.map(([q,st],j)=>`<tr class="sub"><td>• <a data-act="toast" data-v="${st==='Yet To Start'?'Quiz is yet to start':'Quiz details open in a side panel (not replicated)'}">${esc(q)}</a></td><td class="n">${st==='Yet To Start'?'--':(14-j*2)+'/42'}</td><td class="n">${st==='Yet To Start'?'--':(31-j*3)+' pts'}</td><td><span class="badge ${st==='Live'?'b-good':'b-avg'}">${st}</span></td></tr>`).join(''):'')).join('')}</tbody></table></div>`}
    if(S.cc==='AI Exercises'){body+=top(1,0)+`<div class="ccsplit"><div class="tw" style="max-height:none"><table class="t tree"><thead><tr><th>Category Name/Exercise Name (${AITREE.reduce((s,a)=>s+a[1].length,0)})</th><th class="n">Completed by</th><th class="n">Avg. Score</th></tr></thead><tbody>${AITREE.map(([c,ex],i)=>`<tr class="cat" data-act="tree" data-v="${i}"><td>${S.open[i]?'▾':'▸'} ${esc(c)}</td><td></td><td></td></tr>`+(S.open[i]?ex.map((e,j)=>`<tr class="sub"><td>• <a data-act="toast" data-v="Exercise details page opens here (not replicated)">${esc(e)}</a></td><td class="n">${1+((i+j)*3)%9}/82</td><td class="n">${18+((i*5+j*3)%11)}/30</td></tr>`).join(''):'')).join('')}</tbody></table></div><div class="cclat"><h4>Latest Activity</h4>${LATEST.map(([n,ex,sc,f])=>`<div class="ccla"><div class="av s">${n.split(' ').map(w=>w[0]).join('')}</div><div><div class="cln">${esc(n)} completed ${esc(ex)}</div><div class="cls">Score - ${sc}${f?' <span class="badge b-bad">Fail</span>':''}<a data-act="toast" data-v="Exercise attempt details open here (not replicated)">View Details ›</a></div></div></div>`).join('')}</div></div>`}
    if(S.cc==='Topic of the Month'){body+=top(1,0)+`<div class="tw" style="max-height:none"><table class="t tree"><thead><tr><th>Topic Name/Journey Name (${TOM.length})</th><th>Start Date</th><th>End Date</th><th class="n">Completed</th><th class="n">In Progress</th><th class="n">Not Started</th></tr></thead><tbody>${TOM.map(([t,st,cp,ip,ns],i)=>`<tr class="cat" data-act="tomt" data-v="${i}"><td>${S.topen[i]?'▾':'▸'} <a>${esc(t)}</a></td><td>2026-12-01</td><td>2026-12-31</td><td class="n">${cp}</td><td class="n">${ip}</td><td class="n">${ns}</td></tr>`+(S.topen[i]?st.map(([s,a,b,c])=>`<tr class="sub"><td>• ${esc(s)}</td><td></td><td></td><td class="n">${a}</td><td class="n">${b}</td><td class="n">${c}</td></tr>`).join(''):'')).join('')}</tbody></table></div>`}
    if(S.cc==='Assigned Training')body+=`<div class="ccseg">${['Journeys','Collections','Certifications','AI Exercises'].map(t=>`<button class="${S.at===t?'on':''}" data-act="at" data-v="${t}">${t}</button>`).join('')}</div>`+top(2,0)+(S.at==='Certifications'?tbl('<th>Certification Name</th><th>Assigned By</th><th>Due Date</th><th class="n">Completed</th><th class="n">In Progress</th><th class="n">Not Started</th>','<tr><td>Hendrick Inbound Sales Call Certification</td><td>Hendrick University</td><td>2026-09-08</td><td class="n">11</td><td class="n">6</td><td class="n">11</td></tr>',tfoot(1)):`<div class="empty"><b>No content found.</b></div>`)}
"""
js = js[:start] + new + js[end:]
# sample data (content titles are RockED's; people are placeholders)
anchor = "const AITREE="
assert js.count(anchor) == 1
js = js.replace(anchor, """const CHG=[['Service Drive Pulse Challenge',[['Quiz 1 - Greeting the Customer','Live'],['Quiz 2 - Walkaround Basics','Live'],['Quiz 3 - Presenting the Menu','Live'],['Quiz 4 - Handling Price Objections','Yet To Start']]],['Sales Floor Fundamentals Challenge',[['Quiz 1 - First Impressions','Live'],['Quiz 2 - Needs Discovery','Yet To Start']]]];
const TOM=[['Increase CP by Advising Like an Expert',[['Topic Check-in',3,0,15],['Elevate Your Value Service Advisor',0,3,15],['The RockED WALK',0,0,18],['Get Your Customers to Say Yes to Service',0,0,18],['Back To Basics - The Multi-Point Inspection Conversation',0,0,18],['Topic Check-out',0,0,18]],0,3,15],['A Successful Sales Onboarding Plan',[['Topic Check-in',2,1,15],['Topic Check-out',0,0,18]],0,1,16]];
const LATEST=[['Learner A','Accelerate Your Road to Sale','9/30',1],['Learner B','Build Value Before Price','--',0],['Learner C','Dealership Departments 101','--',0],['Learner D','Who Does What','15/30',1]];
const AITREE=""")
# state and actions
js, n1 = re.subn(r"(const S=\{)", r"\1copen:{},topen:{},", js, count=1)
js, n2 = re.subn(r"(tree:e=>\{S\.open\[e\.dataset\.v\]=!S\.open\[e\.dataset\.v\];rr\(\)\},)", r"\1chg:e=>{S.copen[e.dataset.v]=!S.copen[e.dataset.v];rr()},tomt:e=>{S.topen[e.dataset.v]=!S.topen[e.dataset.v];rr()},", js, count=1)
if not (n1 and n2): sys.exit('anchors missing')
app.write_text(js)
c = css.read_text()
if '.ccchips' not in c:
    c += """
/* Content Completion as in production (13 Dec 2026, second walk) */
.ccchips{display:flex;gap:10px;align-items:center;padding:14px 18px;border-bottom:1px solid var(--bd);overflow-x:auto}
.ccarr{color:var(--mut);display:inline-flex}
.ccchip{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--bd);border-radius:8px;padding:7px 12px;background:#fff;font-size:14px;white-space:nowrap}
.ccchip.on{background:var(--p100);border-color:var(--p100)}
.ccic{width:16px;height:16px;border-radius:50%;display:inline-block;box-shadow:inset 0 0 0 4px rgba(255,255,255,.35)}
.ccchip .tipi{color:var(--p);display:inline-flex}
.ccbar{display:flex;gap:12px;align-items:center;padding:12px 18px;flex-wrap:wrap}
.ccbar .srch{width:320px}
.ccsplit{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:16px;padding:0 18px 18px}
.cclat h4{margin:4px 0 10px;font-size:18px}
.ccla{display:flex;gap:10px;background:#fff;border:1px solid var(--bd);border-radius:10px;padding:10px;margin-bottom:10px}
.ccla .cln{font-size:13px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:180px}
.ccla .cls{font-size:12px;color:var(--mut);display:flex;gap:8px;align-items:center;margin-top:4px}
.ccla .cls a{margin-left:auto}
.ccseg{display:inline-flex;gap:4px;margin:12px 18px 0;background:#F2F4F7;border-radius:8px;padding:4px}
.ccseg button{padding:6px 12px;border-radius:6px;font-size:13px}
.ccseg button.on{background:#fff;color:var(--p);box-shadow:0 1px 2px rgba(16,24,40,.08)}
"""
    css.write_text(c)
print('ok')
