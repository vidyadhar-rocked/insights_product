STORY({
  id:'AS1',
  title:'Assign drawer: four steps with Review & Confirm',
  status:'design',
  size:'M',
  covers:['C1–C6 (assign drawer)'],
  summary:'As a Hendrick manager assigning training, I want to check exactly who will get it, how many learners and by when, before I press Assign, so that assignments go to the right people with a due date every time.',
  depends:['E1'],
  screens:['Assign & Track › Content › Assign drawer'],
  changes:[
    '24. Steps go from 3 to 4: Assign To → Select Dept/Role/User → Due Date & Reminders → Review & Confirm',
    '25. Review & Confirm: summary (due date, learners), content list, dealerships table with departments, roles, learners, View Learners and Remove',
    '29. Preview Selection with a running summary at the bottom of steps 1–3',
    '46. Due date is required (production: optional)',
    'Found while specifying (not in the slice), confirmed in scope by the PM: a Select Group filter on step 1, Apply to All on step 2, removing single learners on Review & Confirm, and the Assigned Successfully summary',
    'Upload Excel to Assign gets a required due date (PM, 14 Dec 2026)'
  ],

  description:[
    'The assign drawer has four steps: 01 Assign To, 02 Select Dept/Role/User, 03 Due Date & Reminders, 04 Review & Confirm. Steps 1 and 2 work as in production, with the additions below.',
    'Step 1 adds a Select Group filter after Select Field Rep, on dashboards with a group mapping (B1).',
    'Step 2: when more than one dealership is selected, each Departments and Roles choice has an Apply to All link that copies it to every selected dealership, with a toast saying so.',
    'Step 3: a due date is required. The date picker allows today or later, and Review stays disabled until a date is picked. The Notifications and Reminders sections on this step belong to AS3.',
    'Step 4, Review & Confirm, shows: a summary (Due date and Learners); the content being assigned; and a Dealerships table with Dealership (name and ID), Departments, Roles, Learners and actions. View Learners expands the matching people (name, department, role), each with Remove. Remove on a dealership takes it out, with an Undo toast.',
    'Learners is the number of enabled users who match the selection today, per dealership and in total. It updates as dealerships or learners are removed.',
    'Assign is enabled only when there is at least one content item, one learner and a due date. With nothing left, Review says so and asks the user to go back.',
    'Preview Selection stays on steps 1–3 with a running summary (e.g. “2 Certifications · 3 dealerships · 6 roles”). It isn’t shown on Review & Confirm, which replaces it.',
    'Upload Excel to Assign (production’s other assign drawer) gets a required Due date field, today or later, after Course Identifier; Assign stays disabled until it is filled, like the other required fields.',
    'After Assign, the drawer shows Assigned Successfully with the summary (content, learners, due date) and a pointer to Assign & Track › Content. Back keeps every choice; Cancel or ✕ closes without assigning, as today.'
  ],
  outOfScope:[
    'Mark as Required (AS2).',
    'The Notifications and Reminders choices on step 3, and their lines in the summary (AS3).',
    'The auto-assign note for people who join later (AS4).',
    'Assigning from Assign & Track › People or from Bookmarks (TR3, G2.3).',
    'Relative due dates and recurring assignments (on hold).'
  ],

  steps:[
    {title:'Four steps, starting with Assign To', route:'content', state:{afPreset:'to-sel'}, target:'.drw',
     body:'The drawer now shows four steps. Step 1 is production’s Select Dealerships, plus a Select Group filter (on dashboards with groups, from B1). The count on the right updates as dealerships are picked.'},
    {title:'Preview Selection', route:'content', state:{afPreset:'to-pv'}, target:'.drw',
     body:'On steps 1–3 the footer keeps Preview Selection with a running summary. Opening it shows what is selected so far: the content, then the dealerships, and from step 3 the departments and roles per dealership.'},
    {title:'Departments and roles, with Apply to All', route:'content', state:{afPreset:'who'}, target:'.drw table',
     body:'Step 2 works as in production. When several dealerships are selected, Apply to All under a dealership’s Departments or Roles copies that choice to the other dealerships.'},
    {title:'A due date is required', route:'content', state:{afPreset:'due'}, target:'.duein',
     body:'Step 3 is now Due Date & Reminders. A due date (today or later) is required: Review stays disabled until one is picked. Production lets you assign without one. The Notifications and Reminders sections below come with AS3.'},
    {title:'Review & Confirm', route:'content', state:{afPreset:'rev-open'}, target:'.drw .db',
     body:'Step 4 shows the due date and the number of learners, the content, and one row per dealership with its departments, roles and learners. View Learners lists the people, each with Remove; Remove on a row takes out the dealership, with Undo.'},
    {title:'Assigned', route:'content', state:{afPreset:'done'}, target:'.drw',
     body:'After Assign, the drawer confirms with a summary of what went out and where to track it.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Review a roles-based assignment', route:'content', state:{afPreset:'rev'}, target:'.drw .db',
     note:'Three dealerships, Sales roles, a due date: 2 certifications to 35 learners.'},
    {id:'users', kind:'alternative', decision:'designed', name:'Specific users', route:'content', state:{afPreset:'rev-users'}, target:'.drw .db',
     note:'Review lists only the dealerships of the chosen people; Learners equals the number of people chosen.'},
    {id:'all', kind:'alternative', decision:'designed', name:'Select All dealerships', route:'content', state:{afPreset:'rev-all'}, target:'.drw .db',
     note:'With Select All, Review lists every accessible dealership (the prototype shows a sample and says so).'},
    {id:'learners', kind:'alternative', decision:'designed', name:'View and remove learners', route:'content', state:{afPreset:'rev-open'}, target:'.rvcard',
     note:'View Learners expands the matching people; removing one lowers the dealership’s and the total Learners count.'},
    {id:'no-date', kind:'edge', decision:'designed', name:'No due date yet', route:'content', state:{afPreset:'due'}, target:'.afoot',
     note:'Review is disabled until a date is picked; dates before today can’t be picked.'},
    {id:'none-left', kind:'empty', decision:'designed', name:'Every dealership removed', route:'content', state:{afPreset:'rev-none'}, target:'.drw .db',
     note:'The table says no dealerships are left and to go back to Assign To; Assign is disabled.'},
    {id:'non-accessible', kind:'role', decision:'designed', name:'Dealerships the user can’t assign to', route:'content', state:{afPreset:'to-non'}, target:'.drw',
     note:'As in production: Non-Accessible Dealerships are listed but can’t be selected.'},
    {id:'zero-learners', kind:'edge', decision:'rule', name:'Selection matches nobody', route:'content', state:{afPreset:'rev'}, target:'.rvsw',
     note:'Rule: a dealership with 0 matching learners shows 0 and no View Learners; if the total is 0, Assign is disabled with “No learners match this selection.”'},
    {id:'no-groups', kind:'config', decision:'rule', name:'Dashboard without a group mapping', route:'content', state:{afPreset:'to'}, target:'.drw',
     note:'Rule: Select Group appears only where the account has a group mapping (B1).'},
    {id:'excel', kind:'alternative', decision:'rule', name:'Upload Excel to Assign', route:'content', state:{afPreset:'to'}, target:'.drw',
     note:'Rule: production’s Upload Excel to Assign drawer gets a required Due date (today or later) after Course Identifier; Assign stays disabled until it is set. The canvas still shows this flow as a toast (drift item 8), so it can’t be played here.'},
    {id:'assign-fails', kind:'error', decision:'rule', name:'Assign fails', route:'content', state:{afPreset:'rev'}, target:'.afoot',
     note:'Rule: the drawer stays on Review & Confirm with an error toast and nothing is assigned; Assign can be pressed again.'}
  ],

  rules:[
    'Four steps; steps 1–2 as production plus Select Group (step 1) and Apply to All (step 2).',
    'Due date required, today or later; Review disabled without it. Upload Excel to Assign also requires a due date.',
    'Review & Confirm: summary (Due date, Learners), content, Dealerships table with View Learners, Remove learner, Remove dealership with Undo.',
    'Learners = enabled users matching the selection today; totals update with every removal.',
    'Assign needs ≥1 content item, ≥1 learner and a due date; failure keeps the drawer open with an error toast.',
    'Preview Selection on steps 1–3 only; Back keeps choices; Cancel closes without assigning.',
    'Success view: Assigned Successfully with content, learners and due date.',
    'Until AS2, AS3 and AS4 ship, their parts don’t appear.'
  ],

  acceptance:[
    {given:'I select content and press Assign', when:'the drawer opens', then:'it shows four steps: Assign To, Select Dept/Role/User, Due Date & Reminders, Review & Confirm'},
    {given:'I am on Due Date & Reminders', when:'no due date is picked', then:'Review is disabled, and dates before today can’t be picked'},
    {given:'I reach Review & Confirm', when:'it loads', then:'I see the due date, the total learners, the content, and each dealership with its departments, roles and learners'},
    {given:'I am on Review & Confirm', when:'I remove a dealership or a learner', then:'it disappears, the learner counts update, and a dealership removal can be undone'},
    {given:'every dealership has been removed, or no learner matches', when:'I look at Assign', then:'it is disabled and the page says why'},
    {given:'several dealerships are selected on step 2', when:'I use Apply to All under one dealership’s roles', then:'the same roles are set for every selected dealership'},
    {given:'I press Assign on a valid selection', when:'it succeeds', then:'I see Assigned Successfully with the content, learners and due date'},
    {given:'I use Upload Excel to Assign', when:'no due date is set', then:'Assign is disabled until I pick one (today or later)'},
    {given:'I go Back from any step', when:'I return', then:'my earlier choices are still there'}
  ],

  questions:[
    {q:'The due date is mandatory for every assignment, but Upload Excel to Assign (production’s other assign drawer) has no due date field. Does it need one?', owner:'Vidyadhar', blocks:true, resolved:true, answer:'Yes: Upload Excel to Assign gets a required due date, today or later, in AS1 (PM, 14 Dec 2026).',
     proposal:'Yes: add a required Due date field to Upload Excel to Assign in this story, with the same today-or-later rule.'},
    {q:'The canvas has four things the slice didn’t list: Select Group on step 1, Apply to All on step 2, removing single learners on Review & Confirm, and the Assigned Successfully summary. Are they in AS1?', owner:'Vidyadhar', blocks:true, resolved:true, answer:'Yes, all four are in AS1 (PM, 14 Dec 2026).',
     proposal:'Yes, all four. Select Group ships only with B1.'},
    {q:'What happens when someone in the selection already has this content assigned (production’s current behaviour)?', owner:'Engineering', blocks:false,
     proposal:'Keep production’s behaviour; Learners counts them, and engineering notes in refinement whether their due date is updated.'},
    {q:'Is a learner removed on Review & Confirm left out for good, so auto-assign (AS4) doesn’t add them back later?', owner:'Vidyadhar', blocks:false,
     proposal:'Yes: removed learners are exceptions to this assignment; settle the detail in AS4.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests, C1–C6', note:'Hendrick wants to check who gets an assignment, and how many learners, before it goes out.'},
    {date:'13 Dec 2026', source:'PM (Vidyadhar)', note:'The due date is mandatory for all assignments.'}
  ],
  history:[
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified in the new ticket format: 6 steps, 10 scenarios, 8 rules, 8 acceptance criteria, 4 questions (2 blocking). Walkthrough presets added to the adapter (afPreset); no screen changed.', why:'Step 4, sixth in build order'},
    {version:'answers', date:'2026-12-14', change:'Both blocking questions answered: the four extras are in AS1; Upload Excel to Assign gets a required due date (description bullet, rule, scenario, acceptance criterion).', why:'PM answers'}
  ]
});
