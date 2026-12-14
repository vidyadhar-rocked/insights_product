STORY({
  id:'AS3',
  title:'Notify learners and send reminders until they complete',
  status:'design',
  size:'M',
  covers:['C3 (reminders)'],
  summary:'As a Hendrick manager assigning training, I want to choose whether learners are told about it and to keep reminding them until they finish, so that assigned training gets done by the due date without me nudging people one by one.',
  depends:['AS1'],
  screens:['Assign & Track › Content › Assign drawer › Due Date & Reminders', 'Review & Confirm', 'Assigned Successfully'],
  changes:[
    '27. Notify learners when assigned (push and email), on by default; off assigns quietly',
    '28. Reminders: repeating (None, Weekly, Monthly) until complete or due date passes; due-soon reminder 3 days before the due date',
    'Found while specifying: production already sends a push and an email when content is assigned, with no way to turn it off; production’s Nudge and Nudge All are manual, once a day per learner. (PM, 14 Dec 2026)',
    'The due-soon reminder is unavailable when the due date is 3 days away or less (canvas, 14 Dec 2026)'
  ],

  description:[
    'Step 3, Due Date & Reminders, gets two sections under the due date (from AS1): Notifications and Reminders.',
    'Notifications: a “Notify learners when assigned” switch, on by default. On keeps production’s behaviour (push notification and email when content is assigned). Off assigns quietly: no assignment push or email.',
    'Reminders › Repeating reminder: None (default), Weekly or Monthly. Weekly or Monthly sends a push and an email on that schedule, counted from the assignment date, to each learner who hasn’t completed the content, and stops when they complete it or the due date passes.',
    'Reminders › Due-soon reminder: a switch, off by default. On sends one push and email 3 days before the due date to learners who haven’t completed. When the due date is 3 days away or less, the switch is off and disabled, with the note “Not available: the due date is 3 days away or less.”',
    'Reminders are separate from production’s manual Nudge and Nudge All: a reminder doesn’t mark a learner “Nudged for today”, and a manual nudge doesn’t stop or move a reminder.',
    'The notification switch only controls the message at assignment. Reminders follow their own choices, so a quiet assignment can still send reminders.',
    'Review & Confirm adds Reminders (for example “Weekly until complete · 3 days before due”, or “None”) and Notifications (On or Off) to its summary, between Due date and Learners.',
    'Assigned Successfully adds Reminders and Notifications (“Learners were notified” or “Assigned quietly (no notification)”) to its summary.'
  ],
  outOfScope:[
    'Changing or stopping reminders after assigning (a later story).',
    'Notifications and reminders when assigning from Assign & Track › People or from Bookmarks (TR3, G2.3).',
    'Upload Excel to Assign: unchanged from production.',
    'Production’s manual Nudge and Nudge All: unchanged.',
    'Reminder wording and email templates: as the app’s current assignment push and email, with a reminder line (engineering and content to supply).'
  ],

  steps:[
    {title:'Notify learners when assigned', route:'content', state:{afPreset:'due-set'}, target:'.drw .db',
     body:'Step 3 now has Notifications and Reminders under the due date. “Notify learners when assigned” is on by default, which is what production does today: a push and an email. Turning it off assigns quietly.'},
    {title:'Repeating reminder', route:'content', state:{afPreset:'due-set+weekly'}, target:'.pills',
     body:'Pick None (default), Weekly or Monthly. Weekly or Monthly reminds each learner who hasn’t finished, counted from the assignment date, until they complete it or the due date passes.'},
    {title:'Due-soon reminder', route:'content', state:{afPreset:'due-set+weekly+soon'}, target:'.dsc-bot',
     body:'One extra reminder 3 days before the due date, to learners who haven’t finished. Off by default.'},
    {title:'Due date too close', route:'content', state:{afPreset:'due-set+weekly+soon+near'}, target:'.dsc-bot',
     body:'When the due date is 3 days away or less, the due-soon reminder can’t be sent: the switch is off and disabled, and the note says why.'},
    {title:'Review shows the choices', route:'content', state:{afPreset:'rev+weekly+soon'}, target:'.rvsum',
     body:'Review & Confirm’s summary adds Reminders and Notifications, between Due date and Learners.'},
    {title:'Assigned', route:'content', state:{afPreset:'done+weekly+soon'}, target:'.drw',
     body:'Assigned Successfully lists the reminders and whether learners were notified.'}
  ],

  scenarios:[
    {id:'default', kind:'happy', decision:'designed', name:'Defaults: notify on, no reminders', route:'content', state:{afPreset:'rev'}, target:'.rvsum',
     note:'Nothing changed on step 3: learners get production’s push and email at assignment, and no reminders. Review shows Reminders “None”, Notifications “On”.'},
    {id:'weekly-soon', kind:'happy', decision:'designed', name:'Weekly plus due-soon', route:'content', state:{afPreset:'rev+weekly+soon'}, target:'.rvsum',
     note:'Review shows “Weekly until complete · 3 days before due”.'},
    {id:'monthly', kind:'alternative', decision:'designed', name:'Monthly', route:'content', state:{afPreset:'rev+monthly'}, target:'.rvsum',
     note:'Review shows “Monthly until complete”.'},
    {id:'quiet', kind:'alternative', decision:'designed', name:'Assign quietly, still remind', route:'content', state:{afPreset:'rev+weekly+quiet'}, target:'.rvsum',
     note:'Notifications Off: no push or email at assignment. Weekly reminders still go out.'},
    {id:'quiet-done', kind:'alternative', decision:'designed', name:'Quiet assignment confirmed', route:'content', state:{afPreset:'done+quiet'}, target:'.drw',
     note:'Assigned Successfully says “Assigned quietly (no notification)”.'},
    {id:'near', kind:'edge', decision:'designed', name:'Due date 3 days away or less', route:'content', state:{afPreset:'due-set+soon+near'}, target:'.dsc-bot',
     note:'Due-soon reminder is off and disabled with “Not available: the due date is 3 days away or less.” If it was on and the date moves closer, it turns off.'},
    {id:'no-date', kind:'edge', decision:'designed', name:'No due date picked yet', route:'content', state:{afPreset:'due'}, target:'.dsc-bot',
     note:'The due-soon note says “Pick a due date above to use it.” Review stays disabled until a date is picked (AS1).'},
    {id:'completed', kind:'edge', decision:'rule', name:'Learner completes', route:'content', state:{afPreset:'rev+weekly+soon'}, target:'.rvsum',
     note:'Rule: once a learner completes the content, they get no more reminders, including the due-soon one.'},
    {id:'past-due', kind:'edge', decision:'rule', name:'Due date passes', route:'content', state:{afPreset:'rev+weekly'}, target:'.rvsum',
     note:'Rule: no reminders after the due date, whether or not the learner completed.'},
    {id:'short-window', kind:'edge', decision:'rule', name:'Due date before the first repeat', route:'content', state:{afPreset:'rev+monthly'}, target:'.rvsum',
     note:'Rule: Monthly with a due date 3 weeks away sends no repeating reminder; nothing is sent on or after the due date.'},
    {id:'nudged', kind:'edge', decision:'rule', name:'Learner was nudged today', route:'content', state:{afPreset:'rev+weekly'}, target:'.rvsum',
     note:'Rule: reminders and manual Nudge are independent. A learner nudged by hand today still gets a reminder due today, and a reminder doesn’t make Nudge show “Nudged for today”.'},
    {id:'removed', kind:'edge', decision:'rule', name:'Learner leaves the dealership or is disabled', route:'content', state:{afPreset:'rev+weekly'}, target:'.rvsum',
     note:'Rule: reminders go only to learners who still hold the assignment and are enabled on the day they’re sent.'},
    {id:'later', kind:'config', decision:'rule', name:'Learner joins later (AS4)', route:'content', state:{afPreset:'rev+weekly'}, target:'.rvsum',
     note:'Rule: someone auto-assigned later (AS4) gets the same notification choice when they’re added and the same reminder schedule, counted from the original assignment date.'},
    {id:'push-off', kind:'edge', decision:'rule', name:'Learner has push notifications off', route:'content', state:{afPreset:'rev+weekly'}, target:'.rvsum',
     note:'Rule: as with Nudge today, the email still goes out when the learner has push turned off.'}
  ],

  rules:[
    'Notify learners when assigned: on by default (production’s push and email); off sends nothing at assignment.',
    'Repeating reminder: None (default), Weekly or Monthly, counted from the assignment date; push and email.',
    'Due-soon reminder: off by default; one push and email 3 days before the due date; unavailable (off, disabled, with a note) when the due date is 3 days away or less.',
    'Reminders go only to enabled learners who still hold the assignment and haven’t completed it, and never on or after the due date.',
    'The notification switch doesn’t affect reminders.',
    'Reminders are independent of manual Nudge and Nudge All, in both directions.',
    'Learners auto-assigned later (AS4) get the same notification choice and reminder schedule.',
    'Review & Confirm and Assigned Successfully show Reminders and Notifications.',
    'Reminder choices are set at assignment and can’t be changed afterwards in this story.'
  ],

  acceptance:[
    {given:'I am on Due Date & Reminders', when:'I change nothing', then:'Notify learners when assigned is on, Repeating reminder is None and Due-soon reminder is off'},
    {given:'Notify learners when assigned is on', when:'I assign', then:'learners get a push and an email, as production does today'},
    {given:'I turn Notify learners when assigned off', when:'I assign', then:'learners get no push or email at assignment, and Assigned Successfully says it was assigned quietly'},
    {given:'I pick Weekly or Monthly', when:'the content is assigned', then:'each learner who hasn’t completed gets a push and an email on that schedule from the assignment date, until they complete or the due date passes'},
    {given:'I turn the due-soon reminder on', when:'it is 3 days before the due date', then:'learners who haven’t completed get one push and email'},
    {given:'the due date is 3 days away or less', when:'I look at the due-soon reminder', then:'it is off and disabled, and the note says why'},
    {given:'a learner completes the content', when:'a reminder would be due', then:'they don’t get it'},
    {given:'I nudged a learner by hand today', when:'their reminder is due today', then:'they still get it, and the reminder doesn’t change what Nudge shows'},
    {given:'I reach Review & Confirm', when:'it loads', then:'the summary shows my Reminders and Notifications choices'}
  ],

  questions:[
    {q:'What do learners get today when content is assigned? Production’s assign request has no notify flag.', owner:'Vidyadhar', blocks:true, resolved:true,
     answer:'A push and an email. AS3 keeps that as the default and adds the switch to turn it off (PM, 14 Dec 2026).',
     proposal:'Confirm with the PM.'},
    {q:'Production’s manual Nudge is limited to once a day per learner. Does an automatic reminder count towards that?', owner:'Vidyadhar', blocks:true, resolved:true,
     answer:'No: reminders are separate from Nudge in both directions (PM, 14 Dec 2026).',
     proposal:'Count a reminder as the day’s nudge.'},
    {q:'Can a manager change or stop reminders after assigning?', owner:'Vidyadhar', blocks:false, resolved:true,
     answer:'Not in AS3; editing goes to a later story (PM, 14 Dec 2026).',
     proposal:'Not in AS3.'},
    {q:'Which repeating reminder is the default?', owner:'Vidyadhar', blocks:false, resolved:true,
     answer:'None, as the canvas has it (PM, 14 Dec 2026).',
     proposal:'Weekly.'},
    {q:'What do the reminder push and email say, and at what time of day are they sent?', owner:'Engineering', blocks:false, resolved:false,
     proposal:'Reuse the assignment push and email with a reminder line (content name, due date); send at the same time of day as other scheduled app notifications.'}
  ],

  why:[
    {date:'Nov 2026', source:'Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds', note:'Hendrick asked for nudges that keep going until the training is done, and a way to assign quietly.'},
    {date:'14 Dec 2026', source:'PM (Vidyadhar)', note:'Assignment already sends push and email; reminders are separate from Nudge; default None; no editing after assigning in AS3.'}
  ],
  history:[
    {version:'1797168034-2ef3', date:'2026-12-13', change:'Candidate story from the slice', why:'Slice 2026-12-13, updated with the PM’s calls'},
    {version:'spec', date:'2026-12-14', change:'Specified in the new ticket format: 6 steps, 14 scenarios, 9 rules, 9 acceptance criteria, 5 questions (4 answered by the PM). Canvas: the due-soon reminder is disabled when the due date is 3 days away or less; walkthrough presets take modifiers (+weekly, +monthly, +soon, +quiet, +near).', why:'Step 4, eighth in build order (AS2 dropped)'}
  ]
});
