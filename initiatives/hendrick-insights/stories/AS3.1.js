STORY({
 "id": "AS3.1",
 "title": "Send scheduled reminders every Monday or on the 1st of every month",
 "status": "ready",
 "size": "S",
 "covers": [
  "C3 (scheduled reminders)"
 ],
 "summary": "As a Hendrick manager assigning training, I want learners reminded on a regular schedule until they finish, so that I don’t have to nudge people one by one.",
 "depends": [
  "AS1",
  "AS3.3"
 ],
 "screens": [
  "Assign & Track › Content › Assign drawer › Due Date & Reminders",
  "Review & Confirm",
  "Assigned Successfully"
 ],
 "changes": [
  "28. Reminders: scheduled (None, Weekly, Monthly) until complete or the due date passes",
  "Cadence is the first day of every week or month, not counted from the assignment date (PM, 14 Dec 2026)"
 ],
 "description": [
  "Step 3, Due Date & Reminders, gets a Reminders section with a “Scheduled reminder” choice: None (the default), Weekly or Monthly.",
  "Weekly sends a reminder every Monday (the week starts on Monday). Monthly sends one on the first day of every month. The first reminder is the first such day after the assignment date.",
  "Each reminder goes to every learner who still holds the assignment, is enabled and hasn’t completed it. Reminders stop when the learner completes the content or the due date passes.",
  "Reminders are push and email, delivered once a day with all other reminders due that day (AS3.3).",
  "Review & Confirm and Assigned Successfully each show Scheduled reminder as its own item in the summary: Weekly, Monthly or None."
 ],
 "outOfScope": [
  "The due date reminder (AS3.2).",
  "How reminders are grouped and sent each day (AS3.3).",
  "Changing or stopping reminders after assigning (a later story).",
  "Assigning from Assign & Track › People or Bookmarks (TR3, G2.3).",
  "Production’s manual Nudge and inactivity nudges: unchanged and separate."
 ],
 "steps": [
  {
   "title": "Scheduled reminder",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly"
   },
   "target": [
    ".dsc-top"
   ],
   "body": "Pick None (default), Weekly or Monthly. The note under it says when reminders go out: the first day of every week or month, until the learner completes or the due date passes."
  },
  {
   "title": "Review shows the choice",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "body": "Review & Confirm’s summary adds Scheduled reminder, for example “Weekly”."
  },
  {
   "title": "Assigned",
   "route": "content",
   "state": {
    "afPreset": "done+weekly"
   },
   "target": [
    ".ok-sch"
   ],
   "body": "Assigned Successfully lists the reminder choice."
  }
 ],
 "scenarios": [
  {
   "id": "default",
   "kind": "happy",
   "decision": "designed",
   "name": "Default: no scheduled reminder",
   "route": "content",
   "state": {
    "afPreset": "rev"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Nothing picked: Scheduled reminder “None”."
  },
  {
   "id": "weekly",
   "kind": "happy",
   "decision": "designed",
   "name": "Weekly",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Reminders every Monday, until complete or the due date passes."
  },
  {
   "id": "monthly",
   "kind": "alternative",
   "decision": "designed",
   "name": "Monthly",
   "route": "content",
   "state": {
    "afPreset": "rev+monthly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Reminders on the first day of every month."
  },
  {
   "id": "first-day",
   "kind": "edge",
   "decision": "rule",
   "name": "Assigned on the first day of the week or month",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: assigning on the first day sends no reminder that day; the first reminder is the next first day."
  },
  {
   "id": "short",
   "kind": "edge",
   "decision": "rule",
   "name": "Due date before the next first day",
   "route": "content",
   "state": {
    "afPreset": "rev+monthly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: if the due date comes before the next first day of the week or month, no scheduled reminder is sent."
  },
  {
   "id": "completed",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner completes",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: once a learner completes the content they get no more reminders."
  },
  {
   "id": "past-due",
   "kind": "edge",
   "decision": "rule",
   "name": "Due date passes",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: no scheduled reminders after the due date, completed or not."
  },
  {
   "id": "removed",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner leaves or is disabled",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: reminders go only to learners who still hold the assignment and are enabled on the day."
  },
  {
   "id": "later",
   "kind": "config",
   "decision": "rule",
   "name": "Learner joins later",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly"
   },
   "target": [
    ".rv-sch"
   ],
   "note": "Rule: someone who joins later gets the same schedule, from the next first day after they’re added."
  }
 ],
 "rules": [
  "Scheduled reminder: None (default), Weekly or Monthly.",
  "Weekly = every Monday (the week starts on Monday); Monthly = first day of every month; first reminder is the first such day after assignment.",
  "Sent only to enabled learners who still hold the assignment and haven’t completed it; never after the due date.",
  "Delivered through the daily reminder message (AS3.3), push and email.",
  "Independent of the notification switch (AS3), manual Nudge and inactivity nudges.",
  "Review & Confirm and Assigned Successfully show the choice.",
  "Set at assignment; no editing afterwards in this story."
 ],
 "acceptance": [
  {
   "given": "I am on Due Date & Reminders",
   "when": "I change nothing",
   "then": "Scheduled reminder is None"
  },
  {
   "given": "I pick Weekly",
   "when": "the content is assigned",
   "then": "learners who haven’t completed get a reminder every Monday until they complete or the due date passes"
  },
  {
   "given": "I pick Monthly",
   "when": "the content is assigned",
   "then": "learners who haven’t completed get a reminder on the first day of every month until they complete or the due date passes"
  },
  {
   "given": "a learner completes the content",
   "when": "the next reminder day comes",
   "then": "they don’t get it"
  },
  {
   "given": "the due date has passed",
   "when": "the next Monday or 1st of the month comes",
   "then": "no reminder is sent"
  },
  {
   "given": "I reach Review & Confirm",
   "when": "it loads",
   "then": "the summary shows my Scheduled reminder choice"
  }
 ],
 "questions": [],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Hendrick asked for nudges that keep going until the training is done, and a way to assign quietly."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Assignment notification, scheduled reminders and due date reminders are separate stories; reminders are sent once a day, clubbed together (AS3.3)."
  },
  {
   "date": "14 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Which day does the week start on: Monday or Sunday? Monday, as proposed"
  },
  {
   "date": "14 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Reminders are not counted from the assignment date but sent on the first day of each week or month. Yes: first day of every week and every month"
  }
 ],
 "history": [
  {
   "version": "1797168034-2ef3",
   "date": "2026-12-13",
   "change": "Candidate story from the slice",
   "why": "Slice 2026-12-13"
  },
  {
   "version": "spec",
   "date": "2026-12-14",
   "change": "Specified from the split: 3 steps, 9 scenarios, 7 rules, 6 acceptance criteria, 2 questions (1 open, not blocking).",
   "why": "Step 4: AS3 split into four stories by the PM"
  },
  {
   "version": "targets",
   "date": "2026-12-14",
   "change": "Walkthrough highlights narrowed to the exact item; success summary shows Scheduled reminder and Due date reminder as separate rows (PM).",
   "why": "PM review of the walkthroughs"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Week starts on Monday (proposal accepted). Marked ready. Ticket RE-12891 in Groomed Items.",
   "why": "PM accepted the proposal"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "2 answered questions moved from Questions to Why as decisions; 0 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ],
 "jira": "RE-12891"
});
