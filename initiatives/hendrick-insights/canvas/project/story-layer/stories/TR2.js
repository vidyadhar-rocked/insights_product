STORY({
  id:'TR2',
  title:'Assign & Track › People: one row per person',
  status:'design',
  jira:'',
  size:'L',
  covers:['Training (assign + track)'],
  summary:'As a Hendrick manager, I want to see everyone at my dealerships with how much training they have assigned, completed and overdue, so that I can spot who is falling behind without opening each person.',
  depends:['E1','TR1'],
  screens:['Assign & Track › People'],
  changes:[
    '20. New tab People: one row per person with Dealership, Role, Assigned, Completed, In Progress, Not Started, Overdue; sortable; paged as production’s tables (PM: no 50-person cap, 14 Dec 2026)',
    '21. Search plus Dealership, Department and Role filters',
    'The row checkboxes and Continue to Assign bar shown in the prototype belong to TR3 (PM, 14 Dec 2026)'
  ],

  description:[
    'Assign & Track gets a second tab, People, next to Content (TR1). It lists every enabled user at the dealerships the manager can access, one row per person, including people with nothing assigned.',
    'Columns: Name (with email below), Dealership, Role (with department below), Assigned, Completed, In Progress, Not Started, Overdue. Clicking a name opens production’s User Completion Stats drawer on its Assigned Training chip.',
    'Counts are per content item, all time: Assigned is the number of distinct items currently assigned to the person; Completed, In Progress and Not Started split that number; Overdue is the items not completed whose due date has passed. When an item was assigned more than once, the latest assignment (and its due date) counts. Unassigned items don’t count.',
    'A person with nothing assigned shows “—” in Assigned, Completed, In Progress and Not Started, and 0 in Overdue. Overdue above 0 shows as a red badge.',
    'Every column except Dealership and Role sorts by clicking its header; clicking again reverses. The default sort is Overdue, highest first, then Not Started, highest first, then name.',
    'Above the table: Search people (name or email), and Dealership, Department and Role dropdowns, each with “All” as the first option. Picking a role also sets its department; picking a department clears a role from another department. Clear all appears when any filter or search is set. A line under the filters shows how many people match.',
    'The table pages as production’s tables do (“Rows per page: 30 · 1–30 of N”); sort and filters apply across all pages.',
    'With nothing matching, the table says “No people match — try clearing filters or search”.',
    'The prototype also shows row checkboxes and a Continue to Assign bar: those are TR3 and not part of this story.'
  ],
  outOfScope:[
    'Selecting people and assigning to them: checkboxes, Select all, Continue to Assign and the assign steps (TR3).',
    'What the User Completion Stats drawer shows (production, and TR4 for its changes).',
    'Last Active on People (out of this initiative).',
    'Nudging or unassigning from this tab (C8, not in this initiative).'
  ],

  steps:[
    {title:'People tab', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.trt',
     body:'Assign & Track has a second tab, People: everyone at the dealerships you can access, one row each.'},
    {title:'Counts per person', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'table thead',
     body:'Assigned, Completed, In Progress, Not Started and Overdue count training items per person. The list starts with the most overdue people. Click a header to sort; click again to reverse.'},
    {title:'Search and filters', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'Hendrick Toyota Concord',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.ctop',
     body:'Search by name or email, and narrow by Dealership, Department and Role. Picking a role also picks its department. Clear all resets them. The line below shows how many people match.'},
    {title:'Open a person', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, click:['table tbody tr:first-child td:nth-child(2) a'], target:'.drw',
     body:'Clicking a name opens production’s User Completion Stats drawer on the Assigned Training chip.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Who is most overdue', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'table',
     note:'Sorted by Overdue, highest first; overdue counts are red badges.'},
    {id:'sort-name', kind:'alternative', decision:'designed', name:'Sort by name', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'name',d:1}}, target:'table thead',
     note:'A to Z; click again for Z to A.'},
    {id:'filtered', kind:'alternative', decision:'designed', name:'One dealership and department', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'Hendrick Toyota Concord',dept:'Sales',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.ctop',
     note:'Only people at that dealership in Sales; Clear all is shown.'},
    {id:'nothing-assigned', kind:'edge', decision:'designed', name:'Person with nothing assigned', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'A',d:1}}, target:'table tbody',
     note:'Shows “—” in the four counts and 0 Overdue. They are listed so they can be assigned to (TR3).'},
    {id:'no-match', kind:'empty', decision:'designed', name:'Nothing matches', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:'zzzz'},ps:{k:'Od',d:-1}}, target:'table',
     note:'“No people match — try clearing filters or search”.'},
    {id:'assigned-twice', kind:'edge', decision:'rule', name:'Same item assigned twice', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'table',
     note:'Rule: counted once; the latest assignment’s due date decides Overdue.'},
    {id:'paging', kind:'edge', decision:'rule', name:'More than 30 people', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.tf',
     note:'Rule: paged as production’s tables; sorting and filters apply across all pages, not just the page shown.'},
    {id:'access', kind:'role', decision:'rule', name:'Manager with fewer dealerships', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'.ctop',
     note:'Rule: only people at the dealerships the manager can access appear, and the Dealership dropdown lists only those.'},
    {id:'load-fails', kind:'error', decision:'rule', name:'The list fails to load', route:'people', state:{dr:null,pop:null,md:null,pf:{store:'',dept:'',role:'',q:''},ps:{k:'Od',d:-1}}, target:'table',
     note:'Rule: the page’s existing error handling, as on other Insights tables.'}
  ],

  rules:[
    'Lists every enabled user at the manager’s accessible dealerships, including people with nothing assigned.',
    'Counts per distinct content item, all time; the latest assignment of an item counts; unassigned items are excluded.',
    'Completed + In Progress + Not Started = Assigned. Overdue = not completed and past the due date.',
    'Nothing assigned: “—” in the four counts, 0 Overdue.',
    'Default sort: Overdue desc, then Not Started desc, then name. Name and the five counts are sortable.',
    'Search matches name or email, within the filters. Role implies its department; changing department clears a role outside it.',
    'Paged as production’s tables; sort and filters apply to the whole list.'
  ],

  acceptance:[
    {given:'I open Assign & Track › People', when:'the page loads', then:'I see everyone at my accessible dealerships, one row each, sorted by Overdue highest first'},
    {given:'a person has assignments', when:'I look at their row', then:'Completed, In Progress and Not Started add up to Assigned, and Overdue counts items not completed past their due date'},
    {given:'the same item was assigned to a person twice', when:'I look at their counts', then:'it counts once, using the latest assignment’s due date'},
    {given:'a person has nothing assigned', when:'I look at their row', then:'the four counts show “—” and Overdue shows 0'},
    {given:'I click a sortable header', when:'the list re-sorts', then:'it sorts by that column, and a second click reverses it'},
    {given:'I search or pick a dealership, department or role', when:'the list refreshes', then:'it shows only matching people, the count line updates and Clear all appears'},
    {given:'I pick a role', when:'the filters update', then:'its department is selected too'},
    {given:'nothing matches', when:'I look at the table', then:'it says no people match and suggests clearing filters or search'},
    {given:'more than 30 people match', when:'I look at the footer', then:'the list is paged as production’s tables, and sorting covers all pages'},
    {given:'I click a person’s name', when:'the drawer opens', then:'it is User Completion Stats on the Assigned Training chip'}
  ],

  questions:[
    {q:'Are disabled users left out, and are users who haven’t activated their account listed (with their counts)?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'Leave out disabled users; list not-yet-activated users, as they can be assigned to.'},
    {q:'Is there an API that returns these counts per person for a whole dashboard, or does it need a new one?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'New endpoint, paged and sortable server-side, built on the same data as the Assigned Training chip.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds', note:'Managers think in people as well as content: who is behind, who is overdue.'},
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Decided: list everyone in the accessible dealerships; counts per item with the latest assignment winning; page as production instead of a 50-person cap; selection and Continue to Assign belong to TR3.'}
  ],
  history:[
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified: 4 steps, 9 scenarios, 7 rules, 10 acceptance criteria, 2 open questions for engineering. Canvas: People now pages 30 at a time with production’s footer, instead of “showing first 50”.', why:'PM answers on who is listed, counts, paging and selection'}
  ]
});
