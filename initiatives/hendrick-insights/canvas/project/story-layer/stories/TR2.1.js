STORY({
  id:'TR2.1',
  title:'Assign & Track › People: open a person’s assigned training',
  status:'design',
  jira:'',
  size:'S',
  covers:['Training (assign + track)'],
  summary:'As a Hendrick manager looking at the People tab, I want to click a person and see exactly what they have been assigned, so that I can follow up on the items behind their counts.',
  depends:['TR2'],
  screens:['Assign & Track › People','User Completion Stats drawer'],
  changes:[
    'Split from TR2 (PM, 14 Dec 2026): clicking a name on People opens User Completion Stats on the Assigned Training chip'
  ],

  description:[
    'On Assign & Track › People (TR2), each person’s name is a link. Clicking it opens production’s User Completion Stats drawer for that person, with the Assigned Training chip selected.',
    'The drawer is the same one Dealership Insights opens today; nothing inside it changes in this story. Closing it returns to the People list with its filters, search, sort and page kept.'
  ],
  outOfScope:[
    'Changes inside the User Completion Stats drawer, such as All Training and Assigned Training (TR4).',
    'The People list itself (TR2).'
  ],

  steps:[
    {title:'Open a person', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, click:['table tbody tr:first-child td:nth-child(2) a'], target:'.drw',
     body:'Clicking a name opens production’s User Completion Stats drawer on the Assigned Training chip, so the items behind the counts are one click away.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Open the most overdue person', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, click:['table tbody tr:first-child td:nth-child(2) a'], target:'.drw',
     note:'The drawer opens on Assigned Training.'},
    {id:'nothing-assigned', kind:'empty', decision:'rule', name:'Person with nothing assigned', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'A',d:1}}, target:'table tbody',
     note:'Rule: the drawer still opens on Assigned Training and shows production’s empty state for it.'},
    {id:'back', kind:'alternative', decision:'rule', name:'Close and continue', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'Hendrick Toyota Concord',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.ctop',
     note:'Rule: closing the drawer keeps the People filters, search, sort and page.'}
  ],

  rules:[
    'A name on People opens User Completion Stats for that person on the Assigned Training chip.',
    'The drawer is production’s, unchanged.',
    'Closing it keeps the People list’s filters, search, sort and page.'
  ],

  acceptance:[
    {given:'I am on Assign & Track › People', when:'I click a person’s name', then:'User Completion Stats opens for that person with Assigned Training selected'},
    {given:'the person has nothing assigned', when:'the drawer opens', then:'Assigned Training shows production’s empty state'},
    {given:'I have filtered and sorted the list', when:'I close the drawer', then:'the list is as I left it'}
  ],

  questions:[],

  why:[
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Decided: opening a person from People is its own story, split from TR2.'}
  ],
  history:[
    {version:'split', date:'2026-12-14', change:'Split from TR2 and specified: 1 step, 3 scenarios, 3 rules, 3 acceptance criteria.', why:'PM: clicking into User Completion Stats can be its own story'}
  ]
});
