STORY({
 "id": "B1",
 "title": "View dealer performance by dealership group",
 "status": "ready",
 "jira": "RE-12843",
 "size": "M",
 "covers": [
  "B1 (dealership groups)"
 ],
 "summary": "As a Hendrick VP, I want to see dealer performance by group (Import, Domestic, Highline, Admin) so that I can compare and act on a whole brand group instead of one store or one MAVP at a time.",
 "depends": [],
 "screens": [
  "Usage Dashboard › Dealer Performance Overview"
 ],
 "description": [
  "Dealer Performance Overview › Dealerships table: add a Group column after Field Rep. It sorts A–Z by group name, with Unmapped last in both directions. It can’t be hidden: Manage Data shows it greyed and locked and now lists 9 columns, and production’s other locks stay as they are.",
  "Filters: add a Group submenu between Field Representatives and Period. It is multi-select (OR within the filter), combines with every other filter and with the left-panel selection (AND), counts toward the Filters badge and is cleared by Reset. Otherwise it behaves exactly like the MAVP filter, including the KPI cards, the left-panel lists, persistence across pages and scheduled reports.",
  "Groups come from each client’s store → group mapping, with one group per store; Hendrick’s are Import, Domestic, Highline and Admin. A store missing from the mapping shows Unmapped, and the filter offers Unmapped while any store is unmapped. If the mapping can’t be loaded, every store shows Unmapped.",
  "Filters › Group lists only groups with at least one store on the dashboard. A restricted user sees only groups that contain at least one of their stores.",
  "Only dashboards whose account has a group mapping get the Group column, filter and Manage Data entry. Everywhere else, and in the left panel (MAVP and Field Representatives), nothing changes."
 ],
 "outOfScope": [
  "A Group tab in the left panel (dropped from the 8 Dec design).",
  "Changes to Export Data › Dealer Engagement Report (open question)."
 ],
 "changes": [
  "7. Dealerships table: Group column (Manage Data now 9 columns)",
  "8. Filters flyout: Group submenu",
  "47. Manage Data: Group can't be hidden; production's locked columns stay locked"
 ],
 "steps": [
  {
   "title": "Group column in the table",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    },
    "sort": {
     "k": null,
     "d": -1
    },
    "hide": []
   },
   "target": "th:nth-child(4)",
   "body": "A Group column (Import, Domestic, Highline or Admin) sits after Field Rep and sorts like any other column. Manage Data now counts 9 columns. The left panel keeps its two tabs, MAVP and Field Representatives."
  },
  {
   "title": "Group is locked in Manage Data",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    },
    "hide": []
   },
   "click": [
    ".k-r.rbar button"
   ],
   "target": ".popx",
   "body": "Group cannot be hidden: it is greyed out like Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units. Only Enabled Users and RockED Score can be switched off, as in production today."
  },
  {
   "title": "Group in Filters",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    }
   },
   "click": [
    ".fbtn",
    ".fmenu .mi:nth-child(4)"
   ],
   "target": ".popx",
   "body": "Filters gets a Group submenu between Field Representatives and Period. It lists Import, Domestic, Highline and Admin with Select All, and works like the other filters: pick, then Apply; Reset clears it."
  },
  {
   "title": "Filter the table to a group",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Highline"
     ],
     "health": []
    }
   },
   "target": "table",
   "body": "With Group = Highline applied, the Dealerships table lists only Highline stores, and the Filters badge counts one more filter."
  },
  {
   "title": "KPI cards follow the filter",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Highline"
     ],
     "health": []
    }
   },
   "target": ".kpis",
   "body": "Filters are dashboard-level, so with Group = Highline the four KPI cards recalculate for Highline stores only, as they already do for the other filters. (The prototype’s KPI numbers are fixed and don’t recalculate.)"
  }
 ],
 "scenarios": [
  {
   "id": "browse",
   "kind": "happy",
   "decision": "designed",
   "name": "Filter to one group",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Import"
     ],
     "health": []
    }
   },
   "target": "table",
   "note": "Filters › Group = Import: only Import stores are listed."
  },
  {
   "id": "with-filters",
   "kind": "alternative",
   "decision": "designed",
   "name": "Group combined with Health",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Domestic"
     ],
     "health": [
      "Below Average"
     ]
    }
   },
   "target": "table",
   "note": "Group = Domestic plus Health = Below Average. Filters combine with AND, so only Domestic stores that are below average remain."
  },
  {
   "id": "with-mavp",
   "kind": "alternative",
   "decision": "designed",
   "name": "Group combined with a MAVP from the left panel",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "Wes Watkins",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Highline"
     ],
     "health": []
    }
   },
   "target": "table",
   "note": "A MAVP picked in the left panel plus Group = Highline in Filters: the table shows that MAVP’s Highline stores only (AND)."
  },
  {
   "id": "sort",
   "kind": "alternative",
   "decision": "designed",
   "name": "Sort by Group",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    },
    "sort": {
     "k": "grp",
     "d": 1
    }
   },
   "target": "th:nth-child(4)",
   "note": "Sorting by Group orders stores A–Z by group name; clicking again reverses it."
  },
  {
   "id": "several-groups",
   "kind": "alternative",
   "decision": "designed",
   "name": "Several groups at once",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Import",
      "Domestic"
     ],
     "health": []
    }
   },
   "target": "table",
   "note": "Group is multi-select: Import and Domestic together show both groups’ stores (OR within the filter)."
  },
  {
   "id": "unmapped",
   "kind": "edge",
   "decision": "designed",
   "name": "Store not mapped to a group",
   "setup": "unmapped-stores",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Unmapped"
     ],
     "health": []
    }
   },
   "target": "table",
   "note": "Two newly onboarded rooftops are not in Hendrick’s mapping yet. Their Group cell says Unmapped, and Filters › Group offers Unmapped (shown here) so they can be found."
  },
  {
   "id": "empty-group",
   "kind": "empty",
   "decision": "rule",
   "name": "A group with no stores",
   "setup": "empty-group",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [
      "Admin"
     ],
     "health": []
    }
   },
   "target": "table",
   "note": "No Admin stores on this dashboard. Rule: Filters › Group lists only groups with at least one store, so Admin is not offered. (The prototype still lists it; picking it gives “No dealerships match”.)"
  },
  {
   "id": "no-groups-dashboard",
   "kind": "config",
   "decision": "rule",
   "name": "Dashboard with no group mapping",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    }
   },
   "target": ".k-l1 .tabs",
   "note": "Groups only apply where an account has a group mapping (Hendrick today). On other dashboards (Huffines, Zeigler, RockED Internal) the Group column, filter and Manage Data entry do not appear: the page looks as it does in production."
  },
  {
   "id": "restricted-user",
   "kind": "role",
   "decision": "rule",
   "name": "User who can see only some stores",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    }
   },
   "target": "table",
   "note": "A user with access to a subset of rooftops sees only the groups that contain at least one of their stores in Filters › Group."
  },
  {
   "id": "load-fail",
   "kind": "error",
   "decision": "rule",
   "name": "Group mapping fails to load",
   "route": "overview",
   "state": {
    "left": "MAVP",
    "lsel": "ALL",
    "f": {
     "mavp": [],
     "rep": [],
     "grp": [],
     "health": []
    }
   },
   "target": "table",
   "note": "Rule: if the mapping cannot be loaded, every store shows Unmapped and the filter stays available."
  }
 ],
 "rules": [
  "Group names come from each client’s own mapping for its dashboard; nothing is hard-coded. Hendrick’s are Import, Domestic, Highline and Admin (Admin holds collision centers, BDC, HIC, accounting and corporate rooftops).",
  "The Group filter behaves exactly like the existing MAVP filter: same scope across pages, same recalculation of KPI cards and left-panel lists, same persistence.",
  "Sorting by Group puts Unmapped stores last in both directions.",
  "Filters › Group lists only groups with at least one store on the dashboard (for a restricted user, at least one of their stores).",
  "If the mapping fails to load, every store shows Unmapped and the filter stays available.",
  "A scheduled report keeps the Group filter the same way it keeps the other filters today.",
  "Each store belongs to exactly one group.",
  "The Group column sits after Field Rep, sorts A–Z by group name, and cannot be hidden: Manage Data shows it greyed and locked.",
  "Manage Data keeps production’s locks: Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units are locked; only Enabled Users and RockED Score can be hidden, and Select All toggles only those.",
  "Filters › Group sits between Field Representatives and Period. It is multi-select (OR within the filter), combines with every other filter and with the left-panel selection (AND), counts toward the Filters badge, and is cleared by Reset.",
  "Filters are dashboard-level: Group, like the other filters, applies to the KPI cards and to the Dealerships table.",
  "Hendrick provides the store → group mapping. A store that isn’t in it shows Unmapped in the Group column, and Filters › Group offers Unmapped while any store is unmapped.",
  "A user who can see only some rooftops sees only the groups that contain at least one of their stores in Filters › Group.",
  "The left panel keeps its two tabs, MAVP and Field Representatives.",
  "The Group column, filter and Manage Data entry appear only on dashboards whose account has a group mapping. Elsewhere nothing changes from production."
 ],
 "acceptance": [
  {
   "given": "I am on Dealer Performance Overview of a dashboard with a group mapping",
   "when": "the Dealerships table loads",
   "then": "a Group column appears after Field Rep and Manage Data shows 9 columns"
  },
  {
   "given": "the Dealerships table is shown",
   "when": "I click the Group column header",
   "then": "stores sort by group name, and clicking again reverses the order"
  },
  {
   "given": "I open Manage Data",
   "when": "I look at Group",
   "then": "it is greyed out and cannot be unticked"
  },
  {
   "given": "I open Filters",
   "when": "I pick Group › Highline and Apply",
   "then": "only Highline stores are listed, the KPI cards recalculate for Highline stores and the Filters badge goes up by one"
  },
  {
   "given": "Group = Domestic and Health = Below Average are applied",
   "when": "the table loads",
   "then": "it lists only Domestic stores that are Below Average"
  },
  {
   "given": "I can see only some rooftops",
   "when": "I open Filters › Group",
   "then": "I see only groups that contain at least one of my stores"
  },
  {
   "given": "a store is not in Hendrick’s group mapping",
   "when": "the table loads",
   "then": "its Group cell says Unmapped, and Filters › Group offers Unmapped"
  },
  {
   "given": "Group filters are applied",
   "when": "I press Reset in Filters and Apply",
   "then": "the Group filter is cleared and every store is listed again"
  },
  {
   "given": "I am on a dashboard without a group mapping",
   "when": "I open Dealer Performance Overview",
   "then": "there is no Group column, filter or Manage Data entry"
  }
 ],
 "questions": [
  {
   "q": "How does Hendrick’s mapping reach Insights and stay current: file format, the key that matches a store (dealership ID, not name), who loads it, and how often?",
   "owner": "Engineering (EM)",
   "blocks": false,
   "proposal": "For the EM and engineers to decide in refinement (PM, 13 Dec 2026). Suggestion: Hendrick sends a CSV of dealership ID → group; RockED CS loads it through Config (or engineering seeds it at first); Hendrick sends changes when rooftops open or move. Stores not in the file show Unmapped."
  },
  {
   "q": "When a store moves to another group, which group do past periods use (e.g. Last Quarter)?",
   "owner": "Engineering (EM)",
   "blocks": false,
   "proposal": "For the EM to decide, following how the existing filters handle a store that changes MAVP or Field Rep (PM, 13 Dec 2026)."
  },
  {
   "q": "Does Export Data › Dealer Engagement Report include the Group column?",
   "owner": "Vidyadhar",
   "blocks": false
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests, item B1",
   "note": "Hendrick asked to see dealer performance by dealership group, alongside the existing MAVP and Field Representative views."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Group filter applies only where a client has groups. People can’t hide the Group column. Group tab dropped; Hendrick provides the mapping; unmapped stores show as Unmapped; restricted users see only their groups; filters are dashboard-level, so KPI cards follow them."
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "The 8 Dec design had a third left-panel tab, Group. This canvas has only the column and the filter. Is the Group tab dropped? Yes, dropped. The column and the filter cover the request"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Hendrick / PX)",
   "note": "Who owns the store → group mapping, and how does it reach Insights? The Hendrick team provides the mapping"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Where do unmapped stores appear? As Unmapped, both in the Group column and as a value in Filters › Group"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Engineering)",
   "note": "For users limited to some rooftops, does Filters › Group list only groups containing stores they can see? Yes"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Do dashboards without a group mapping show the Group column and filter? No. The Group additions apply only where an account has a group mapping, not for all clients"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Are the group names fixed (Import, Domestic, Highline, Admin) or do they come from each account’s mapping? They come from each client, for its own dashboard configuration"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "“Dashboard-level” filters: with Group applied, do the left-panel lists (MAVP, Field Representatives) and their health badges recalculate, and does the Group filter carry to other pages (Dealership Insights, Reports, Booster) as the other filters do? It behaves exactly like the existing MAVP filter: same scope, same recalculation, same persistence"
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Pen on Paper)",
   "note": "Where do Unmapped stores sort when sorting by Group? Last, in both directions (proposal accepted by the PM)."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Vidyadhar)",
   "note": "Does a scheduled Dealer Engagement Report keep the Group filter that was applied when it was scheduled? Same as the other filters today (proposal accepted by the PM)."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Vidyadhar / Pen on Paper)",
   "note": "Should Filters › Group list a group with no stores on this dashboard? No: only groups with at least one store (proposal accepted by the PM)."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Engineering (EM))",
   "note": "How often does Hendrick send an updated mapping, and who loads it? Covered by the question on how the mapping reaches Insights."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Pen on Paper)",
   "note": "What do the Group column and filter show if the mapping fails to load? Unmapped for every store; the filter stays available (proposal accepted by the PM)."
  }
 ],
 "history": [
  {
   "version": "v1",
   "date": "by 8 Dec 2026",
   "change": "Group added as a third left-panel tab, a filter and a table column.",
   "why": "First design of B1 from the Hendrick request."
  },
  {
   "version": "pilot",
   "date": "13 Dec 2026",
   "change": "Specified in the HTML pilot against the old prototype copy.",
   "why": "Pilot of the prototype-as-spec process."
  },
  {
   "version": "1797174002-49b1",
   "date": "13 Dec 2026",
   "change": "Re-specified on the RockED-owned canvas: 5 steps, 10 scenarios, rules, 7 acceptance criteria. This canvas has no left-panel Group tab, so the story is the column, the filter and the Manage Data lock; the tab is an open question."
  },
  {
   "version": "1797176345-2a6b",
   "date": "13 Dec 2026",
   "change": "Blocking questions answered; KPI cards follow filters (the earlier step said they did not); Unmapped added to the Group column and filter in the prototype.",
   "why": "PM review of the walkthrough."
  },
  {
   "version": "review-gate",
   "date": "13 Dec 2026",
   "change": "rocked-prd-review: Needs revision. 1 blocker (how the mapping is loaded) and 3 majors (group names per account, past periods, scope of dashboard-level filters) added as blocking questions; 2 minor questions and 1 acceptance criterion added.",
   "why": "Review gate before ready."
  },
  {
   "version": "answers",
   "date": "13 Dec 2026",
   "change": "Group names per client; filter behaves like MAVP; mapping ingestion and past-period membership handed to the EM as non-blocking; remaining proposals accepted.",
   "why": "PM answers to the review gate."
  },
  {
   "version": "ready",
   "date": "13 Dec 2026",
   "change": "Marked ready for dev by the PM; empty-group and load-fail scenarios recorded as rules.",
   "why": "No blocking questions left."
  },
  {
   "version": "RE-12843",
   "date": "13 Dec 2026",
   "change": "Jira ticket RE-12843 created with the walkthrough link in its description and Web links; the panel links back to it.",
   "why": "Step 4 on the real requirement canvas."
  },
  {
   "version": "ticket-format",
   "date": "2026-12-14",
   "change": "Description and out-of-scope fields added; Jira description rewritten in the new ticket format.",
   "why": "PM: rewrite all tickets in the new format"
  },
  {
   "version": "questions-cleanup",
   "date": "2026-12-14",
   "change": "12 answered questions moved from Questions to Why as decisions; 3 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ]
});
