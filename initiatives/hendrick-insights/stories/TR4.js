STORY({
 "id": "TR4",
 "title": "Learner's training: All Training and Assigned Training, opened from People",
 "status": "ready",
 "size": "M",
 "covers": [
  "Training (assign + track)"
 ],
 "summary": "As a Hendrick manager, I want one panel per person showing their overall progress, everything they have completed, and everything assigned to them with due dates, so that I can see at a glance who needs a nudge and on what.",
 "depends": [
  "AS1",
  "TR2",
  "TX1"
 ],
 "changes": [
  "12. Content Completion splits into All Training and Assigned Training tabs, with chips per type; failed scores marked Failed; Assigned Training adds Assigned By, Assigned On and Due Date (Overdue)",
  "Opened from Assign & Track › People: lands on Assigned Training, Certification chip (merged from TR2.1, PM, 14 Dec 2026)",
  "Profile card: production’s, plus Learning Units Completed and Learning Time Spent (PM, 14 Dec 2026)",
  "Challenge keeps its name (TX1); Learning Paths chip shown as coming soon until LP1 (PM, 14 Dec 2026)",
  "Search, Filters, Email Report and paging kept from production in both tabs (PM, 14 Dec 2026)",
  "Found while specifying: the prototype’s card had dropped streaks and stars, renamed Challenge to Quizzes, and had no toolbar; all brought back to production on 14 Dec",
  "Production’s table columns kept, including Last Activity and Collection’s Pre-Assessment and Exam statuses (PM, 14 Dec 2026)"
 ],
 "steps": [
  {
   "title": "Open a person from People",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw",
   "body": "Clicking a name on Assign & Track › People opens User Completion Stats on the Assigned Training tab, Certifications chip."
  },
  {
   "title": "Profile card",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".ucard",
   "body": "Production’s card, unchanged, with two more stats: Learning Units Completed and Learning Time Spent. View More still shows app version, push, last activity and last seen."
  },
  {
   "title": "What’s assigned, and what’s late",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "body": "Assigned Training lists everything assigned to this person, with Assigned By, Assigned On and Due Date. Late items show a red Overdue under the date."
  },
  {
   "title": "Search, filters and report",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".ltoolw",
   "body": "Search, Filters and Email Report stay as in production, in both tabs."
  },
  {
   "title": "All Training",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a"
   ],
   "target": ".ltypes",
   "body": "From Dealership Insights the panel opens on All Training, as today. Chips per type, with Challenge keeping its name, and Learning Paths shown as coming soon."
  },
  {
   "title": "Failed scores",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a"
   ],
   "target": ".drw table",
   "body": "Exam scores below the pass mark show a red Failed under the score."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Check an overdue person",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "note": "The most overdue person from People; their late items are marked Overdue."
  },
  {
   "id": "from-dealership",
   "kind": "alternative",
   "decision": "designed",
   "name": "Open from Dealership Insights",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a"
   ],
   "target": ".drw",
   "note": "Lands on All Training, Certifications, as production does."
  },
  {
   "id": "challenge",
   "kind": "alternative",
   "decision": "designed",
   "name": "Challenge chip",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a",
    ".ltypes button:nth-child(5)"
   ],
   "target": ".drw table",
   "note": "All Training only: Challenge Name, Completion Status, Points, Time Taken, Completion Date."
  },
  {
   "id": "view-more",
   "kind": "alternative",
   "decision": "designed",
   "name": "View More",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a",
    ".umore"
   ],
   "target": ".ucard",
   "note": "Shows App Version, Push Notifications, Last Activity and Last Seen; the link becomes View Less."
  },
  {
   "id": "lp-soon",
   "kind": "config",
   "decision": "designed",
   "name": "Learning Paths not released",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".pill.soon",
   "note": "Greyed out, no count; hover shows Coming soon."
  },
  {
   "id": "nothing-assigned",
   "kind": "empty",
   "decision": "rule",
   "name": "Nothing assigned",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "A",
     "d": 1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "note": "Rule: Assigned Training shows production’s empty text; chip counts are 0."
  },
  {
   "id": "no-match",
   "kind": "empty",
   "decision": "rule",
   "name": "Search finds nothing",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "note": "Rule: “No completion data for this view. Try another tab, search, or filters.”"
  },
  {
   "id": "assigned-twice",
   "kind": "edge",
   "decision": "rule",
   "name": "Item assigned twice",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "note": "Rule: one row, from the latest assignment, matching TR2’s counts."
  },
  {
   "id": "completed-late",
   "kind": "edge",
   "decision": "rule",
   "name": "Completed after the due date",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "click": [
    "table tbody tr:first-child td:nth-child(2) a"
   ],
   "target": ".drw table",
   "note": "Rule: no Overdue marker once completed."
  },
  {
   "id": "load-fails",
   "kind": "error",
   "decision": "rule",
   "name": "The panel fails to load",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "pf": {
     "store": "",
     "dept": "",
     "role": "",
     "q": ""
    },
    "ps": {
     "k": "Od",
     "d": -1
    }
   },
   "target": "table",
   "note": "Rule: production’s existing error handling for this drawer."
  }
 ],
 "rules": [
  "Profile card is production’s plus Learning Units Completed and Learning Time Spent (all time).",
  "Two tabs, All Training and Assigned Training, each with production’s Search, Filters, Email Report and paging (20 rows).",
  "Chip order: Certifications, Collections, Journeys, AI Role Plays, Challenge (All Training only), Learning Paths (coming soon until LP1).",
  "Each chip’s table keeps production’s columns, including Last Activity; Assigned Training adds Assigned By, Assigned On and Due Date after them.",
  "Assigned Training: one row per currently assigned item, latest assignment counts; adds Assigned By, Assigned On, Due Date; Overdue when not completed and past due.",
  "Failed: certification exam score below the pass mark gets a red Failed note; AI role play below pass shows a Failed status.",
  "Opened from People → Assigned Training, Certifications. Opened elsewhere → All Training, Certifications.",
  "Empty: production’s “No completion data for this view. Try another tab, search, or filters.”"
 ],
 "acceptance": [
  {
   "given": "I click a name on Assign & Track › People",
   "when": "the drawer opens",
   "then": "it shows that person on the Assigned Training tab with the Certifications chip selected"
  },
  {
   "given": "I click an employee on Dealership Insights",
   "when": "the drawer opens",
   "then": "it shows All Training with Certifications, as today"
  },
  {
   "given": "the drawer is open",
   "when": "I look at the profile card",
   "then": "I see production’s card plus Learning Units Completed and Learning Time Spent"
  },
  {
   "given": "I am on Assigned Training",
   "when": "I look at a chip’s table",
   "then": "each row shows Assigned By, Assigned On and Due Date, and late items not completed show Overdue"
  },
  {
   "given": "I open any chip",
   "when": "I look at the table",
   "then": "it has production’s columns for that type, including Last Activity"
  },
  {
   "given": "a person has items assigned",
   "when": "I add up the Assigned Training chip counts",
   "then": "they equal that person’s Assigned count on People"
  },
  {
   "given": "I am on All Training",
   "when": "I look at the chips",
   "then": "Challenge keeps its name and Learning Paths is greyed out with “Coming soon”"
  },
  {
   "given": "I am on Assigned Training",
   "when": "I look at the chips",
   "then": "there is no Challenge chip"
  },
  {
   "given": "a certification exam score is below the pass mark",
   "when": "I look at the row",
   "then": "the score shows a red Failed under it"
  },
  {
   "given": "either tab",
   "when": "I use Search, Filters or Email Report",
   "then": "they work as in production, and the table pages 20 rows at a time"
  },
  {
   "given": "nothing matches",
   "when": "I look at the table",
   "then": "it shows production’s empty text"
  }
 ],
 "questions": [
  {
   "q": "Where does the pass mark for certification exams and AI role plays come from, and is it available to the panel?",
   "owner": "Engineering",
   "blocks": false,
   "resolved": false,
   "proposal": "The pass mark set on each certification and role play."
  },
  {
   "q": "Learning Time Spent: same definition as Learning Time on the dashboard (minutes in content, all time)?",
   "owner": "Engineering",
   "blocks": false,
   "resolved": false,
   "proposal": "Yes, all time, shown in hours with one decimal."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "A manager opening one learner wants everything they have done and everything assigned to them, with due dates."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: opening a person from People ships with this redesigned panel, since a manager clicking a user wants their overall picture. From People it opens on Assigned Training with the Certification sub-chip; People's filters don't carry over."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: TR4 doesn't wait for LP1; Learning Paths shows as coming soon in the panel, as in TR1."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: production’s profile card plus Learning Units and time spent; TR4’s tabs, chips and tables; Challenge keeps its name; production’s Search, Filters, Email Report and paging stay in both tabs; no Progress column."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: keep production’s table columns (Last Activity, Collection’s Pre-Assessment and Exam statuses) in the panel."
  }
 ],
 "history": [
  {
   "version": "1797168034-2ef3",
   "date": "2026-12-13",
   "change": "Candidate story from the slice",
   "why": "Slice 2026-12-13, updated with the PM's calls"
  },
  {
   "version": "merge",
   "date": "2026-12-14",
   "change": "TR2.1 (open a person from People) merged into TR4.",
   "why": "PM: ship opening a person together with the redesigned panel"
  },
  {
   "version": "no-lp1-wait",
   "date": "2026-12-14",
   "change": "Dependency on LP1 removed; Learning Paths shown as coming soon until LP1.",
   "why": "PM"
  },
  {
   "version": "spec",
   "date": "2026-12-14",
   "change": "Specified: 6 steps, 10 scenarios, 7 rules, 10 acceptance criteria, 2 open questions for engineering. Canvas: profile card back to production’s (streaks, stars, View More, pencil) plus LUs and time; Quizzes renamed back to Challenge; Learning Paths chip coming soon; Search, Filters, Email Report, paging and empty text added; opening from People lands on Assigned Training.",
   "why": "PM answers on card, Challenge, toolbar and Progress"
  },
  {
   "version": "prod-columns",
   "date": "2026-12-14",
   "change": "Production’s columns restored in every chip’s table, in the canvas and in the story (description, rule, acceptance criterion).",
   "why": "PM: include the columns production has today"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM. Jira ticket RE-12911 created in Groomed Items, linked both ways.",
   "why": "No blocking questions left"
  }
 ],
 "jira": "RE-12911",
 "screens": [
  "User Completion Stats drawer",
  "Assign & Track › People",
  "Dealership Insights"
 ],
 "description": [
  "This is production’s User Completion Stats drawer, opened by clicking a person’s name. It opens from Dealership Insights, as today, and from Assign & Track › People (TR2).",
  "Profile card: as production (initials, name, Enabled chip, pencil menu with Disable User and Change Role, email, “<Role> at <Dealership>”, Current Streak, Highest Streak, Lifetime Stars, View More / View Less for App Version, Push Notifications, Last Activity and Last Seen), plus two stats: Learning Units Completed and Learning Time Spent (all time).",
  "Content Completion has two tabs, All Training and Assigned Training, replacing production’s Assigned Training chip. Each tab has production’s Search, Filters and Email Report above the chips, and production’s paging (“Rows per page: 20”) under the table. Filters are Completion Date on All Training, and Completion Date and Due Date on Assigned Training.",
  "Chips with counts, in this order: Certifications, Collections, Journeys, AI Role Plays, Challenge (All Training only, as challenges can’t be assigned), then Learning Paths, which is greyed out with a “Coming soon” tooltip until LP1 ships. Each chip’s count follows the tab and the search.",
  "Tables keep production’s columns: Certification: Code, Certification Name, Completion Status, Exam Score, Completed On, Last Activity. Collection: Collection Name, Collection Status, Pre-Assessment Status, Pre-Assessment Score, Exam Status, Exam Score, Completion Date, Last Activity. Journey: Journey Name, Completion Status, Completion Date, Last Activity. AI Role Plays: AI Role Play Name, Completion Status, Highest Score, No. of Times Attempted, Last Completed On, Last Activity. Challenge: Challenge Name, Completion Status, Points, Time Taken, Completion Date, Last Activity. On Assigned Training, Assigned By, Assigned On and Due Date follow them.",
  "A certification exam below the pass mark shows the score with a red “Failed” under it, and the status stays In Progress. An AI role play below its pass score shows a red Failed status.",
  "Assigned Training lists the items currently assigned to the person, one row per item, with the latest assignment counting (as TR2’s counts, so the chip counts add up to the People row’s Assigned). Each row adds Assigned By, Assigned On and Due Date; an item not completed after its due date shows a red “Overdue” under the date.",
  "Opened from People, the drawer lands on Assigned Training with the Certifications chip. Opened from Dealership Insights, it lands on All Training with Certifications, as today. Nothing from the page’s filters carries over.",
  "With nothing to show, the table says “No completion data for this view. Try another tab, search, or filters.” (production’s text)."
 ],
 "outOfScope": [
  "The People list (TR2) and assigning from it (TR3).",
  "Learning Paths content in the panel (LP1); TR4 only shows the chip as coming soon.",
  "The AI Role Plays name itself (TX1).",
  "Nudging or unassigning from the panel (C8, not in this initiative)."
 ]
});
