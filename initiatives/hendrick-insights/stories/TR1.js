STORY({
  id:'TR1',
  title:'Assign & Track › Content: filter panel, search and always-on selection',
  status:'ready',
  jira:'RE-12893',
  size:'M',
  covers:['E1 (rename Content Library)','Training (assign + track)'],
  summary:'As a Hendrick manager choosing what to assign, I want to filter content by type, partner and category in a side panel, search it, and tick several items at once, so that I can find the right training quickly and send it to Assign in one go.',
  depends:['E1'],
  screens:['Assign & Track › Content'],
  changes:[
    '13. A tab bar on the page: Content (People and Bookmarks appear when TR2 and G2.2 ship)',
    '14. Pill filters become a left panel: Content Type, Partners and Categories, each with counts; content types have info tooltips',
    '16. Search within the current type, partner and category',
    '17. Row checkboxes always shown, with a bottom bar (n selected, Select All, Continue to Assign) instead of the Assign Content select mode',
    'Found while specifying: the bookmark icon on rows belongs to G2.2, and Assigned by is dropped from this screen (PM, 14 Dec 2026)'
  ],

  description:[
    'Content Library becomes Assign & Track (E1). The page has a tab bar with one tab, Content. People (TR2) and Bookmarks (G2.2) add their tabs when they ship.',
    'Production’s three pill rows (Content Type, Select Partners, Select Categories) become a panel on the left, with the list on the right. Each group lists its options with a count. The panel has a heading for each group: Content Type, Partners and Categories.',
    'Content Type lists the assignable types, with an info icon on each that explains the type in a tooltip. Learning Paths is listed but disabled, without a count; hovering it shows “Coming soon”. It becomes selectable when LP1 ships. Picking a type shows its items. Partners and Categories each have exactly one option selected, as the pills have today, with no “All” option. Opening the page selects the first type, the first partner and the first category.',
    'Counts: a type shows how many items it has in total. A partner shows how many items it has in the selected category, and a category shows how many it has for the selected partner. Search does not change the counts. Partners depend on the dashboard, as today.',
    'The search box sits above the list and searches names within the selected type, partner and category. Upload Excel to Assign stays next to it, unchanged.',
    'Each row keeps production’s layout and links: thumbnail, name (opens the Overview drawer), “<Type> ID: n • r Rating”, and Completion Stats. Production’s Assign Content button is removed. Instead, every row has a checkbox. A bar fixed to the bottom of the page shows “n content selected”, Select All, Deselect All (when something is selected) and Continue to Assign, which is disabled until something is selected.',
    'Select All ticks only the rows visible on the current page, as production does today; it doesn’t reach other pages. Ticks stay when the type, partner, category or search changes, so one assignment can mix partners and types. The count in the bar is the total ticked. Continue to Assign opens the Assign drawer (AS1) with everything ticked.',
    'Not changing: the list rows and their drawers, the footer pagination, and Upload Excel to Assign. There is no Assigned by filter. The bookmark icon is G2.2, and disabling Partners and Categories for Journeys is E2.'
  ],
  outOfScope:[
    'The bookmark icon on rows and its confirmation (G2.2).',
    'Partners and Categories shown disabled when Journeys is selected (E2).',
    'Learning Paths as a content type (LP1).',
    'The People and Bookmarks tabs (TR2, G2.2).',
    'What happens inside the Assign drawer (AS1) and Upload Excel to Assign.'
  ],

  steps:[
    {title:'Assign & Track with a tab bar', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.trt',
     body:'The page is Assign & Track, with a tab bar. For now it has one tab, Content. People and Bookmarks come with their own stories.'},
    {title:'Filter panel', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.cfl',
     body:'Production’s three pill rows become one panel on the left: Content Type, Partners and Categories. Each option shows a count. Hover the info icon on a content type to read what it is.'},
    {title:'Partner and category narrow the list', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'JM&A',cat:'Sales',cq:'',cby:''}, target:'.lib',
     body:'One partner and one category are always selected, as the pills work today. The list shows only items that match both. Counts beside each partner and category tell you how many items you would get.'},
    {title:'Search', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'Phone',cby:''}, target:'.cfr .srch',
     body:'Search looks within the selected type, partner and category. Upload Excel to Assign next to it is unchanged.'},
    {title:'Tick content, then continue', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, click:['.lib tbody tr:nth-child(1) input[type=checkbox]'], target:'.abar',
     body:'Checkboxes are always on, replacing production’s Assign Content button. The bar at the bottom counts what is ticked, offers Select All and Deselect All, and Continue to Assign opens the Assign drawer (AS1) with everything ticked.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Pick two items and continue', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, click:['.lib tbody tr:nth-child(1) input[type=checkbox]','.lib tbody tr:nth-child(2) input[type=checkbox]'], target:'.abar',
     note:'The bar reads “2 content selected”; Continue to Assign is enabled.'},
    {id:'search', kind:'alternative', decision:'designed', name:'Search inside a filter', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'Phone',cby:''}, target:'.lib',
     note:'Only names containing the text, within the selected type, partner and category.'},
    {id:'across-filters', kind:'alternative', decision:'designed', name:'Ticks stay across filters', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, click:['.lib tbody tr:nth-child(1) input[type=checkbox]'], target:'.abar',
     note:'Change the partner, category, type or search and the bar still counts what was ticked; Continue to Assign carries all of it, even across types.'},
    {id:'no-match', kind:'empty', decision:'designed', name:'Nothing matches', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'zzzz',cby:''}, target:'.lib',
     note:'The list says “No content found. Try another partner, category or search.”'},
    {id:'none-ticked', kind:'edge', decision:'designed', name:'Nothing ticked', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.abar',
     note:'The bar reads “0 content selected” and Continue to Assign is disabled.'},
    {id:'select-all', kind:'edge', decision:'rule', name:'Select All with more than one page', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.abar',
     note:'Rule: Select All ticks only the rows on the current page, as production does. Ticks on other pages are made one by one.'},
    {id:'partners-differ', kind:'config', decision:'rule', name:'Dashboards with other partners', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.cfl',
     note:'Rule: the Partners list comes from the dashboard, as production’s pills do; a dashboard with one partner shows one option.'},
    {id:'lp-soon', kind:'config', decision:'designed', name:'Learning Paths not released yet', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.cfi.soon',
     note:'Learning Paths is greyed out with no count; hovering shows “Coming soon”, and clicking does nothing.'},
    {id:'load-fails', kind:'error', decision:'rule', name:'The list fails to load', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:'',cby:''}, target:'.lib',
     note:'Rule: as production does today (loading rows, then the page’s existing error handling); nothing new is designed here.'}
  ],

  rules:[
    'Exactly one type, one partner and one category are selected at all times; the first of each is selected when the page opens.',
    'Counts: a type shows its total items; a partner counts items in the selected category; a category counts items for the selected partner. Search never changes them.',
    'Search applies within the selected type, partner and category.',
    'Ticks are kept when the type, partner, category or search changes, and across pages. The bar counts everything ticked.',
    'Select All ticks only the rows visible on the current page; Deselect All clears all ticks, on every page.',
    'Learning Paths is shown disabled with a “Coming soon” tooltip until LP1 ships; it can’t be selected and has no count.',
    'Continue to Assign is disabled with nothing ticked, and opens the Assign drawer (AS1) with all ticked items, mixed types allowed.',
    'Production’s Assign Content select mode is removed; Upload Excel to Assign and the row links stay as they are.'
  ],

  acceptance:[
    {given:'I open Assign & Track', when:'the page loads', then:'I see a tab bar with Content, a left panel with Content Type, Partners and Categories, and the first option of each is selected'},
    {given:'I pick another content type, partner or category', when:'the list refreshes', then:'it shows only items that match, and each option’s count is as defined in the rules'},
    {given:'I hover the info icon on a content type', when:'the tooltip opens', then:'it explains what the type is'},
    {given:'I type in the search box', when:'the list refreshes', then:'it shows names containing the text within my filters, and the counts don’t change'},
    {given:'nothing matches my filters and search', when:'I look at the list', then:'it says no content was found and suggests another partner, category or search'},
    {given:'I tick items', when:'I look at the bottom bar', then:'it shows how many are ticked, with Select All, Deselect All and Continue to Assign'},
    {given:'the list has more than one page', when:'I press Select All', then:'only the rows on the current page are ticked'},
    {given:'Learning Paths hasn’t shipped', when:'I hover or click it in Content Type', then:'it shows “Coming soon” and can’t be selected'},
    {given:'I tick items and then change a filter or search', when:'the list changes', then:'my earlier ticks are still counted in the bar'},
    {given:'nothing is ticked', when:'I look at Continue to Assign', then:'it is disabled'},
    {given:'I press Continue to Assign', when:'the drawer opens', then:'it opens the Assign drawer with all ticked items'}
  ],

  questions:[
    {q:'What does the page show when it opens: always the first type, partner and category, or the last ones the user used?', owner:'Vidyadhar', blocks:false, resolved:false,
     proposal:'Always the first of each, as production does.'},
    {q:'Do all roles who can open this page also see the checkboxes and Continue to Assign?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'Same access as Assign Content has today.'},
    {q:'Is there a limit on how many items can be ticked in total (by ticking on several pages)?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'No limit.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds', note:'Assign and track live together, so a manager can find content and pick several items to assign in one go.'},
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Decided: a tab bar now, other tabs as they ship; one partner and one category always selected, no All; ticks kept across filters; Assigned by is a separate story (TR1.1); Select All covers only the visible page, as production; Learning Paths shown as coming soon until LP1.'}
  ],
  history:[
    {version:'g2.1-merged', date:'2026-12-14', change:'Bookmark icon reference now points to G2.2 (G2.1 merged into it). Scope unchanged; RE-12893 updated.', why:'PM: merge G2.1 into G2.2'},
    {version:'tr1.1-dropped', date:'2026-12-14', change:'References updated: Assigned by is dropped (no TR1.1), and E2 now disables Partners and Categories for Journeys. TR1’s own scope is unchanged, so it stays ready; RE-12893 updated.', why:'PM: drop TR1.1; E2 only disables the filters'},
    {version:'ready', date:'2026-12-14', change:'Marked ready for dev by the PM. Jira ticket RE-12893 created in Groomed Items, linked both ways.', why:'No blocking questions left'},
    {version:'pm-corrections', date:'2026-12-14', change:'Accepted proposals moved out of Questions (they were already in the description and rules; the decisions are listed under Why). Select All limited to the visible page. Learning Paths shown disabled with “Coming soon”: canvas changed, with a new scenario and acceptance criterion.', why:'PM corrections before ready'},
    {version:'review', date:'2026-12-14', change:'Review gate run: no blocking findings. Added a note that the Assigned by control and Learning Paths type shown in the prototype are TR1.1 and LP1; one more non-blocking question for engineering.', why:'Ready gate'},
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified: 5 steps, 8 scenarios, 7 rules, 9 acceptance criteria, 6 questions (4 resolved). Assigned by moved to TR1.1; the bookmark icon belongs to G2.1.', why:'PM answers on tabs, filters, Assigned by and selection'}
  ]
});
