STORY({
  id:'B1',
  title:'View dealer performance by dealership group',
  status:'design',
  covers:['B1 (dealership groups)'],
  summary:'As a Hendrick VP, I want to see dealer performance by group (Import, Domestic, Highline, Admin) so that I can compare and act on a whole brand group instead of one store or one MAVP at a time.',
  depends:[],
  screens:['Dashboard › Dealer Performance Overview'],

  /* Layer 2 walkthrough: the happy path, one screen state per step */
  steps:[
    {title:'New Group tab', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]}},
     target:'.lp .tabs [data-v="Group"]',
     body:'The left panel gets a third tab, Group, after MAVP and Field Representatives. The MAVP and Field Representatives tabs do not change.'},
    {title:'Groups with store counts and health', state:{left:'Group',lsel:'ALL'}, target:'.lp .ll',
     body:'The tab lists ALL Groups, then Import, Domestic, Highline and Admin. Each group shows how many stores it holds and a health badge for the group as a whole.'},
    {title:'Pick a group to filter the table', state:{left:'Group',lsel:'Highline'}, target:'#ovb',
     body:'Choosing a group limits the Dealerships table to that group’s stores. Choosing ALL Groups shows every store again.'},
    {title:'KPI cards do not change', state:{left:'Group',lsel:'Highline'}, target:'.kpis',
     body:'The four KPI cards stay dashboard-wide when a group is picked. This matches how picking a MAVP behaves today.'},
    {title:'Group column in the table', state:{left:'Group',lsel:'ALL'}, target:'th[data-v="grp"]',
     body:'A Group column sits after Field Rep. It sorts like any other column and can be hidden from Manage Data.'},
    {title:'Group in Filters', state:{left:'MAVP',lsel:'ALL'}, click:['.fbtn[data-act="filters"]','#pop [data-act="fsub"][data-v="grp"]'], target:'#pop',
     body:'Filters › Group lets people combine groups with MAVP, Field Representatives, Period and Health. It works like the other filters: search, Select All, Reset and Apply, and it adds to the count on the Filters button.'}
  ],

  /* Every scenario is playable. decision: designed = has a screen state · rule = settled in words · open = needs a decision */
  scenarios:[
    {id:'browse', kind:'happy', decision:'designed', name:'Browse one group',
     route:'overview', state:{left:'Group',lsel:'Import',f:{mavp:[],rep:[],grp:[],health:[]}}, target:'#ovb',
     note:'Import picked from the Group tab: only Import stores are listed and the Import row is highlighted.'},
    {id:'with-filters', kind:'alternative', decision:'designed', name:'Group tab combined with Filters',
     route:'overview', state:{left:'Group',lsel:'Domestic',f:{mavp:[],rep:[],grp:[],health:['Below Average']}}, target:'#ovb',
     note:'Domestic picked from the tab plus Health = Below Average in Filters. Both apply (AND), so only Domestic stores that are below average remain.'},
    {id:'sort-hide', kind:'alternative', decision:'designed', name:'Sort by Group',
     route:'overview', state:{left:'Group',lsel:'ALL',sort:{k:'grp',d:1}}, target:'th[data-v="grp"]',
     note:'Sorting by Group orders stores A–Z by group name. Manage Data can hide the column like any other.'},
    {id:'tab-filter-conflict', kind:'empty', decision:'open', name:'Tab and filter disagree',
     route:'overview', state:{left:'Group',lsel:'Highline',f:{mavp:[],rep:[],grp:['Admin'],health:[]}}, target:'#ovb',
     note:'Highline picked from the tab while Filters › Group = Admin. Nothing can match, so the table is empty. Today this is allowed. See Questions.'},
    {id:'unmapped', kind:'edge', decision:'open', name:'Store not mapped to a group', setup:'unmapped-stores',
     route:'overview', state:{left:'Group',lsel:'ALL',sort:{k:'grp',d:1}}, target:'#ovb',
     note:'Two newly onboarded rooftops have no group yet. Their Group cell is blank and they appear under no group, so a VP browsing by group never sees them.'},
    {id:'empty-group', kind:'edge', decision:'open', name:'A group with no stores', setup:'empty-group',
     route:'overview', state:{left:'Group',lsel:'ALL'}, target:'.lp .ll',
     note:'No Admin stores on this dashboard. Admin still shows, with “0 stores” and a Below Average badge, which reads as bad performance rather than no data.'},
    {id:'all-below', kind:'edge', decision:'designed', name:'Every store in a group below average', setup:'group-all-below',
     route:'overview', state:{left:'Group',lsel:'Highline'}, target:'.lp .ll .li.on',
     note:'All Highline stores are under 10% active users: the group badge is Below Average and every row carries the red flag, as for any below-average store.'},
    {id:'no-groups-dashboard', kind:'config', decision:'open', name:'Dashboard with no group mapping',
     route:'overview', state:{left:'MAVP',lsel:'ALL'}, target:'.lp .tabs',
     note:'Huffines, Zeigler and RockED Internal have no groups set up. Should the Group tab, column and filter appear there at all?'},
    {id:'restricted-user', kind:'role', decision:'open', name:'User who can see only some stores',
     route:'overview', state:{left:'Group',lsel:'ALL'}, target:'.lp .ll',
     note:'For a user with access to a subset of rooftops, do store counts and group health cover only the stores they can see?'},
    {id:'load-fail', kind:'error', decision:'open', name:'Group mapping fails to load',
     route:'overview', state:{left:'Group',lsel:'ALL'}, target:'.lp .ll',
     note:'Not designed yet. If the mapping cannot be loaded, what do the Group tab, column and filter show?'}
  ],

  rules:[
    'Hendrick’s groups are Import, Domestic, Highline and Admin. Admin holds collision centers, BDC, HIC, accounting and corporate rooftops.',
    'Each store belongs to exactly one group.',
    'Group health = active users ÷ enabled users summed over the group’s stores, for the selected period, with the same thresholds as a store: under 10% Below Average, 10% to under 25% Average, 25% or more Good.',
    'ALL Groups shows the health of every store on the dashboard combined.',
    'Picking a group in the left panel filters the Dealerships table only. KPI cards stay dashboard-wide.',
    'Left-panel selection and Filters combine with AND.',
    'The Group column is shown by default after Field Rep, sorts A–Z, and can be hidden from Manage Data.',
    'Filters › Group is multi-select with search, Select All, Reset and Apply, and counts toward the Filters badge. Reset all clears it.'
  ],

  acceptance:[
    {given:'I am on Dealer Performance Overview', when:'I open the left panel', then:'I see the tabs MAVP, Field Representatives and Group, in that order'},
    {given:'the Group tab is open', when:'it loads', then:'I see ALL Groups, Import, Domestic, Highline and Admin, each with its store count and health badge'},
    {given:'the Group tab is open', when:'I pick Highline', then:'the Dealerships table lists only Highline stores and the KPI cards do not change'},
    {given:'Highline is picked and Filters › Health = Below Average is applied', when:'the table loads', then:'it lists only Highline stores that are Below Average'},
    {given:'the Dealerships table is shown', when:'I click the Group column header', then:'stores sort by group name, and clicking again reverses the order'},
    {given:'I open Filters', when:'I pick Group › Admin and Apply', then:'only Admin stores are listed and the Filters badge count goes up by one'}
  ],

  questions:[
    {q:'Who owns the store → group mapping, and how does it reach Insights?', owner:'Hendrick / PX', blocks:true,
     proposal:'Hendrick sends the mapping; RockED CS maintains it in Config. A new rooftop is unmapped until CS assigns it.'},
    {q:'Where do unmapped stores appear?', owner:'PM', blocks:true,
     proposal:'Add an “Unmapped” row at the bottom of the Group tab when any store has no group, and show “Unmapped” in the Group column.'},
    {q:'How should a group with no stores look?', owner:'PM / Design', blocks:true,
     proposal:'Hide groups with 0 stores on that dashboard instead of showing a Below Average badge.'},
    {q:'Should Filters › Group be available while a group is picked in the left panel?', owner:'PM / Design', blocks:false,
     proposal:'Keep both, but picking a group in the left panel clears Filters › Group.'},
    {q:'Do dashboards without a group mapping show the Group tab, column and filter?', owner:'PM', blocks:true,
     proposal:'Hide all three when the account has no mapping.'},
    {q:'For users limited to some rooftops, do counts and health cover only their stores?', owner:'Engineering', blocks:true},
    {q:'What do the Group tab, column and filter show if the mapping fails to load?', owner:'Design', blocks:false},
    {q:'Does Export Data › Dealer Engagement Report include the Group column?', owner:'PM', blocks:false}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests, item B1',
     note:'Hendrick asked to see dealer performance by dealership group, alongside the existing MAVP and Field Representative views.'}
  ],
  history:[
    {version:'v1', date:'by 8 Dec 2026', change:'Group added as a third left-panel tab, a filter and a table column.', why:'First design of B1 from the Hendrick request.'},
    {version:'v2', date:'13 Dec 2026', change:'Story specified: walkthrough, 10 scenarios, rules, acceptance criteria and 8 open questions.', why:'Pilot of the prototype-as-spec process.'}
  ]
});
