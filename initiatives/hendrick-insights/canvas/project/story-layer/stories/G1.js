STORY({
 "id": "G1",
 "title": "Last Activity column on a dealership’s All Users",
 "status": "ready",
 "jira": "RE-12847",
 "size": "S",
 "covers": [
  "G1 (Last Active column)"
 ],
 "summary": "As a Hendrick manager, I want to see when each person at a store was last active, on the All Users tab, so that I can spot who has gone quiet without exporting a report.",
 "depends": [],
 "screens": [
  "Dealership Insights › All Users"
 ],
 "changes": [
  "11. All Users: a sortable column for when each person was last active. It follows production’s Last Activity convention, YYYY-MM-DD and “--” when there is none (PM, 13 Dec 2026; the design had “Last Active” with Today / Yesterday / n days ago / Never)"
 ],
 "description": [
  "Dealership Insights › All Users gets a Last Activity column between Role and Push Notifications.",
  "Each cell shows the same value as “Last Activity” in that person’s User Completion Stats (View More), formatted YYYY-MM-DD as production does there. A person with no activity shows “--”.",
  "The column header sorts like production’s other sortable headers: the first click shows the most recent first, the next click the oldest first. People with “--” stay at the bottom in both directions; ties sort by name. The tab still opens sorted by Employee Name.",
  "The existing Departments & Roles filter applies to the column as it does to the rest of the table.",
  "Every dashboard gets the column. Nothing else on All Users changes."
 ],
 "outOfScope": [
  "A Last Activity column on Assign & Track › People (parked in the slice).",
  "Relative wording such as “3 days ago” or a Never label: production’s convention is a date or “--”.",
  "Zero Activity’s Inactivity column and its “Last Seen” date, which stay as they are."
 ],
 "steps": [
  {
   "title": "Last Activity on All Users",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": 0
   },
   "target": "table thead th:nth-child(3)",
   "body": "All Users gets a Last Activity column after Role. It shows the date of each person’s last activity as YYYY-MM-DD, the same value and format as “Last Activity” in their completion stats."
  },
  {
   "title": "Sort by last activity",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": 1
   },
   "target": "table",
   "body": "Clicking the header puts the most recently active people first; clicking again puts the longest-quiet first. People with no activity stay at the bottom either way."
  },
  {
   "title": "No activity yet",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": -1
   },
   "target": "table tbody tr:last-child",
   "body": "Someone who has never been active shows “--”, as production does for empty dates."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Read last activity",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": 0
   },
   "target": "table",
   "note": "Each row shows a date like 2026-12-07."
  },
  {
   "id": "sort-recent",
   "kind": "alternative",
   "decision": "designed",
   "name": "Most recent first",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": 1
   },
   "target": "table",
   "note": "First click on the header."
  },
  {
   "id": "sort-oldest",
   "kind": "alternative",
   "decision": "designed",
   "name": "Longest quiet first",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": -1
   },
   "target": "table",
   "note": "Second click; people with “--” still at the bottom."
  },
  {
   "id": "never",
   "kind": "edge",
   "decision": "rule",
   "name": "Never active",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users",
    "auSort": 1
   },
   "target": "table tbody tr:last-child",
   "note": "Rule: “--”, sorted last in both directions."
  },
  {
   "id": "filter",
   "kind": "alternative",
   "decision": "rule",
   "name": "With a department or role filter",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users"
   },
   "target": "table",
   "note": "Rule: the filter narrows the rows; the column and its sort work on what is left."
  },
  {
   "id": "empty",
   "kind": "empty",
   "decision": "rule",
   "name": "Store with no users",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users"
   },
   "target": "table",
   "note": "Rule: production’s empty table as today; the header still shows Last Activity."
  },
  {
   "id": "load-fail",
   "kind": "error",
   "decision": "rule",
   "name": "Last activity unavailable",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users"
   },
   "target": "table",
   "note": "Rule: if a person’s value can’t be loaded, the cell shows “--”; the rest of the row is unaffected."
  },
  {
   "id": "other-dashboards",
   "kind": "config",
   "decision": "rule",
   "name": "Every dashboard",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users"
   },
   "target": "table",
   "note": "Rule: All Users is the same on every dashboard, so every dashboard gets the column."
  },
  {
   "id": "roles",
   "kind": "role",
   "decision": "rule",
   "name": "Users who see only some rooftops",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "All Users"
   },
   "target": "table",
   "note": "Rule: who can open a store’s All Users doesn’t change."
  }
 ],
 "rules": [
  "Column: Last Activity, between Role and Push Notifications on Dealership Insights › All Users.",
  "Value: the same as “Last Activity” in the person’s User Completion Stats; format YYYY-MM-DD; “--” when there is none or it can’t be loaded.",
  "Sort: first click most recent first, second click oldest first; “--” always last; ties by name. Default order stays Employee Name.",
  "Filters on the tab apply as they do today.",
  "Every dashboard; permissions unchanged."
 ],
 "acceptance": [
  {
   "given": "I open a dealership’s All Users tab",
   "when": "it loads",
   "then": "a Last Activity column appears between Role and Push Notifications"
  },
  {
   "given": "a person has learning activity",
   "when": "I read their Last Activity cell",
   "then": "it shows the same date as Last Activity in their completion stats, as YYYY-MM-DD"
  },
  {
   "given": "a person has never been active",
   "when": "I read their Last Activity cell",
   "then": "it shows “--”"
  },
  {
   "given": "All Users is shown",
   "when": "I click the Last Activity header once, then again",
   "then": "the most recently active come first, then the longest quiet; people with “--” stay at the bottom both times"
  },
  {
   "given": "a department or role filter is applied",
   "when": "I sort by Last Activity",
   "then": "only the filtered people are sorted"
  }
 ],
 "questions": [
  {
   "q": "Does Email Report on All Users include the new Last Activity column?",
   "owner": "Vidyadhar",
   "blocks": false,
   "proposal": "Yes, after Role, in the same format."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests, item G1",
   "note": "Managers want to see who has gone quiet without exporting."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Follow the convention production already uses for last activity."
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Which date convention does the column follow? Production’s: “Last Activity” as YYYY-MM-DD and “--” when there is none, as in a learner’s completion stats"
  }
 ],
 "history": [
  {
   "version": "1797168034-2ef3",
   "date": "2026-12-13",
   "change": "Candidate story from the slice",
   "why": "Slice 2026-12-13, updated with the PM’s calls"
  },
  {
   "version": "spec",
   "date": "2026-12-13",
   "change": "Specified in the new ticket format: 3 steps, 9 scenarios, 5 rules, 5 acceptance criteria. Canvas column renamed Last Activity and switched to YYYY-MM-DD and “--”, with “--” sorted last.",
   "why": "Step 4, fifth in build order; PM: follow production’s convention"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM.",
   "why": "No blocking questions left"
  },
  {
   "version": "RE-12847",
   "date": "2026-12-14",
   "change": "Jira ticket RE-12847 created in the new format, in Groomed Items, with the walkthrough under Reference link and Web links; the panel links back to it.",
   "why": "Handover to engineering"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "1 answered question moved from Questions to Why as decisions; 1 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ]
});
