STORY({
 "id": "G2.3",
 "title": "Assign from Bookmarks",
 "status": "ready",
 "size": "S",
 "covers": [
  "G2 (bookmarks)"
 ],
 "summary": "As a Hendrick manager, I want to assign straight from my team’s bookmarks, so that the go-to training we have collected reaches people without searching for it again.",
 "depends": [
  "G2.2",
  "AS1"
 ],
 "changes": [
  "35. Select bookmarks → Continue to Assign",
  "Items that can’t be assigned (Learning Paths until LP1; stories and guides bookmarked from F1 or F3) are left out with a note (PM, 14 Dec 2026)",
  "The selection is kept after assigning (PM, 14 Dec 2026)"
 ],
 "steps": [
  {
   "title": "Select bookmarks",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(1) input[type=checkbox]",
    ".lib tbody tr:nth-child(4) input[type=checkbox]"
   ],
   "target": ".abar",
   "body": "Tick bookmarks; Continue to Assign sits next to Add Tags."
  },
  {
   "title": "Assign them",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(1) input[type=checkbox]",
    ".lib tbody tr:nth-child(4) input[type=checkbox]",
    ".abar .btn.pri"
   ],
   "target": ".drw",
   "body": "Continue to Assign opens the usual Assign drawer with the selected bookmarks as the content."
  },
  {
   "title": "Items that can’t be assigned",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(1) input[type=checkbox]",
    ".lib tbody tr:nth-child(2) input[type=checkbox]",
    ".lib tbody tr:nth-child(4) input[type=checkbox]",
    ".abar .btn.pri"
   ],
   "target": ".drw .warn",
   "body": "A Learning Path (until LP1) or a story or guide is left out, and the drawer says which."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Assign two bookmarks",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(1) input[type=checkbox]",
    ".lib tbody tr:nth-child(4) input[type=checkbox]",
    ".abar .btn.pri"
   ],
   "target": ".drw",
   "note": "Both items arrive in the drawer."
  },
  {
   "id": "left-out",
   "kind": "edge",
   "decision": "designed",
   "name": "A Learning Path in the selection",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(1) input[type=checkbox]",
    ".lib tbody tr:nth-child(2) input[type=checkbox]",
    ".lib tbody tr:nth-child(4) input[type=checkbox]",
    ".abar .btn.pri"
   ],
   "target": ".drw .warn",
   "note": "The Learning Path is left out with a warning on step 1 and Review."
  },
  {
   "id": "none-assignable",
   "kind": "edge",
   "decision": "designed",
   "name": "Only Learning Paths selected",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "click": [
    ".lib tbody tr:nth-child(2) input[type=checkbox]",
    ".abar .btn.pri"
   ],
   "target": ".toastx",
   "note": "The drawer doesn’t open; a toast explains."
  },
  {
   "id": "nothing-selected",
   "kind": "empty",
   "decision": "designed",
   "name": "Nothing selected",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".abar",
   "note": "Continue to Assign is disabled."
  },
  {
   "id": "keep",
   "kind": "alternative",
   "decision": "rule",
   "name": "Assign the same set again",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".abar",
   "note": "Rule: after Assign, the selection stays so it can go to another group."
  },
  {
   "id": "assign-fails",
   "kind": "error",
   "decision": "rule",
   "name": "Assign fails",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".abar",
   "note": "Rule: as AS1; the selection is untouched."
  }
 ],
 "rules": [
  "Continue to Assign needs at least one selected bookmark.",
  "Assignable types: Certifications, Collections, Journeys, AI Role Plays. Others are left out with a warning naming them, on step 1 and Review & Confirm.",
  "With nothing assignable selected, the drawer doesn’t open; toast “None of the selected items can be assigned yet”.",
  "The drawer is AS1’s; after Assign the Bookmarks selection is kept."
 ],
 "acceptance": [
  {
   "given": "I select bookmarks",
   "when": "I press Continue to Assign",
   "then": "the Assign drawer opens with those items as the content"
  },
  {
   "given": "my selection includes an item that can’t be assigned",
   "when": "the drawer opens",
   "then": "that item is left out and step 1 and Review name it in a warning"
  },
  {
   "given": "none of my selected items can be assigned",
   "when": "I press Continue to Assign",
   "then": "the drawer doesn’t open and a toast explains why"
  },
  {
   "given": "I have assigned from Bookmarks",
   "when": "the drawer closes",
   "then": "my selection is still there"
  },
  {
   "given": "nothing is selected",
   "when": "I look at Continue to Assign",
   "then": "it is disabled"
  }
 ],
 "questions": [],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "The point of bookmarking is assigning later."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: items that can’t be assigned are left out with a note; the selection is kept after assigning."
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
   "version": "spec",
   "date": "2026-12-14",
   "change": "Specified: 3 steps, 6 scenarios, 4 rules, 5 acceptance criteria. Canvas: Continue to Assign on Bookmarks leaves out items that can’t be assigned, with a warning in the drawer, or shows a toast when none can.",
   "why": "PM answers"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM. Jira ticket RE-12913 created in Groomed Items, linked both ways.",
   "why": "No blocking questions left"
  }
 ],
 "jira": "RE-12913",
 "screens": [
  "Assign & Track › Bookmarks",
  "Assign drawer"
 ],
 "description": [
  "On Assign & Track › Bookmarks (G2.2), the bar at the bottom adds Continue to Assign next to Add Tags, disabled until a bookmark is selected.",
  "Continue to Assign opens the Assign drawer (AS1’s four steps) with the selected bookmarks as the content, in the order they are listed.",
  "Only Certifications, Collections, Journeys and AI Role Plays can be assigned. Other selected items (Learning Paths until LP1 ships; stories and guides bookmarked from F1 or F3) are left out. Step 1 and Review & Confirm then show a warning: “n selected items can’t be assigned and were left out: <names>.”",
  "If nothing selected can be assigned, the drawer doesn’t open and a toast says “None of the selected items can be assigned yet”.",
  "After Assign, the drawer confirms as in AS1 and the Bookmarks list keeps the selection, so the same set can be assigned again to another group. Bookmarks themselves don’t change.",
  "The prototype’s sample bookmarks include Learning Paths to show the warning."
 ],
 "outOfScope": [
  "The Assign drawer’s steps (AS1, AS3 to AS3.3).",
  "Bookmarking, the Bookmarks list and tags (G2.2).",
  "Assigning Learning Paths (LP1)."
 ]
});
