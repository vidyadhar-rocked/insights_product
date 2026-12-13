STORY({
  id:'B1',
  title:'View dealer performance by dealership group',
  status:'design',
  size:'M',
  covers:['B1 (dealership groups)'],
  summary:'As a Hendrick VP, I want to see dealer performance by group (Import, Domestic, Highline, Admin) so that I can compare and act on a whole brand group instead of one store or one MAVP at a time.',
  depends:[],
  screens:['Usage Dashboard › Dealer Performance Overview'],
  changes:[
    '7. Dealerships table: Group column (Manage Data now 9 columns)',
    '8. Filters flyout: Group submenu',
    "47. Manage Data: Group can't be hidden; production's locked columns stay locked"
  ],

  steps:[
    {title:'Group column in the table', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]},sort:{k:null,d:-1},hide:[]}, target:'th:nth-child(4)',
     body:'A Group column (Import, Domestic, Highline or Admin) sits after Field Rep and sorts like any other column. Manage Data now counts 9 columns. The left panel keeps its two tabs, MAVP and Field Representatives.'},
    {title:'Group is locked in Manage Data', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]},hide:[]}, click:['.k-r.rbar button'], target:'.popx',
     body:'Group cannot be hidden: it is greyed out like Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units. Only Enabled Users and RockED Score can be switched off, as in production today.'},
    {title:'Group in Filters', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]}}, click:['.fbtn','.fmenu .mi:nth-child(4)'], target:'.popx',
     body:'Filters gets a Group submenu between Field Representatives and Period. It lists Import, Domestic, Highline and Admin with Select All, and works like the other filters: pick, then Apply; Reset clears it.'},
    {title:'Filter the table to a group', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Highline'],health:[]}}, target:'table',
     body:'With Group = Highline applied, the Dealerships table lists only Highline stores, and the Filters badge counts one more filter.'},
    {title:'KPI cards do not change', route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Highline'],health:[]}}, target:'.kpis',
     body:'The four KPI cards stay dashboard-wide when a group is filtered, as they do today for MAVP and Field Representatives filters.'}
  ],

  scenarios:[
    {id:'browse', kind:'happy', decision:'designed', name:'Filter to one group',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Import'],health:[]}}, target:'table',
     note:'Filters › Group = Import: only Import stores are listed.'},
    {id:'with-filters', kind:'alternative', decision:'designed', name:'Group combined with Health',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Domestic'],health:['Below Average']}}, target:'table',
     note:'Group = Domestic plus Health = Below Average. Filters combine with AND, so only Domestic stores that are below average remain.'},
    {id:'with-mavp', kind:'alternative', decision:'designed', name:'Group combined with a MAVP from the left panel',
     route:'overview', state:{left:'MAVP',lsel:'Wes Watkins',f:{mavp:[],rep:[],grp:['Highline'],health:[]}}, target:'table',
     note:'A MAVP picked in the left panel plus Group = Highline in Filters: the table shows that MAVP’s Highline stores only (AND).'},
    {id:'sort', kind:'alternative', decision:'designed', name:'Sort by Group',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]},sort:{k:'grp',d:1}}, target:'th:nth-child(4)',
     note:'Sorting by Group orders stores A–Z by group name; clicking again reverses it.'},
    {id:'several-groups', kind:'alternative', decision:'designed', name:'Several groups at once',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Import','Domestic'],health:[]}}, target:'table',
     note:'Group is multi-select: Import and Domestic together show both groups’ stores (OR within the filter).'},
    {id:'unmapped', kind:'edge', decision:'open', name:'Store not mapped to a group', setup:'unmapped-stores',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]},sort:{k:'grp',d:1}}, target:'table',
     note:'Two newly onboarded rooftops have no group yet. Their Group cell is blank and no Group filter value reaches them.'},
    {id:'empty-group', kind:'empty', decision:'open', name:'A group with no stores', setup:'empty-group',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:['Admin'],health:[]}}, target:'table',
     note:'No Admin stores on this dashboard, yet Admin is still offered in Filters › Group. Picking it gives “No dealerships match”.'},
    {id:'no-groups-dashboard', kind:'config', decision:'rule', name:'Dashboard with no group mapping',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]}}, target:'.k-l1 .tabs',
     note:'Groups only apply where an account has a group mapping (Hendrick today). On other dashboards (Huffines, Zeigler, RockED Internal) the Group column, filter and Manage Data entry do not appear: the page looks as it does in production.'},
    {id:'restricted-user', kind:'role', decision:'open', name:'User who can see only some stores',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]}}, target:'table',
     note:'A user with access to a subset of rooftops: does Filters › Group list only groups that contain stores they can see?'},
    {id:'load-fail', kind:'error', decision:'open', name:'Group mapping fails to load',
     route:'overview', state:{left:'MAVP',lsel:'ALL',f:{mavp:[],rep:[],grp:[],health:[]}}, target:'table',
     note:'Not designed yet. If the mapping cannot be loaded, what do the Group column and filter show?'}
  ],

  rules:[
    'Hendrick’s groups are Import, Domestic, Highline and Admin. Admin holds collision centers, BDC, HIC, accounting and corporate rooftops.',
    'Each store belongs to exactly one group.',
    'The Group column sits after Field Rep, sorts A–Z by group name, and cannot be hidden: Manage Data shows it greyed and locked.',
    'Manage Data keeps production’s locks: Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units are locked; only Enabled Users and RockED Score can be hidden, and Select All toggles only those.',
    'Filters › Group sits between Field Representatives and Period. It is multi-select (OR within the filter), combines with every other filter and with the left-panel selection (AND), counts toward the Filters badge, and is cleared by Reset.',
    'Filtering by group changes the Dealerships table only. The KPI cards stay dashboard-wide.',
    'The left panel keeps its two tabs, MAVP and Field Representatives.',
    'The Group column, filter and Manage Data entry appear only on dashboards whose account has a group mapping. Elsewhere nothing changes from production.'
  ],

  acceptance:[
    {given:'I am on Dealer Performance Overview of a dashboard with a group mapping', when:'the Dealerships table loads', then:'a Group column appears after Field Rep and Manage Data shows 9 columns'},
    {given:'the Dealerships table is shown', when:'I click the Group column header', then:'stores sort by group name, and clicking again reverses the order'},
    {given:'I open Manage Data', when:'I look at Group', then:'it is greyed out and cannot be unticked'},
    {given:'I open Filters', when:'I pick Group › Highline and Apply', then:'only Highline stores are listed, the Filters badge goes up by one and the KPI cards do not change'},
    {given:'Group = Domestic and Health = Below Average are applied', when:'the table loads', then:'it lists only Domestic stores that are Below Average'},
    {given:'Group filters are applied', when:'I press Reset in Filters and Apply', then:'the Group filter is cleared and every store is listed again'},
    {given:'I am on a dashboard without a group mapping', when:'I open Dealer Performance Overview', then:'there is no Group column, filter or Manage Data entry'}
  ],

  questions:[
    {q:'Who owns the store → group mapping, and how does it reach Insights?', owner:'Hendrick / PX', blocks:true,
     proposal:'Hendrick sends the mapping; RockED CS maintains it in Config. A new rooftop is unmapped until CS assigns it.'},
    {q:'The 8 Dec design had a third left-panel tab, Group, with store counts and group health. This canvas has only the column and the filter (the tab’s code is still there but nothing opens it). Is the Group tab dropped from B1?', owner:'Vidyadhar', blocks:true,
     proposal:'Keep it dropped: the column and filter cover the request. If it comes back, it needs the group-health rule and the empty-group and unmapped cases designed.'},
    {q:'Where do unmapped stores appear?', owner:'Vidyadhar', blocks:true,
     proposal:'Show “Unmapped” in the Group column and add Unmapped as a value in Filters › Group whenever any store has no group.'},
    {q:'Should Filters › Group list a group with no stores on this dashboard?', owner:'Vidyadhar / Pen on Paper', blocks:false,
     proposal:'List only groups that have at least one store on this dashboard.'},
    {q:'For users limited to some rooftops, does Filters › Group list only groups containing stores they can see?', owner:'Engineering', blocks:true},
    {q:'What do the Group column and filter show if the mapping fails to load?', owner:'Pen on Paper', blocks:false},
    {q:'Does Export Data › Dealer Engagement Report include the Group column?', owner:'Vidyadhar', blocks:false},
    {q:'Do dashboards without a group mapping show the Group tab, column and filter?', owner:'Vidyadhar', blocks:true, resolved:true,
     answer:'No. The Group additions apply only where an account has a group mapping, not for all clients (PM, 13 Dec 2026).'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests, item B1',
     note:'Hendrick asked to see dealer performance by dealership group, alongside the existing MAVP and Field Representative views.'},
    {date:'13 Dec 2026', source:'PM (Vidyadhar)', note:'Group filter applies only where a client has groups. People can’t hide the Group column.'}
  ],
  history:[
    {version:'v1', date:'by 8 Dec 2026', change:'Group added as a third left-panel tab, a filter and a table column.', why:'First design of B1 from the Hendrick request.'},
    {version:'pilot', date:'13 Dec 2026', change:'Specified in the HTML pilot against the old prototype copy.', why:'Pilot of the prototype-as-spec process.'},
    {version:'1797174002-49b1', date:'13 Dec 2026', change:'Re-specified on the RockED-owned canvas: 5 steps, 10 scenarios, rules, 7 acceptance criteria. This canvas has no left-panel Group tab, so the story is the column, the filter and the Manage Data lock; the tab is an open question.', why:'Step 4 on the real requirement canvas.'}
  ]
});
