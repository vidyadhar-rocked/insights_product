STORY({
  id:'TX1',
  title:'Use the content type names AI Role Plays and Quizzes everywhere',
  status:'ready',
  jira:'RE-12845',
  size:'S',
  covers:['E3 (quizzes)'],
  summary:'As a Hendrick manager, I want Insights to call content by the names my people see in the Rocket app (AI Role Plays and Quizzes, not AI Exercises and Challenge), so that I can match what I read in Insights to what my team is asked to do.',
  depends:[],
  screens:['Dealership Insights › Content Completion', 'User Completion Stats drawer', 'Assign & Track content type list', 'Reports & Analytics › Content Analytics content type list'],
  changes:[
    '3. Content type names: AI Exercises → AI Role Plays, Challenge → Quizzes (chips, filters, Content Completion sub-tabs, reports)'
  ],

  steps:[
    {title:'Quizzes and AI Role Plays sub-tabs', route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'.itabs.sub',
     body:'On Dealership Insights › Content Completion, the sub-tabs read Quizzes, AI Role Plays, Topic of the Month, Assigned Training, in production’s order. Quizzes is production’s Challenge; its table’s first column is Quiz Name.'},
    {title:'AI Role Plays by category', route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'AI Role Plays',open:{0:true}}, target:'table',
     body:'AI Role Plays is production’s AI Exercises: the same category tree with Completed by and Avg. Score. Its header reads Category Name/Role Play Name (n) instead of Category/Exercise Name (n).'},
    {title:'Assigned Training type pills', route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Assigned Training',at:'AI Role Plays'}, target:'.ipills',
     body:'Under Assigned Training, the fourth type pill reads AI Role Plays. Journeys, Collections and Certifications are unchanged.'},
    {title:'A learner’s completion stats', route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Learning Activity'}, click:['table tbody tr:first-child td:first-child a','.ltypes button:last-child'], target:'.ltypes',
     body:'In a learner’s completion stats, the chips read AI Role Plays (n) and Quizzes (n), and their tables start with AI Role Play Name and Quiz Name. The other chip and column changes in this drawer (Learning Paths, All Training / Assigned Training) come with TR4 and LP1.'},
    {title:'Content type list on Assign & Track', route:'content', state:{dr:null,pop:null,md:null}, target:'.cfl',
     body:'Wherever content can be filtered by type, AI Exercises is now AI Role Plays: here on Assign & Track (production’s Content Library pill row), and in Reports & Analytics › Content Analytics when F1 ships. Quizzes can’t be assigned, so they don’t appear in this list.'}
  ],

  scenarios:[
    {id:'happy', kind:'happy', decision:'designed', name:'Quizzes on Content Completion',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'table',
     note:'The Quizzes sub-tab lists each quiz with Completed by, Avg. Points and Avg. Time Taken.'},
    {id:'learner-ai', kind:'alternative', decision:'designed', name:'AI Role Plays in a learner’s stats',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Learning Activity'}, click:['table tbody tr:first-child td:first-child a','.ltypes button:nth-child(4)'], target:'.ltypes',
     note:'The AI Role Plays chip shows the learner’s role plays; the first column is AI Role Play Name.'},
    {id:'analytics-filter', kind:'alternative', decision:'designed', name:'Content Analytics type filter',
     route:'reports', state:{dr:null,pop:null,md:null,rTab:'ca'}, target:'.cfl',
     note:'Reports & Analytics › Content Analytics (F1) lists AI Role Plays among the content types. F1 uses the new names from the start.'},
    {id:'empty', kind:'empty', decision:'rule', name:'No quizzes or role plays completed',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Topic of the Month'}, target:'table, .iempty',
     note:'Rule: empty states keep production’s wording; where they name the type, they use the new name (“No quizzes…”, “No AI role plays…”). Shown here: Topic of the Month’s empty state, which TX1 doesn’t change.'},
    {id:'titles', kind:'edge', decision:'rule', name:'Content whose title contains the old word',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'table',
     note:'Rule: only type labels change. A content title such as “Weekly Service Challenge” or “AI Exercise: Trade-In” stays as its author wrote it.'},
    {id:'forms', kind:'edge', decision:'rule', name:'Singular, plural and in-sentence forms',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'.itabs.sub',
     note:'Rule: AI Role Plays / Quizzes on tabs, chips and filters; AI Role Play / Quiz in column headers and type tags; “AI role plays” / “quizzes” inside sentences.'},
    {id:'other-accounts', kind:'config', decision:'rule', name:'Dashboards other than Hendrick',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'.itabs.sub',
     note:'Rule: every dashboard and account gets the new names. On dashboards that show 19 columns, production’s AI Exercises Completed column becomes AI Role Plays Completed (Quizzes Completed already uses the name).'},
    {id:'exports', kind:'config', decision:'rule', name:'Exports, scheduled reports and emails',
     route:'reports', state:{dr:null,pop:null,md:null,rTab:'sch'}, target:'.top h1',
     note:'Rule: from the release, every file and email Insights generates (Email Report, One Time Exports, Scheduled Reports: report names, sheet names, column headers) uses the new names. Schedules set up before the release keep running unchanged; their next file uses the new names.'},
    {id:'app', kind:'config', decision:'rule', name:'Rocket app',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'AI Role Plays'}, target:'.itabs.sub',
     note:'Rule: the Rocket app already says AI Role Plays and Quizzes. Nothing changes there; this story brings Insights in line with it.'},
    {id:'no-error-path', kind:'error', decision:'rule', name:'Nothing new can fail',
     route:'dealership', state:{dr:null,pop:null,md:null,dTab:'Content Completion',cc:'Quizzes'}, target:'table',
     note:'Rule: the names are labels. No data, filter value or saved setting changes, so there is no new error state and no migration.'}
  ],

  rules:[
    'AI Role Plays is production’s AI Exercises, and Quizzes is production’s Challenge: the same content and the same data, with new names.',
    'Forms: AI Role Plays and Quizzes on tabs, chips, pills and filters; AI Role Play and Quiz in column headers (AI Role Play Name, Quiz Name) and type tags; “AI role plays” and “quizzes” inside sentences.',
    'Dealership Insights › Content Completion: sub-tabs Quizzes, AI Role Plays, Topic of the Month, Assigned Training, in production’s order. The AI Role Plays tree header reads Category Name/Role Play Name (n). Assigned Training’s fourth pill reads AI Role Plays.',
    'User Completion Stats: the chips and table headers use the new names. Other changes to this drawer (Learning Paths, All Training / Assigned Training, column changes) belong to TR4 and LP1.',
    'Content type filters (Assign & Track, Content Analytics) list AI Role Plays. Quizzes appear only where production lists Challenge today.',
    'Only type labels change. Content titles, descriptions and partner names never change.',
    'Internal type keys, API fields and stored filter values do not change, so saved filters and existing scheduled reports keep working.',
    'Empty states keep production’s wording, with the new name where they name the type.',
    'The new names apply to every dashboard and account, not only Hendrick. On dashboards that show it, the AI Exercises Completed column becomes AI Role Plays Completed.',
    'From the release, every file and email Insights generates uses the new names: Email Report, One Time Exports and Scheduled Reports (report names, sheet names, column headers). Schedules set up before the release keep running unchanged, and their next file uses the new names.',
    'Who can see what does not change.'
  ],

  acceptance:[
    {given:'I open a dealership’s Content Completion tab', when:'it loads', then:'the sub-tabs read Quizzes, AI Role Plays, Topic of the Month, Assigned Training, and no tab says Challenge or AI Exercises'},
    {given:'I open the Quizzes sub-tab', when:'it loads', then:'it shows production’s Challenge data under the header Quiz Name'},
    {given:'I open the AI Role Plays sub-tab', when:'it loads', then:'it shows production’s AI Exercises tree with the header Category Name/Role Play Name (n)'},
    {given:'I open a learner’s completion stats', when:'I look at the chips', then:'they read AI Role Plays (n) and Quizzes (n), and their tables start with AI Role Play Name and Quiz Name'},
    {given:'I filter content by type on Assign & Track', when:'I look at the type list', then:'it offers AI Role Plays, not AI Exercises, and filtering by it returns the same items as AI Exercises did'},
    {given:'a report was scheduled before the release', when:'it next runs', then:'it is sent on its usual schedule, and its file says AI Role Plays and Quizzes, not AI Exercises and Challenge'},
    {given:'I switch to another dashboard, such as RockED Internal', when:'I open Content Completion or the Dealerships table', then:'it uses AI Role Plays and Quizzes too'},
    {given:'a content item’s title contains “Challenge”', when:'it is listed anywhere', then:'its title is unchanged'},
    {given:'a filter or scheduled report was saved with AI Exercises before the release', when:'it is used after the release', then:'it returns the same content, shown under the name AI Role Plays'}
  ],

  questions:[
    {q:'Do the new names apply to every dashboard and account, or only to Hendrick?', owner:'Vidyadhar', blocks:true, resolved:true, answer:'Every account, not only Hendrick (PM, 13 Dec 2026).',
     proposal:'Every account: the app already uses these names for everyone. Answer once for E1 and TX1.'},
    {q:'Do files and emails Insights generates use the new names: Email Report, One Time Exports, Scheduled Reports (report names, sheet names, column headers), including schedules set up before the release?', owner:'Vidyadhar', blocks:true, resolved:true,
     answer:'Yes, from the release, everywhere; existing schedules keep running (PM, 13 Dec 2026).',
     proposal:'Yes, from the release, everywhere. Existing schedules keep running unchanged; their next file uses the new names.'},
    {q:'Production’s Challenge sub-tab on Dealership Insights was empty when walked, so its columns weren’t seen. The canvas shows Quiz Name, Completed by, Avg. Points, Avg. Time Taken. Are these production’s columns?', owner:'Engineering', blocks:false,
     proposal:'TX1 renames only: keep production’s columns and rename the first to Quiz Name. Any other column change needs its own story.'},
    {q:'Who tells clients, and updates help articles and RockED CoPilot, so they all use AI Role Plays and Quizzes from the release?', owner:'PX / Engineering', blocks:false,
     proposal:'PX: release note and help articles. Engineering: whatever CoPilot uses to name content types. Same release as TX1.'},
    {q:'Can global search or a filter be typed into with a type name (e.g. “challenge”)? If so, should the old names still find the renamed type?', owner:'Engineering', blocks:false,
     proposal:'Search matches titles only today, as far as the walk showed; if it matches type names, accept both old and new names for one release.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests, item E3',
     note:'Hendrick asked where to see quizzes in Insights. Insights calls them Challenge, and calls role plays AI Exercises, while the app uses Quizzes and AI Role Plays.'},
    {date:'13 Dec 2026', source:'PM (Vidyadhar)',
     note:'Confirmed: the renames are the fix for E3 (quizzes). AI Role Plays = AI Exercises; Quizzes = Challenge.'}
  ],
  history:[
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-13', change:'Specified on canvas 1797179761-8a58: 5 steps, 10 scenarios, 9 rules, 7 acceptance criteria, 5 questions (2 blocking) after the review gate.', why:'Step 4, second in build order'},
    {version:'answers', date:'2026-12-13', change:'Both blocking questions answered: every account; exports, scheduled reports and emails use the new names. 2 rules and 2 acceptance criteria added.', why:'PM answers to the review gate'},
    {version:'ready', date:'2026-12-13', change:'Marked ready for dev by the PM.', why:'No blocking questions left'},
    {version:'RE-12845', date:'2026-12-13', change:'Jira ticket RE-12845 created with the walkthrough link in its description and Web links; the panel links back to it.', why:'Handover to engineering'}
  ]
});
