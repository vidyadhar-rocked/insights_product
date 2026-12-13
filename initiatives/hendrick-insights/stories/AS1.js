/* Candidate story from the 13 Dec 2026 slice: not specified yet. */
STORY({
 "id": "AS1",
 "title": "Assign drawer: four steps with Review & Confirm",
 "status": "design",
 "size": "M",
 "covers": [
  "C1–C6 (assign drawer)"
 ],
 "summary": "",
 "depends": [
  "E1"
 ],
 "changes": [
  "24. Steps go from 3 to 4: Assign To → Select Dept/Role/User → Due Date & Reminders → Review & Confirm",
  "25. Review & Confirm: summary (due date, reminders, notifications, learners), content list, dealerships table with departments, roles, learners and Remove",
  "29. Preview Selection link with a running count at the bottom of every step",
  "46. Due date is required: you can't move past Due Date & Reminders without one (production: optional)"
 ],
 "steps": [],
 "scenarios": [],
 "rules": [
  "Every assignment needs a due date. Production lets you skip it; this changes that."
 ],
 "acceptance": [],
 "questions": [],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Hendrick wants to check who gets an assignment, and how many learners, before it goes out."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "The due date is mandatory for all assignments."
  }
 ],
 "history": [
  {
   "version": "1797168034-2ef3",
   "date": "2026-12-13",
   "change": "Candidate story from the slice",
   "why": "Slice 2026-12-13, updated with the PM's calls"
  }
 ]
});
