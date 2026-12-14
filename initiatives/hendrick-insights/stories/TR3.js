STORY({
  id:'TR3',
  title:'Assign content to selected people',
  status:'ready',
  jira:'RE-12910',
  size:'M',
  covers:['Training (assign + track)'],
  summary:'As a Hendrick manager on the People tab, I want to tick the people who need training and then pick what to assign them, so that I can assign by person without first working out their dealership, department and role.',
  depends:['TR2','AS1','TR1'],
  screens:['Assign & Track › People','Assign drawer (people mode)'],
  changes:[
    '22. Select people (or all shown) → Continue to Assign',
    '23. Steps: Select Content → Due Date & Reminders → Review & Confirm',
    'Select Content reuses TR1’s filter panel instead of pill rows (PM, 14 Dec 2026)',
    'Mark as Required: one switch for all selected people on Due Date & Reminders, as production’s Specific Users (PM, 14 Dec 2026)',
    'Review & Confirm can remove people and content items (PM, 14 Dec 2026)'
  ],

  description:[
    'On Assign & Track › People (TR2), every row has a checkbox. A bar fixed to the bottom shows “n people selected”, “Select all N shown”, Deselect All (when something is selected) and Continue to Assign, disabled until someone is selected. “Select all N shown” ticks only the rows on the current page, as in TR1. Ticks stay when search, filters, sort or page change.',
    'Continue to Assign opens the Assign drawer in a people version with three steps: 01 Select Content, 02 Due Date & Reminders, 03 Review & Confirm. The drawer’s subtitle shows how many people are selected.',
    'Select Content uses the same filter panel as the Content tab (TR1): Content Type, Partners and Categories with counts, Learning Paths shown as coming soon, and Partners and Categories disabled for Journeys (E2). A search box and the matching items, each with a checkbox, sit to the right. Ticks stay across types, partners, categories and search. A line below lists what is selected. Next is disabled until at least one item is ticked.',
    'Due Date & Reminders is AS1’s step 3 (required due date, today or later; AS3’s notification and reminder choices), plus one Mark as Required switch for all selected people, off by default, as production’s Specific Users has.',
    'Review & Confirm shows the summary (Due date, Scheduled reminder, Due date reminder, Assignment notification, Required), a People table (Name with email, Dealership, Department, Role, Remove) and the Content list with Remove on each item. Each removal shows a toast with Undo. With no people or no content left, Review says so and Assign is disabled.',
    'Selected people can come from any of the manager’s dealerships; there is no limit. The assignment goes to exactly these people, as production’s Specific Users does: people who join later are not added.',
    'After Assign, the drawer shows Assigned Successfully with the content, the number of people, the due date and the reminder, notification and Required choices, and points to Assign & Track › People. People already assigned an item are reassigned with the new due date (AS1).'
  ],
  outOfScope:[
    'The People list, its counts, search and filters (TR2).',
    'The content filter panel itself (TR1) and the Journeys rule (E2).',
    'Due date, notification and reminder behaviour (AS1, AS3 to AS3.3).',
    'Assigning from Bookmarks (G2.3).'
  ],

  steps:[
    {title:'Pick people', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, click:['table tbody tr:nth-child(1) input[type=checkbox]','table tbody tr:nth-child(2) input[type=checkbox]','table tbody tr:nth-child(3) input[type=checkbox]'], target:'.abar',
     body:'Tick people on the People tab. The bar at the bottom counts them, offers “Select all N shown” for the current page, and Continue to Assign.'},
    {title:'Select content', route:'people', state:{afPreset:'p-what-sel'}, target:'.wsel',
     body:'The first step uses the same filter panel as the Content tab, with search and a checkbox per item. Ticks stay as you change type, partner or category.'},
    {title:'Due date and Required', route:'people', state:{afPreset:'p-due-req'}, target:'.rqz',
     body:'Due Date & Reminders works as in AS1, plus one Mark as Required switch for everyone selected, as production’s Specific Users has.'},
    {title:'Review & Confirm', route:'people', state:{afPreset:'p-rev'}, target:'.drw .db',
     body:'Review shows the choices, the people with their dealership and role, and the content. Remove takes a person or an item out, with Undo.'},
    {title:'Assigned', route:'people', state:{afPreset:'p-done'}, target:'.drw',
     body:'Assigned Successfully confirms what went to how many people, and by when.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Two certifications to four people', route:'people', state:{afPreset:'p-rev'}, target:'.drw .db',
     note:'Review lists 4 people and 2 items, Required Yes.'},
    {id:'journeys', kind:'alternative', decision:'designed', name:'Assign a journey', route:'people', state:{afPreset:'p-journeys'}, target:'.wsel',
     note:'With Journeys, Partners and Categories are disabled (E2) and every journey is listed.'},
    {id:'none-left', kind:'empty', decision:'designed', name:'Every person removed', route:'people', state:{afPreset:'p-rev-none'}, target:'.drw .db',
     note:'The People table says no people are left; Assign is disabled.'},
    {id:'nothing-ticked', kind:'edge', decision:'designed', name:'No content ticked', route:'people', state:{afPreset:'p-what'}, target:'.afoot',
     note:'Next is disabled until an item is ticked.'},
    {id:'select-page', kind:'edge', decision:'rule', name:'Select all with several pages', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.abar',
     note:'Rule: “Select all N shown” ticks only the current page’s rows, as in TR1.'},
    {id:'many-stores', kind:'edge', decision:'rule', name:'People from several dealerships', route:'people', state:{afPreset:'p-rev'}, target:'.drw .db',
     note:'Rule: no limit; Review shows each person’s dealership.'},
    {id:'already-assigned', kind:'edge', decision:'rule', name:'Someone already has the item', route:'people', state:{afPreset:'p-rev'}, target:'.drw .db',
     note:'Rule: they are reassigned with the new due date, as AS1 and production do.'},
    {id:'join-later', kind:'config', decision:'rule', name:'Someone joins later', route:'people', state:{afPreset:'p-rev'}, target:'.drw .db',
     note:'Rule: not added. An assignment from People goes to exactly the people selected, like Specific Users.'},
    {id:'assign-fails', kind:'error', decision:'rule', name:'Assign fails', route:'people', state:{afPreset:'p-rev'}, target:'.afoot',
     note:'Rule: as AS1: the drawer stays on Review & Confirm with an error toast; nothing is assigned.'}
  ],

  rules:[
    'People checkboxes: “Select all N shown” covers the current page only; ticks persist across search, filters, sort and pages.',
    'Continue to Assign is disabled with nobody ticked.',
    'Steps: Select Content → Due Date & Reminders → Review & Confirm. Next needs at least one item; Review needs a due date.',
    'Select Content follows TR1’s panel rules, including Learning Paths coming soon and E2 for Journeys.',
    'Mark as Required: one switch for all selected people, off by default, shown on Review and Assigned Successfully.',
    'Review can remove people and items, each with Undo; Assign needs at least one person, one item and a due date.',
    'Assigned as specific users: no later joiners; already-assigned people are reassigned with the new due date.'
  ],

  acceptance:[
    {given:'I tick people on the People tab', when:'I look at the bottom bar', then:'it shows how many are selected, “Select all N shown”, Deselect All and Continue to Assign'},
    {given:'I press “Select all N shown”', when:'the list has several pages', then:'only the rows on the current page are ticked'},
    {given:'I press Continue to Assign', when:'the drawer opens', then:'it has three steps: Select Content, Due Date & Reminders, Review & Confirm'},
    {given:'I am on Select Content', when:'I use the panel and search', then:'it behaves as the Content tab’s panel, and my ticks stay as I change filters'},
    {given:'no content is ticked', when:'I look at Next', then:'it is disabled'},
    {given:'I am on Due Date & Reminders', when:'I turn on Mark as Required', then:'Review & Confirm and Assigned Successfully show Required: Yes'},
    {given:'I am on Review & Confirm', when:'I remove a person or an item', then:'it disappears, with Undo, and Assign is disabled if no person or no item is left'},
    {given:'I press Assign', when:'it succeeds', then:'I see Assigned Successfully with the content, the number of people, the due date and my choices'},
    {given:'I assigned from People', when:'someone with the same role joins one of those dealerships later', then:'they are not added to the assignment'}
  ],

  questions:[
    {q:'Does assigning from People use production’s Specific Users assignment under the hood, even across several dealerships?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'Yes: one Specific Users assignment per content item, with the selected people across dealerships.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds', note:'From the People view, pick people first and then choose what to assign.'},
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Decided: Select Content reuses TR1’s panel; one Mark as Required switch as in production’s Specific Users; Review can remove people and items; no limit on dealerships; selection on the People list belongs to this story.'}
  ],
  history:[
    {version:'ready', date:'2026-12-14', change:'Marked ready for dev by the PM. Jira ticket RE-12910 created in Groomed Items, linked both ways.', why:'No blocking questions left'},
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified: 5 steps, 9 scenarios, 7 rules, 9 acceptance criteria. Canvas: Select Content now uses TR1’s panel; Mark as Required switch added; Remove on people in Review; walkthrough presets p-*.', why:'PM answers on content picking, Required, Review edits and dealerships'}
  ]
});
