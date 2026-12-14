STORY({
 "id": "AS3.2",
 "title": "Remind learners every day in the last 3 days before the due date",
 "status": "ready",
 "size": "S",
 "covers": [
  "C3 (due date reminder)"
 ],
 "summary": "As a Hendrick manager assigning training, I want learners reminded every day as the due date closes in, so that they finish before it passes.",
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
  "28. Due date reminder: every day from 3 days before the due date until the due date (PM, 14 Dec 2026; not once)"
 ],
 "description": [
  "Step 3, Due Date & Reminders, gets a “Due date reminder” switch under Reminders, off by default. It is available for every due date.",
  "On sends a reminder once a day, starting 3 days before the due date and continuing through the due date itself: up to 4 reminders.",
  "If less than 3 days remain when content is assigned, the daily reminders start the day after assignment.",
  "Each reminder goes to every learner who still holds the assignment, is enabled and hasn’t completed it. Reminders stop when the learner completes the content.",
  "Reminders are push and email, delivered once a day with all other reminders due that day (AS3.3).",
  "Review & Confirm and Assigned Successfully each show Due date reminder as its own item in the summary, “Daily in the last 3 days” or “Off”, next to Scheduled reminder. When both reminders are on, both are shown."
 ],
 "outOfScope": [
  "The scheduled reminder (AS3.1).",
  "How reminders are grouped and sent each day (AS3.3).",
  "Changing or stopping reminders after assigning (a later story).",
  "Assigning from Assign & Track › People or Bookmarks (TR3, G2.3).",
  "Production’s manual Nudge and inactivity nudges: unchanged and separate."
 ],
 "steps": [
  {
   "title": "Due date reminder",
   "route": "content",
   "state": {
    "afPreset": "due-set+soon"
   },
   "target": ".dsc-bot",
   "body": "A switch, off by default: a reminder every day, starting 3 days before the due date, through the due date itself."
  },
  {
   "title": "No due date yet",
   "route": "content",
   "state": {
    "afPreset": "due"
   },
   "target": ".dsc-bot",
   "body": "Without a due date the note says to pick one above. Review stays disabled until a date is picked (AS1)."
  },
  {
   "title": "Review shows the choice",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "body": "Review & Confirm’s summary shows Due date reminder “Daily in the last 3 days”. If a scheduled reminder is on too, it shows both, each in its own place."
  }
 ],
 "scenarios": [
  {
   "id": "off",
   "kind": "happy",
   "decision": "designed",
   "name": "Default: off",
   "route": "content",
   "state": {
    "afPreset": "rev"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Nothing picked: no due date reminders."
  },
  {
   "id": "on",
   "kind": "happy",
   "decision": "designed",
   "name": "On",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Daily from 3 days before the due date through the due date itself."
  },
  {
   "id": "both",
   "kind": "alternative",
   "decision": "designed",
   "name": "With a scheduled reminder",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly+soon"
   },
   "target": [
    ".rv-sch",
    ".rv-due"
   ],
   "note": "Review shows Scheduled reminder “Weekly” and Due date reminder “Daily in the last 3 days”, both."
  },
  {
   "id": "no-date",
   "kind": "edge",
   "decision": "designed",
   "name": "No due date picked yet",
   "route": "content",
   "state": {
    "afPreset": "due"
   },
   "target": ".dsc-bot",
   "note": "The note says “Pick a due date above to use it.”"
  },
  {
   "id": "near",
   "kind": "edge",
   "decision": "rule",
   "name": "Less than 3 days left at assignment",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Rule: the switch stays available. Daily reminders start the day after assignment and run through the due date."
  },
  {
   "id": "same-day",
   "kind": "edge",
   "decision": "rule",
   "name": "Due date is today",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Rule: no reminder on the assignment day, since learners were just notified; nothing after the due date."
  },
  {
   "id": "completed",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner completes",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Rule: after a learner completes the content they get no more reminders."
  },
  {
   "id": "overlap",
   "kind": "edge",
   "decision": "rule",
   "name": "Weekly reminder falls in the same window",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly+soon"
   },
   "target": [
    ".rv-sch",
    ".rv-due"
   ],
   "note": "Rule: the learner gets one reminder for that content that day, not two (AS3.3)."
  },
  {
   "id": "later",
   "kind": "config",
   "decision": "rule",
   "name": "Learner joins later",
   "route": "content",
   "state": {
    "afPreset": "rev+soon"
   },
   "target": [
    ".rv-due"
   ],
   "note": "Rule: someone who joins later gets the same daily reminders for the days that remain."
  }
 ],
 "rules": [
  "Due date reminder: off by default, available for every due date.",
  "Once a day, from 3 days before the due date until the due date (the due date included).",
  "If less than 3 days remain at assignment, reminders start the day after.",
  "Sent only to enabled learners who still hold the assignment and haven’t completed it.",
  "Delivered through the daily reminder message (AS3.3), push and email.",
  "Independent of the notification switch (AS3), manual Nudge and inactivity nudges.",
  "Review & Confirm and Assigned Successfully show the choice."
 ],
 "acceptance": [
  {
   "given": "I am on Due Date & Reminders",
   "when": "I change nothing",
   "then": "the due date reminder is off"
  },
  {
   "given": "I turn it on",
   "when": "3 days before the due date arrives",
   "then": "learners who haven’t completed get a reminder, and again every day through the due date itself"
  },
  {
   "given": "less than 3 days remain when I assign",
   "when": "I turn it on",
   "then": "the switch works and reminders start the day after assignment"
  },
  {
   "given": "a learner completes the content",
   "when": "the next day’s reminders go out",
   "then": "they don’t get one"
  },
  {
   "given": "the due date has passed",
   "when": "the next day comes",
   "then": "no reminder is sent"
  },
  {
   "given": "I reach Review & Confirm",
   "when": "it loads",
   "then": "the summary shows my Due date reminder choice, and my scheduled reminder too if it is on"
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
   "note": "Does the daily reminder include the due date itself? Yes: from 3 days before through the due date, so up to 4 reminders"
  },
  {
   "date": "14 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "The due date reminder repeats daily and is available for every due date. Yes: every day until the due date, and it never disables itself"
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
   "change": "Specified from the split: 3 steps, 9 scenarios, 7 rules, 6 acceptance criteria, 2 questions (1 open, not blocking). Canvas: no longer disabled when the due date is near; copy says daily.",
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
   "change": "Due date itself gets a reminder, up to 4 in all (proposal accepted). Marked ready. Ticket RE-12892 in Groomed Items.",
   "why": "PM accepted the proposal"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "2 answered questions moved from Questions to Why as decisions; 0 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ],
 "jira": "RE-12892"
});
