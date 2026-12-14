STORY({
  id:'E2',
  title:'Journeys: Partners and Categories disabled',
  status:'ready',
  jira:'RE-12894',
  size:'S',
  covers:['E2 (Journeys filter bug)'],
  summary:'As a Hendrick manager browsing journeys on Assign & Track, I want the Partners and Categories filters shown as unavailable, so that I don’t expect them to narrow a list they don’t apply to.',
  depends:['TR1'],
  screens:['Assign & Track › Content'],
  changes:[
    '18. With Journeys selected, Partners and Categories are shown disabled',
    'Found while specifying: production has no partner or category filtering for journeys; the earlier explanatory note is dropped (PM, 14 Dec 2026)'
  ],

  description:[
    'When Journeys is selected in Content Type, the Partners and Categories groups stay in the panel but are disabled: their options are greyed out, have no count, nothing is selected, and clicking them does nothing.',
    'The list shows every journey, filtered only by search, as production does today.',
    'Picking another content type enables Partners and Categories again, with the partner and category that were selected before Journeys.',
    'No tooltip or note is added.'
  ],
  outOfScope:[
    'The filter panel itself, its counts and search (TR1).',
    'Grouping journeys by partner or category.'
  ],

  steps:[
    {title:'Journeys selected', route:'content', state:{dr:null,pop:null,md:null,ct:'Journeys',partner:'RockED',cat:'Sales',cq:''}, target:'.cfl',
     body:'With Journeys selected, Partners and Categories are greyed out and can’t be used. The list shows every journey.'},
    {title:'Back to another type', route:'content', state:{dr:null,pop:null,md:null,ct:'Certifications',partner:'RockED',cat:'Sales',cq:''}, target:'.cfl',
     body:'Picking any other type enables Partners and Categories again, with the earlier choices still selected.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Browse journeys', route:'content', state:{dr:null,pop:null,md:null,ct:'Journeys',partner:'RockED',cat:'Sales',cq:''}, target:'.cfl',
     note:'Partners and Categories are disabled; every journey is listed.'},
    {id:'search', kind:'alternative', decision:'designed', name:'Search journeys', route:'content', state:{dr:null,pop:null,md:null,ct:'Journeys',partner:'RockED',cat:'Sales',cq:'Discovery'}, target:'.lib',
     note:'Search still works; the disabled filters don’t affect it.'},
    {id:'ticked', kind:'edge', decision:'rule', name:'Items ticked under another type', route:'content', state:{dr:null,pop:null,md:null,ct:'Journeys',partner:'RockED',cat:'Sales',cq:''}, target:'.abar',
     note:'Rule: ticks made under other types stay ticked (TR1); switching to Journeys doesn’t clear them.'}
  ],

  rules:[
    'With Journeys selected, Partners and Categories are visible but disabled: greyed out, no counts, nothing selected, not clickable.',
    'The journeys list ignores partner and category, as production does.',
    'Leaving Journeys restores the previous partner and category.'
  ],

  acceptance:[
    {given:'I select Journeys', when:'the panel updates', then:'Partners and Categories are greyed out, show no counts and can’t be clicked'},
    {given:'Journeys is selected', when:'I look at the list', then:'every journey is listed, filtered only by search'},
    {given:'I had a partner and category selected before Journeys', when:'I pick another content type', then:'Partners and Categories are enabled again with those choices'}
  ],

  questions:[],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests', note:'Journeys showed up under every partner and category.'},
    {date:'13 Dec 2026', source:'PM (Vidyadhar)', note:'Agreed with Hendrick: partner and category don’t apply to journeys.'},
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Decided: E2 only disables Partners and Categories for Journeys, as production has no partner or category for them; no note.'}
  ],
  history:[
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified: 2 steps, 3 scenarios, 3 rules, 3 acceptance criteria. Canvas: Partners and Categories now shown disabled for Journeys; the note is removed.', why:'PM: E2 is only about disabling the other filters'},
    {version:'ready', date:'2026-12-14', change:'Marked ready for dev by the PM. Jira ticket RE-12894 created in Groomed Items, linked both ways.', why:'No blocking questions left'}
  ]
});
