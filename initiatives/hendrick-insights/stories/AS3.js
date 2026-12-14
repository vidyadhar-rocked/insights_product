STORY({
 "id": "AS3",
 "title": "Choose whether learners get an assignment notification",
 "status": "ready",
 "size": "S",
 "covers": [
  "C3 (notify)"
 ],
 "summary": "As a Hendrick manager assigning training, I want to choose whether learners get a push and an email when I assign, so that I can assign quietly when a message would be noise.",
 "depends": [
  "AS1"
 ],
 "screens": [
  "Assign & Track › Content › Assign drawer › Due Date & Reminders",
  "Review & Confirm",
  "Assigned Successfully"
 ],
 "changes": [
  "27. Notify learners when assigned (push and email), on by default; off assigns quietly",
  "Split from the original AS3 into AS3, AS3.1, AS3.2 and AS3.3 (PM, 14 Dec 2026)",
  "Found while specifying: production already sends a push and an email on assignment and has no way to turn it off"
 ],
 "description": [
  "Step 3, Due Date & Reminders, gets an Assignment notification section under the due date (from AS1) with one switch: “Notify learners when assigned”.",
  "On (the default) keeps production’s behaviour: each learner gets a push notification and an email when content is assigned. Off assigns quietly: no push and no email.",
  "The switch only controls the message at assignment. It doesn’t affect reminders (AS3.1, AS3.2), manual Nudge or inactivity nudges.",
  "Review & Confirm adds Assignment notification (On or Off) to its summary. Assigned Successfully adds an Assignment notification line: “Learners were notified” or “Assigned quietly (no notification)”."
 ],
 "outOfScope": [
  "Scheduled reminders (AS3.1), the due date reminder (AS3.2) and how reminders are sent (AS3.3).",
  "Assigning from Assign & Track › People or Bookmarks (TR3, G2.3).",
  "Upload Excel to Assign: unchanged from production.",
  "Changing the notification after assigning."
 ],
 "steps": [
  {
   "title": "Notify learners when assigned",
   "route": "content",
   "state": {
    "afPreset": "due-set"
   },
   "target": [
    ".dsh.anz .dsh-t",
    ".dsr.anz .row2"
   ],
   "body": "Step 3 has an Assignment notification section. “Notify learners when assigned” is on by default, which is what production does today: a push and an email."
  },
  {
   "title": "Review shows the choice",
   "route": "content",
   "state": {
    "afPreset": "rev+quiet"
   },
   "target": [
    ".rv-an"
   ],
   "body": "Review & Confirm’s summary shows Assignment notification On or Off, between Due date and Learners."
  },
  {
   "title": "Assigned quietly",
   "route": "content",
   "state": {
    "afPreset": "done+quiet"
   },
   "target": [
    ".ok-an"
   ],
   "body": "Assigned Successfully says the content was assigned quietly. With the switch on it says learners were notified."
  }
 ],
 "scenarios": [
  {
   "id": "default",
   "kind": "happy",
   "decision": "designed",
   "name": "Default: learners are notified",
   "route": "content",
   "state": {
    "afPreset": "rev"
   },
   "target": [
    ".rv-an"
   ],
   "note": "Nothing changed on step 3: learners get production’s push and email. Review shows Assignment notification “On”."
  },
  {
   "id": "quiet",
   "kind": "alternative",
   "decision": "designed",
   "name": "Assign quietly",
   "route": "content",
   "state": {
    "afPreset": "rev+quiet"
   },
   "target": [
    ".rv-an"
   ],
   "note": "Assignment notification “Off”: no push or email at assignment."
  },
  {
   "id": "quiet-done",
   "kind": "alternative",
   "decision": "designed",
   "name": "Quiet assignment confirmed",
   "route": "content",
   "state": {
    "afPreset": "done+quiet"
   },
   "target": [
    ".ok-an"
   ],
   "note": "Assigned Successfully says “Assigned quietly (no notification)”."
  },
  {
   "id": "notified-done",
   "kind": "happy",
   "decision": "designed",
   "name": "Notified assignment confirmed",
   "route": "content",
   "state": {
    "afPreset": "done"
   },
   "target": [
    ".ok-an"
   ],
   "note": "Assigned Successfully says “Learners were notified”."
  },
  {
   "id": "quiet-remind",
   "kind": "edge",
   "decision": "rule",
   "name": "Quiet but with reminders",
   "route": "content",
   "state": {
    "afPreset": "rev+weekly+quiet"
   },
   "target": [
    ".rv-an",
    ".rv-sch"
   ],
   "note": "Rule: the switch doesn’t stop reminders. A quiet assignment can still send reminders when they are turned on (AS3.1, AS3.2)."
  },
  {
   "id": "later",
   "kind": "config",
   "decision": "rule",
   "name": "Learner joins later",
   "route": "content",
   "state": {
    "afPreset": "rev"
   },
   "target": [
    ".rv-an"
   ],
   "note": "Rule: someone who joins later and matches the selection is notified or not, following the choice made at assignment."
  },
  {
   "id": "push-off",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner has push turned off",
   "route": "content",
   "state": {
    "afPreset": "rev"
   },
   "target": [
    ".rv-an"
   ],
   "note": "Rule: as today, the email still goes out when the learner has push off."
  }
 ],
 "rules": [
  "Notify learners when assigned: on by default (production’s push and email); off sends nothing at assignment.",
  "The switch doesn’t affect reminders, manual Nudge or inactivity nudges.",
  "Review & Confirm and Assigned Successfully show the choice.",
  "People who join later and match the selection follow the choice made at assignment.",
  "The choice is set at assignment and can’t be changed afterwards in this story."
 ],
 "acceptance": [
  {
   "given": "I am on Due Date & Reminders",
   "when": "I change nothing",
   "then": "Notify learners when assigned is on"
  },
  {
   "given": "it is on",
   "when": "I assign",
   "then": "learners get a push and an email, as production does today"
  },
  {
   "given": "I turn it off",
   "when": "I assign",
   "then": "learners get no push or email, and Assigned Successfully says it was assigned quietly"
  },
  {
   "given": "I reach Review & Confirm",
   "when": "it loads",
   "then": "the summary shows Assignment notification On or Off"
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
   "note": "What do learners get today when content is assigned? Production’s assign request has no notify flag. A push and an email. AS3 keeps that as the default and adds the switch to turn it off"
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
   "change": "Rewritten as the notifications story only: 3 steps, 7 scenarios, 5 rules, 4 acceptance criteria. Reminder parts moved to AS3.1, AS3.2 and AS3.3.",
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
   "change": "Marked ready by the PM. Ticket RE-12890 in Groomed Items.",
   "why": "PM: good to go"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "1 answered question moved from Questions to Why as decisions; 0 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ],
 "jira": "RE-12890"
});
