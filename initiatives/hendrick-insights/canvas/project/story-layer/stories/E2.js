/* Candidate story from the 13 Dec 2026 slice: not specified yet. */
STORY({
 "id": "E2",
 "title": "Journeys: explain that partner and category don't apply",
 "status": "design",
 "size": "S",
 "covers": [
  "E2 (Journeys filter bug)"
 ],
 "summary": "",
 "depends": [
  "TR1"
 ],
 "changes": [
  "18. Journeys ignore Partner and Category, with the note \"Journeys aren't grouped by partner or category\""
 ],
 "steps": [],
 "scenarios": [],
 "rules": [
  "Journeys are not grouped by partner or category, so the Partner and Category filters don't apply to them. The list shows every journey with a note saying so."
 ],
 "acceptance": [],
 "questions": [],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Journeys showed up under every partner and category. The design keeps them unfiltered and says why."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar), 13 Dec 2026",
   "note": "Agreed with the Hendrick team: partner and category don't make sense for journeys, so those filters are left out for them."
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
