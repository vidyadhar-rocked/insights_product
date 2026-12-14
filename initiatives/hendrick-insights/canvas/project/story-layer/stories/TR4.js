STORY({
 "id": "TR4",
 "title": "Learner's training: All Training and Assigned Training, opened from People",
 "status": "design",
 "size": "M",
 "covers": [
  "Training (assign + track)"
 ],
 "summary": "",
 "depends": [
  "AS1",
  "TR2",
  "TX1"
 ],
 "changes": [
  "12. Content Completion splits into All Training and Assigned Training; chips gain Learning Paths and Quizzes; failed exam scores marked Failed; Assigned Training shows Assigned By, Assigned On, Due Date (Overdue) and Progress, with an empty state",
  "Merged from TR2.1 (PM, 14 Dec 2026): clicking a name on Assign & Track › People (TR2) opens this panel on Assigned Training, Certification first; nothing from People's filters carries over",
  "Learning Paths shows as coming soon in the panel until LP1 ships, so TR4 doesn't wait for it (PM, 14 Dec 2026)"
 ],
 "steps": [],
 "scenarios": [],
 "rules": [],
 "acceptance": [],
 "questions": [],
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
  }
 ]
});
