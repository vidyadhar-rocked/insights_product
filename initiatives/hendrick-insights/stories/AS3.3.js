STORY({
 "id": "AS3.3",
 "title": "Send all of a learner’s due reminders once a day as one message",
 "status": "design",
 "size": "M",
 "covers": [
  "C3 (reminder delivery)"
 ],
 "summary": "As a learner with training assigned, I want one daily message listing everything due, so that I’m not buzzed by a separate email or push for every item.",
 "depends": [
  "AS3.1",
  "AS3.2",
  "Email and push template design (marketing and design team, arranged by the PM)"
 ],
 "screens": [
  "Backend delivery (no new screen)",
  "Assign & Track › Content › Assign drawer › Due Date & Reminders (explanatory note)"
 ],
 "changes": [
  "New: reminders are not sent one by one. Everything that qualifies for a day waits and is sent once, as one email and one push notification (PM, 14 Dec 2026)"
 ],
 "description": [
  "Scheduled reminders (AS3.1) and due date reminders (AS3.2) don’t send as they come up. Each learner gets at most one reminder email and one reminder push notification per day, at 8:30 am in their dealership’s time zone.",
  "Everything that qualifies for that learner on that day, across all content types and all assignments, goes out together. The email lists every item with its content type and due date, soonest due date first, with no cap. The push states only how many items are due; it doesn’t list them.",
  "An item that qualifies for both a scheduled and a due date reminder appears once.",
  "An item the learner completes before the send time is left out. If nothing is left, nothing is sent.",
  "Not clubbed and unchanged: the push and email when content is assigned (AS3), manual completion Nudge and Nudge All, and inactivity nudges. Each of these stays its own message.",
  "Step 3 of the assign drawer carries one line under Reminders so managers know: “Reminders go out once a day. Everything due that day is combined into one email and one push notification.”"
 ],
 "outOfScope": [
  "The reminder choices on step 3 (AS3.1, AS3.2).",
  "Assignment notifications, manual Nudge and inactivity nudges: unchanged and separate.",
  "Learner-facing settings to change when the daily message arrives.",
  "Final email and push design and copy (PM, with the design and content teams)."
 ],
 "steps": [
  {
   "title": "One message a day",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly+soon"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "body": "Managers see a note under Reminders: reminders go out once a day, combined into one email and one push notification. They are sent at 8:30 am dealership time. The email lists every item due; the push gives only the number. The messages are built by the backend; there is no new screen."
  }
 ],
 "scenarios": [
  {
   "id": "many",
   "kind": "happy",
   "decision": "rule",
   "name": "Several items qualify on one day",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly+soon"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: at 8:30 am dealership time, one email listing every qualifying item and one push giving the number of items."
  },
  {
   "id": "one",
   "kind": "happy",
   "decision": "rule",
   "name": "Only one item qualifies",
   "route": "content",
   "state": {
    "afPreset": "due-set+soon"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: same daily messages; the email lists one item and the push says one is due."
  },
  {
   "id": "both",
   "kind": "edge",
   "decision": "rule",
   "name": "Item qualifies twice",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly+soon"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: an item that is both a weekly or monthly reminder and a due date reminder that day is listed once."
  },
  {
   "id": "none",
   "kind": "empty",
   "decision": "rule",
   "name": "Nothing qualifies",
   "route": "content",
   "state": {
    "afPreset": "due-set"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: no qualifying items, no message."
  },
  {
   "id": "completed",
   "kind": "edge",
   "decision": "rule",
   "name": "Completed before the send time",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: the item is dropped; if it was the only one, nothing is sent."
  },
  {
   "id": "assign",
   "kind": "edge",
   "decision": "rule",
   "name": "Assignment notification",
   "route": "content",
   "state": {
    "afPreset": "due-set"
   },
   "target": [
    ".dsh.anz .dsh-t",
    ".dsr.anz .row2"
   ],
   "note": "Rule: the push and email at assignment (AS3) are sent immediately and are never part of the daily message."
  },
  {
   "id": "nudge",
   "kind": "edge",
   "decision": "rule",
   "name": "Manual nudge and inactivity nudge",
   "route": "content",
   "state": {
    "afPreset": "due-set"
   },
   "target": [
    ".dsh.anz .dsh-t",
    ".dsr.anz .row2"
   ],
   "note": "Rule: completion Nudge, Nudge All and inactivity nudges stay separate messages, sent as they are today. A nudge doesn’t replace or suppress the daily message."
  },
  {
   "id": "push-off",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner has push turned off",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: the email still goes out."
  },
  {
   "id": "inactive",
   "kind": "edge",
   "decision": "rule",
   "name": "Learner disabled or removed",
   "route": "content",
   "state": {
    "afPreset": "due-set+weekly"
   },
   "target": [
    ".dsh.remz .dsh-t",
    ".remz>.note",
    ".dsc-top.remz",
    ".dsc-bot.remz .row2"
   ],
   "note": "Rule: nothing is sent to learners who are disabled or no longer hold the assignment on that day."
  }
 ],
 "rules": [
  "At most one reminder email and one reminder push per learner per day, sent at 8:30 am in the learner’s dealership time zone.",
  "All qualifying items that day, across content types and assignments, are covered by that one email and one push. The email lists all of them, soonest due date first, with no cap. The push states only the number of items.",
  "An item is listed once per day.",
  "Items completed before the send time are dropped; if none remain, nothing is sent.",
  "Assignment notifications, manual Nudge and Nudge All, and inactivity nudges are separate and unchanged.",
  "Email goes out even when the learner has push off.",
  "Disabled learners and learners who no longer hold the assignment get nothing."
 ],
 "acceptance": [
  {
   "given": "a learner has 3 items that qualify today",
   "when": "8:30 am arrives in their dealership’s time zone",
   "then": "they get one email listing all 3 and one push saying 3 items are due, without listing them"
  },
  {
   "given": "an item qualifies as both a scheduled and a due date reminder",
   "when": "the message is built",
   "then": "it is listed once"
  },
  {
   "given": "a learner completes their only qualifying item before the send time",
   "when": "the send time comes",
   "then": "nothing is sent"
  },
  {
   "given": "a manager nudges a learner, or an inactivity nudge goes out",
   "when": "the daily message is due",
   "then": "both are sent as separate messages"
  },
  {
   "given": "content is assigned with notifications on",
   "when": "it is assigned",
   "then": "learners get their assignment push and email at once, not in the daily message"
  },
  {
   "given": "I am on Due Date & Reminders",
   "when": "I read the Reminders section",
   "then": "a note says reminders go out once a day as one email and one push"
  }
 ],
 "questions": [
  {
   "q": "What time of day is the daily message sent, and in whose time zone (the learner’s dealership)?",
   "owner": "Vidyadhar",
   "blocks": true,
   "resolved": true,
   "proposal": "Mid-morning (for example 9:00) in the learner’s dealership time zone.",
   "answer": "8:30 am in the learner’s dealership time zone (PM, 14 Dec 2026)."
  },
  {
   "q": "How many items do the email and push list?",
   "owner": "Vidyadhar",
   "blocks": true,
   "resolved": true,
   "proposal": "List up to 10, then “and N more” linking to the app.",
   "answer": "Push: only the number of items due. Email: every item (PM, 14 Dec 2026)."
  },
  {
   "q": "What do the daily email and push look like and say?",
   "owner": "Vidyadhar",
   "blocks": true,
   "resolved": false,
   "proposal": "PM is working on the design and copy with the team."
  },
  {
   "q": "Is the daily message sent for reminders only, or do manual completion nudges also join it?",
   "owner": "Vidyadhar",
   "blocks": true,
   "resolved": true,
   "answer": "Reminders only. Manual completion nudges, inactivity nudges and assignment notifications stay separate (PM, 14 Dec 2026).",
   "proposal": "Confirm with the PM."
  },
  {
   "q": "The daily reminder email and push need their own template design, made with the marketing and design teams.",
   "owner": "Vidyadhar",
   "blocks": true,
   "resolved": false,
   "proposal": "PM is working on the templates with the team; the ticket links the approved versions before handoff."
  }
 ],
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
   "change": "Specified as the backend story: 1 step, 9 scenarios, 7 rules, 6 acceptance criteria, 4 questions (3 open, none blocking). Canvas: a note under Reminders on step 3.",
   "why": "Step 4: AS3 split into four stories by the PM"
  },
  {
   "version": "targets",
   "date": "2026-12-14",
   "change": "Walkthrough highlights narrowed to the exact item; success summary shows Scheduled reminder and Due date reminder as separate rows (PM).",
   "why": "PM review of the walkthroughs"
  },
  {
   "version": "pm-notes",
   "date": "2026-12-14",
   "change": "Open questions (send time and time zone, item limit, wording) are the PM's to settle and block readiness. Added: email and push template design with marketing and design, a dependency.",
   "why": "PM"
  },
  {
   "version": "pm-answers",
   "date": "2026-12-14",
   "change": "Send time 8:30 am dealership time; push gives only the count; email lists every item. Design and copy still open with the PM.",
   "why": "PM"
  }
 ]
});
