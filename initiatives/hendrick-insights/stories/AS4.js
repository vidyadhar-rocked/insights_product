/* Candidate story from the 13 Dec 2026 slice: not specified yet. */
STORY({
 "id": "AS4",
 "title": "Auto-assign to learners who join later",
 "status": "design",
 "size": "M",
 "covers": [
  "C5 (auto-assign new learners)"
 ],
 "summary": "",
 "depends": [
  "AS1"
 ],
 "changes": [
  "45. Review & Confirm says auto-assign is on: people who join later and match the selection get the assignment automatically (until the due date, when there is one). For specific users it says people who join later are not added."
 ],
 "steps": [],
 "scenarios": [],
 "rules": [
  "Auto-assign is always on. There is no toggle.",
  "It applies when the assignment targets dealerships, departments, roles or partner job roles. A person who joins later and matches the selection gets the assignment.",
  "It does not apply when the assignment targets specific users: that is a hand-picked list with nothing for a newcomer to match.",
  "With a due date, auto-assign stops when the due date passes. Someone who joins after the due date is not assigned.",
  "Assign from People is always specific people, so it never auto-assigns."
 ],
 "acceptance": [],
 "questions": [
  {
   "q": "With no due date (it's optional), does auto-assign carry on indefinitely?",
   "owner": "Vidyadhar",
   "blocks": true,
   "proposal": "Yes, for as long as the assignment is active. Unassigning it (C8, later) would stop it."
  },
  {
   "q": "Does 'joins later' include someone already enabled who moves into the selection (changes dealership, department or role), or only newly enabled learners?",
   "owner": "Vidyadhar",
   "blocks": true,
   "proposal": "Both: anyone who newly matches the selection."
  },
  {
   "q": "Is the newcomer notified and reminded like everyone else, following the assignment's Notify and Reminders settings?",
   "owner": "Vidyadhar",
   "blocks": false,
   "proposal": "Yes, the same settings apply from the day they are added."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "In scope per PM, 13 Dec 2026: people who join a selected dealership, department or role after the assignment get it too. Not yet in the canvas, whose Review & Confirm says the opposite."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Always on; matches the selection; not for specific users; no auto-assign after the due date. The prototype only needs to say so on Review & Confirm."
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
   "version": "1797173419-aa08",
   "date": "2026-12-13",
   "change": "Review & Confirm states the auto-assign rule (added to the canvas by Claude at the PM's request)",
   "why": "AS4 was in scope but missing from the canvas, which said the opposite"
  }
 ]
});
