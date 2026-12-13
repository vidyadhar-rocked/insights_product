/* Candidate story from the 13 Dec 2026 slice: not specified yet. */
STORY({
 "id": "B1",
 "title": "View dealer performance by dealership group",
 "status": "design",
 "size": "M",
 "covers": [
  "B1 (dealership groups)"
 ],
 "summary": "",
 "depends": [],
 "changes": [
  "4. Left panel: third tab Group (ALL Groups, Import, Domestic, Highline, Admin)",
  "5. Group rows show store count and a health badge",
  "6. Picking a group filters the Dealerships table",
  "7. Dealerships table: Group column (Manage Data now 9 columns)",
  "8. Filters flyout: Group submenu",
  "47. Manage Data locks Group along with production's locked columns"
 ],
 "steps": [],
 "scenarios": [],
 "rules": [
  "Manage Data: the Group column can't be hidden. It is greyed and locked like Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units; only Enabled Users and RockED Score can be switched off, and Select All toggles only those."
 ],
 "acceptance": [],
 "questions": [],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Hendrick manages stores as Import, Domestic, Highline and Admin groups. Fully specified in the 13 Dec pilot against the old copy; to be re-checked on this canvas in step 4."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "People can't hide the Group column."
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
