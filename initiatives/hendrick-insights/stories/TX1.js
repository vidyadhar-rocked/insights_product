STORY({
 "id": "TX1",
 "title": "Use the name AI Role Plays everywhere; Challenge keeps its name",
 "status": "ready",
 "jira": "RE-12845",
 "size": "S",
 "covers": [
  "E3 (quizzes)"
 ],
 "summary": "As a Hendrick manager, I want Insights to call role plays by the name my people see in the Rocket app (AI Role Plays, not AI Exercises), and to find quizzes inside their challenges, so that I can match what I read in Insights to what my team is asked to do.",
 "depends": [],
 "screens": [
  "Dealership Insights › Content Completion",
  "User Completion Stats drawer",
  "Assign & Track content type list",
  "Reports & Analytics › Content Analytics content type list"
 ],
 "description": [
  "Rename the content type AI Exercises to AI Role Plays across Insights: the Content Completion chip and its tree header “Category Name/Role Play Name (n)”, Assigned Training’s fourth type, the chip in a learner’s completion stats and its “AI Role Play Name” column, and the content type filters on Assign & Track and Content Analytics.",
  "Forms: “AI Role Plays” on chips, pills and filters; “AI Role Play” in column headers and type tags; “AI role plays” inside sentences.",
  "Challenge keeps its name. Its tree stays “Challenge Name/Quiz Name”, with the quizzes inside each challenge, as in production.",
  "From the release, every file and email Insights generates uses AI Role Plays: Email Report, One Time Exports and Scheduled Reports, including schedules that already exist.",
  "Only labels change: type keys, API fields, stored filters and content titles stay as they are. This applies to every dashboard and account."
 ],
 "outOfScope": [
  "The 19-column Dealerships table, which already says “AI Role Play Completed”.",
  "Other changes to the learner’s completion stats (TR4, LP1).",
  "Renaming Challenge or Quiz."
 ],
 "changes": [
  "3. Content type names: AI Exercises → AI Role Plays (chips, filters, Content Completion, reports). Challenge keeps its name; the quizzes inside a challenge are called Quiz, as production already does (PM, 13 Dec 2026; the slice had Challenge → Quizzes)"
 ],
 "steps": [
  {
   "title": "AI Role Plays by category",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays",
    "open": {
     "0": true
    }
   },
   "target": "table",
   "body": "On Dealership Insights › Content Completion, the AI Exercises chip is now AI Role Plays. The category tree, Completed by and Avg. Score are as in production; the header reads Category Name/Role Play Name (n). Production also shows a Latest Activity panel beside the tree; it stays, with “completed <role play>” in each card."
  },
  {
   "title": "Assigned Training type",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "Assigned Training",
    "at": "AI Role Plays"
   },
   "target": ".ccseg",
   "body": "Under Assigned Training, the fourth type reads AI Role Plays. Journeys, Collections and Certifications are unchanged."
  },
  {
   "title": "A learner’s completion stats",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a",
    ".ltypes button:nth-child(4)"
   ],
   "target": ".ltypes",
   "body": "In a learner’s completion stats, the AI Exercises chip reads AI Role Plays (n) and its table starts with AI Role Play Name. The Challenge chip and table keep production’s names. Other changes to this drawer (Learning Paths, All Training / Assigned Training) come with TR4 and LP1."
  },
  {
   "title": "Content type list on Assign & Track",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".cfl",
   "body": "Wherever content can be filtered by type, AI Exercises is now AI Role Plays: here on Assign & Track (production’s Content Library pill row), and in Reports & Analytics › Content Analytics when F1 ships."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "AI Role Plays on Content Completion",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays",
    "open": {
     "0": true
    }
   },
   "target": "table",
   "note": "The AI Role Plays chip shows production’s AI Exercises tree under the new name."
  },
  {
   "id": "challenge",
   "kind": "alternative",
   "decision": "designed",
   "name": "Challenge and its quizzes",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "Challenge",
    "copen": {
     "0": true
    }
   },
   "target": "table",
   "note": "Rule: Challenge keeps its name. Its tree stays “Challenge Name/Quiz Name”: each challenge expands into its quizzes, a challenge name opens Challenge Details, and a quiz opens its side panel, as in production."
  },
  {
   "id": "learner-ai",
   "kind": "alternative",
   "decision": "designed",
   "name": "AI Role Plays in a learner’s stats",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "click": [
    "table tbody tr:first-child td:first-child a",
    ".ltypes button:nth-child(4)"
   ],
   "target": ".ltypes",
   "note": "The AI Role Plays chip shows the learner’s role plays; the first column is AI Role Play Name."
  },
  {
   "id": "analytics-filter",
   "kind": "alternative",
   "decision": "designed",
   "name": "Content Analytics type filter",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca"
   },
   "target": ".cfl",
   "note": "Reports & Analytics › Content Analytics (F1) lists AI Role Plays among the content types. F1 uses the new name from the start."
  },
  {
   "id": "empty",
   "kind": "empty",
   "decision": "rule",
   "name": "No role plays completed",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "Topic of the Month"
   },
   "target": "table, .iempty",
   "note": "Rule: empty states keep production’s wording (“No content found.”)."
  },
  {
   "id": "titles",
   "kind": "edge",
   "decision": "rule",
   "name": "Content whose title contains the old word",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays"
   },
   "target": "table",
   "note": "Rule: only type labels change. A content title such as “AI Exercise: Trade-In” stays as its author wrote it."
  },
  {
   "id": "forms",
   "kind": "edge",
   "decision": "rule",
   "name": "Singular, plural and in-sentence forms",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays"
   },
   "target": ".cchips",
   "note": "Rule: AI Role Plays on chips, pills and filters; AI Role Play in column headers and type tags; “AI role plays” inside sentences."
  },
  {
   "id": "other-accounts",
   "kind": "config",
   "decision": "rule",
   "name": "Dashboards other than Hendrick",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays"
   },
   "target": ".cchips",
   "note": "Rule: every dashboard and account gets the new name. On dashboards that show 19 columns, production’s Dealerships table already labels that column AI Role Play Completed, so it doesn’t change."
  },
  {
   "id": "exports",
   "kind": "config",
   "decision": "rule",
   "name": "Exports, scheduled reports and emails",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "sch"
   },
   "target": ".top h1",
   "note": "Rule: from the release, every file and email Insights generates says AI Role Plays, not AI Exercises. Schedules set up before the release keep running unchanged; their next file uses the new name."
  },
  {
   "id": "no-error-path",
   "kind": "error",
   "decision": "rule",
   "name": "Nothing new can fail",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Content Completion",
    "cc": "AI Role Plays"
   },
   "target": "table",
   "note": "Rule: the name is a label. No data, filter value or saved setting changes, so there is no new error state and no migration."
  }
 ],
 "rules": [
  "AI Role Plays is production’s AI Exercises: the same content and the same data, with a new name.",
  "Challenge keeps its name everywhere (chip, learner stats, reports). Its tree stays “Challenge Name/Quiz Name”, and the quizzes inside a challenge are called Quiz, as in production today.",
  "Forms: AI Role Plays on chips, pills and filters; AI Role Play in column headers (AI Role Play Name) and type tags; “AI role plays” inside sentences.",
  "Dealership Insights › Content Completion: chips Challenge, AI Role Plays, Topic of the Month, Assigned Training (plus any partner chips the dashboard has), in production’s order and style. The AI Role Plays tree header reads Category Name/Role Play Name (n). Its Latest Activity panel stays. Assigned Training’s fourth type reads AI Role Plays.",
  "User Completion Stats: the AI Exercises chip and table header use the new name. Other changes to this drawer belong to TR4 and LP1.",
  "Content type filters (Assign & Track, Content Analytics) list AI Role Plays.",
  "Only type labels change. Content titles, descriptions and partner names never change.",
  "Internal type keys, API fields and stored filter values do not change, so saved filters and existing scheduled reports keep working.",
  "Empty states keep production’s wording.",
  "The new name applies to every dashboard and account, not only Hendrick. The 19-column Dealerships table already says AI Role Play Completed in production and is not changed by this story.",
  "From the release, every file and email Insights generates uses AI Role Plays: Email Report, One Time Exports and Scheduled Reports (report names, sheet names, column headers). Schedules set up before the release keep running unchanged, and their next file uses the new name.",
  "Who can see what does not change."
 ],
 "acceptance": [
  {
   "given": "I open a dealership’s Content Completion tab",
   "when": "it loads",
   "then": "the chips read Challenge, AI Role Plays, Topic of the Month, Assigned Training, and none says AI Exercises"
  },
  {
   "given": "I open the AI Role Plays chip",
   "when": "it loads",
   "then": "it shows production’s AI Exercises tree with the header Category Name/Role Play Name (n), and the Latest Activity panel"
  },
  {
   "given": "I open the Challenge chip",
   "when": "it loads",
   "then": "it is unchanged from production: challenges that expand into quizzes, under “Challenge Name/Quiz Name”"
  },
  {
   "given": "I open a learner’s completion stats",
   "when": "I look at the chips",
   "then": "the role plays chip reads AI Role Plays (n) and its table starts with AI Role Play Name; the Challenge chip is unchanged"
  },
  {
   "given": "I filter content by type on Assign & Track",
   "when": "I look at the type list",
   "then": "it offers AI Role Plays, not AI Exercises, and filtering by it returns the same items as AI Exercises did"
  },
  {
   "given": "a report was scheduled before the release",
   "when": "it next runs",
   "then": "it is sent on its usual schedule, and its file says AI Role Plays, not AI Exercises"
  },
  {
   "given": "I switch to another dashboard, such as RockED Internal",
   "when": "I open Content Completion",
   "then": "it uses AI Role Plays too"
  },
  {
   "given": "a filter or scheduled report was saved with AI Exercises before the release",
   "when": "it is used after the release",
   "then": "it returns the same content, shown under the name AI Role Plays"
  }
 ],
 "questions": [
  {
   "q": "In production the Content Completion chips come from the server (each has a title and slug, and partner or OEM content can add chips with a logo). Is “AI Exercises” there a server or config value rather than front-end text?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "Engineering confirms where the chip titles come from, and renames AI Exercises at that source so every dashboard gets it."
  },
  {
   "q": "Who tells clients, and updates help articles and RockED CoPilot, so they all use AI Role Plays from the release?",
   "owner": "PX / Engineering",
   "blocks": false,
   "proposal": "PX: release note and help articles. Engineering: whatever CoPilot uses to name content types. Same release as TX1."
  },
  {
   "q": "Can global search or a filter be typed into with a type name (e.g. “exercise”)? If so, should the old name still find the renamed type?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "Search matches titles only today, as far as the walk showed; if it matches type names, accept both old and new names for one release."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests, item E3",
   "note": "Hendrick asked where to see quizzes in Insights. Insights calls role plays AI Exercises while the app says AI Role Plays; quizzes sit inside challenges."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "First decision: AI Role Plays = AI Exercises; Quizzes = Challenge."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar), after the production check",
   "note": "Production shows a Challenge holds several quizzes, so Challenge keeps its name and only its inner rows say Quiz. AI Exercises → AI Role Plays stands."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Vidyadhar / Pen on Paper)",
   "note": "The requirement canvas’s Content Completion is behind production (drift item 13 in the slice report): plain tabs instead of chips, a flat “Quizzes” list instead of the Challenge tree, no Latest Activity panel, an empty Topic of the Month. Bring it up to production (with AI Role Plays) before TX1’s walkthrough is checked again? Done on 13 Dec 2026 (PM: update the requirement canvas ourselves). The canvas’s Content Completion now matches production, with AI Role Plays."
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Production’s Challenge is not a single quiz: each challenge holds several quizzes. What do the Challenge chip and its tree become? Keep “Challenge”, and say “Quiz” only for the quizzes inside a challenge, as production already does"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Do the new names apply to every dashboard and account, or only to Hendrick? Every account, not only Hendrick"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Do files and emails Insights generates use the new names, including schedules set up before the release? Yes, from the release, everywhere; existing schedules keep running"
  }
 ],
 "history": [
  {
   "version": "1797168034-2ef3",
   "date": "2026-12-13",
   "change": "Candidate story from the slice",
   "why": "Slice 2026-12-13, updated with the PM’s calls"
  },
  {
   "version": "spec",
   "date": "2026-12-13",
   "change": "Specified on canvas 1797179761-8a58: 5 steps, 10 scenarios, 9 rules, 7 acceptance criteria, 5 questions (2 blocking) after the review gate.",
   "why": "Step 4, second in build order"
  },
  {
   "version": "answers",
   "date": "2026-12-13",
   "change": "Both blocking questions answered: every account; exports, scheduled reports and emails use the new names. 2 rules and 2 acceptance criteria added.",
   "why": "PM answers to the review gate"
  },
  {
   "version": "ready",
   "date": "2026-12-13",
   "change": "Marked ready for dev by the PM.",
   "why": "No blocking questions left"
  },
  {
   "version": "RE-12845",
   "date": "2026-12-13",
   "change": "Jira ticket RE-12845 created with the walkthrough link in its description and Web links; the panel links back to it.",
   "why": "Handover to engineering"
  },
  {
   "version": "back-to-design",
   "date": "2026-12-13",
   "change": "Back to design. Challenge keeps its name; only AI Exercises is renamed. Quiz step and scenarios removed, Challenge rule added, Latest Activity panel noted. New blocking question: bring the canvas’s Content Completion up to production first.",
   "why": "Production check: the canvas and baseline did not match production, and a Challenge holds several quizzes"
  },
  {
   "version": "canvas",
   "date": "2026-12-13",
   "change": "Requirement canvas’s Content Completion brought up to production (chips with icons, Challenge tree, Latest Activity, Topic of the Month table, segmented Assigned Training), with AI Role Plays. Steps and scenarios repointed; Challenge scenario now designed. No blocking question left.",
   "why": "PM: update the requirement canvas"
  },
  {
   "version": "ready-2",
   "date": "2026-12-13",
   "change": "Marked ready for dev again by the PM; RE-12845 description rewritten from this file.",
   "why": "No blocking questions left"
  },
  {
   "version": "correction",
   "date": "2026-12-13",
   "change": "The 19-column Dealerships table already says AI Role Play Completed in production, so that column is out of scope. One rule, one scenario note and one acceptance criterion corrected. Scope only shrank, so the story stays ready.",
   "why": "Found in production code while specifying OV1"
  },
  {
   "version": "ticket-format",
   "date": "2026-12-14",
   "change": "Description and out-of-scope fields added; Jira description rewritten in the new ticket format.",
   "why": "PM: rewrite all tickets in the new format"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "4 answered questions moved from Questions to Why as decisions; 3 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ]
});
