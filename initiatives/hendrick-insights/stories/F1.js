STORY({
 "id": "F1",
 "title": "Reports & Analytics › Content Analytics",
 "status": "ready",
 "size": "L",
 "covers": [
  "F1 (content analytics)",
  "E1 (rename Content Library)"
 ],
 "summary": "As a Hendrick leader, I want to see how much learning is happening and which content people use and finish, filtered by period, content type, department and dealership, so that I can tell what training works and where engagement is low.",
 "depends": [
  "B1",
  "TX1",
  "E1"
 ],
 "changes": [
  "36. New default tab Content Analytics, before One Time Exports and Scheduled Reports",
  "37. Left filter panel: Period, Content Type, Department, Dealership Scope (MAVP, Group, Dealership)",
  "38. KPIs Learning Units and Time Learned with change vs previous period",
  "39. Learning over time: dual-axis chart",
  "40. Top content: Unique Users, Unique Completions, Completion Rate, Time Spent, Rating; click a row for its stats",
  "Adds the bookmark icon to Top Content rows, with G2.2’s behaviour (PM, 14 Dec 2026)",
  "Found while specifying: Period options brought to production’s list (This Week first, + Custom Date); “Quizzes” shown as Challenge (TX1); Learning Paths shown as coming soon (14 Dec 2026)",
  "KPIs use the dashboard’s Total Learning Units and Total Learning Time definitions; completion rate never exceeds 100%; comparisons use the same days of the previous period; Top Content shows the top 10 (PM, 14 Dec 2026)"
 ],
 "steps": [
  {
   "title": "Content Analytics tab",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".trt",
   "body": "Reports & Analytics opens on a new first tab, Content Analytics."
  },
  {
   "title": "Filters",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "body": "Period, Content Type, Department and Dealership Scope sit in a panel on the left. Challenge keeps its name and Learning Paths shows as coming soon."
  },
  {
   "title": "Learning Units and Time Learned",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".kpis",
   "body": "Same definitions as the dashboard’s totals, narrowed by the filters, with the change against the same days of the previous period."
  },
  {
   "title": "Learning over time",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".lotc",
   "body": "Both measures over the period on two axes."
  },
  {
   "title": "Top content",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".tcard",
   "body": "The top 10 items, sortable, with unique users, completions, completion rate, time spent and ratings. The bookmark icon works as on Assign & Track."
  },
  {
   "title": "Narrow it down",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [
      "Certifications"
     ],
     "dept": "Sales",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "body": "Filters combine: here Sales certifications across all dealerships."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "This month, all content",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".kpis",
   "note": "Default view."
  },
  {
   "id": "one-store",
   "kind": "alternative",
   "decision": "designed",
   "name": "One dealership",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "Hendrick Toyota Concord",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "note": "Dealership set; MAVP and Group cleared."
  },
  {
   "id": "group",
   "kind": "alternative",
   "decision": "designed",
   "name": "By group",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "Highline",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "note": "Group from B1."
  },
  {
   "id": "ytd",
   "kind": "alternative",
   "decision": "designed",
   "name": "Year to date",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "YTD",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".lotc",
   "note": "Monthly points; December marked so far."
  },
  {
   "id": "sort-rate",
   "kind": "alternative",
   "decision": "designed",
   "name": "Sort by completion rate",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "rate",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".tcard",
   "note": "Highest rate first."
  },
  {
   "id": "no-match",
   "kind": "empty",
   "decision": "designed",
   "name": "Search finds nothing",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": "zzzz"
    }
   },
   "target": ".tcard",
   "note": "The table says nothing matches."
  },
  {
   "id": "lp-soon",
   "kind": "config",
   "decision": "designed",
   "name": "Learning Paths not released",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl .cfi.soon",
   "note": "Greyed out with Coming soon; no Learning Paths in Top content."
  },
  {
   "id": "no-activity",
   "kind": "empty",
   "decision": "rule",
   "name": "No activity in scope",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".kpis",
   "note": "Rule: KPIs show 0 and the change shows “—” when the comparison period is also 0."
  },
  {
   "id": "reconcile",
   "kind": "edge",
   "decision": "rule",
   "name": "Matches the dashboard",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".kpis",
   "note": "Rule: with no type or department filter, the KPIs equal the dashboard’s Total Learning Units and Total Learning Time for the same period and dealerships."
  },
  {
   "id": "unmapped",
   "kind": "edge",
   "decision": "rule",
   "name": "Dealerships without a group",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "note": "Rule: as B1 — unmapped dealerships are counted under All and appear under “Unmapped” in the Group list."
  },
  {
   "id": "access",
   "kind": "role",
   "decision": "rule",
   "name": "Manager with fewer dealerships",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".cfl",
   "note": "Rule: only the dealerships the manager can access are counted and offered in the scope dropdowns."
  },
  {
   "id": "load-fails",
   "kind": "error",
   "decision": "rule",
   "name": "Data fails to load",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "ca",
    "ca": {
     "period": "This Month (MTD)",
     "types": [],
     "dept": "",
     "mavp": "",
     "grp": "",
     "store": "",
     "sort": {
      "k": "uniq",
      "d": -1
     },
     "q": ""
    }
   },
   "target": ".kpis",
   "note": "Rule: the page’s existing error handling; filters stay as set."
  }
 ],
 "rules": [
  "Content Analytics is Reports & Analytics’ first and default tab.",
  "Period options and default as production; + Custom Date opens production’s Select Date Range.",
  "Content Type: multi-select; Challenge keeps its name; Learning Paths coming soon until LP1.",
  "Dealership Scope: a dealership clears MAVP and Group, and MAVP or Group clears the dealership.",
  "KPIs use the dashboard’s Total Learning Units / Total Learning Time definitions; change vs the same days of the previous period.",
  "Unique Users = opened in the period; Unique Completions = of them, completed by period end; Completion Rate = completions ÷ users (≤ 100%).",
  "Top content: top 10 by Unique Users by default; sortable; search; full list via Export (F1.1).",
  "Top content rows don’t open anything until F3 ships (Q2)."
 ],
 "acceptance": [
  {
   "given": "I open Reports & Analytics",
   "when": "it loads",
   "then": "Content Analytics is the first tab and is shown, for This Month (MTD) and all content"
  },
  {
   "given": "no type or department filter is set",
   "when": "I compare the KPIs with the dashboard for the same period and dealerships",
   "then": "Learning Units and Time Learned match"
  },
  {
   "given": "it is 14 Dec and the period is This Month (MTD)",
   "when": "I read the change on a KPI",
   "then": "it compares 1–14 Dec with 1–14 Nov"
  },
  {
   "given": "I pick content types, a department or a scope",
   "when": "the page refreshes",
   "then": "KPIs, chart and Top content reflect all the filters, and the summary line says so"
  },
  {
   "given": "I pick a dealership",
   "when": "MAVP or Group was set",
   "then": "they are cleared, and the other way round"
  },
  {
   "given": "I look at Top content",
   "when": "it loads",
   "then": "it shows the top 10 by Unique Users, with completion rates never above 100%"
  },
  {
   "given": "I click a column header",
   "when": "the table re-sorts",
   "then": "it sorts by that column, and again reverses"
  },
  {
   "given": "I look at the Content Type filter",
   "when": "Learning Paths hasn’t shipped",
   "then": "it is greyed out with “Coming soon”, and Challenge keeps its name"
  },
  {
   "given": "I click a Top content row’s bookmark icon",
   "when": "the item isn’t bookmarked",
   "then": "it is bookmarked as in G2.2, without opening the row"
  }
 ],
 "questions": [
  {
   "q": "Is per-item activity (opened, completed, time spent) available by day, per learner, for all content types?",
   "owner": "Engineering",
   "blocks": false,
   "resolved": false,
   "proposal": "Use the same event data as the dashboard’s learning units and time."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Hendrick wants to see which content is used and by whom, without exporting."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: dashboard definitions for the KPIs; completion rate of those who opened it, never above 100%; comparison with the same days of the previous period; top 10 with Export for the rest."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: F3 moves to Q2, so Top content rows aren’t clickable in F1."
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
   "change": "Specified: 6 steps, 12 scenarios, 7 rules, 9 acceptance criteria, 2 non-blocking questions. Canvas: production’s Period list (This Week, + Custom Date), Challenge label, Learning Paths coming soon and left out of Top content, bookmark icon on Top content rows, “Top 10 of n” footer.",
   "why": "PM answers on KPIs, completion rate, comparison and top content"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM. Jira ticket RE-12914 created in Groomed Items, linked both ways.",
   "why": "No blocking questions left"
  },
  {
   "version": "f3-q2",
   "date": "2026-12-14",
   "change": "Open question on clickable rows settled: not clickable until F3 (Q2). Description and rule added; RE-12914 updated. Scope otherwise unchanged, so still ready.",
   "why": "PM: F3 is for Q2"
  }
 ],
 "jira": "RE-12914",
 "screens": [
  "Reports & Analytics › Content Analytics"
 ],
 "description": [
  "Reports & Analytics gets a new first tab, Content Analytics, before One Time Exports and Scheduled Reports, and opens on it.",
  "A left panel holds the filters: Period (production’s options: This Week, Last Week, This Month (MTD, default), Last Month, This Quarter, Last Quarter, YTD, Last 30 days, + Custom Date); Content Type (All types, or any mix of Stories, Guides, Journeys, Collections, Certifications, AI Role Plays and Challenge; Learning Paths greyed out with “Coming soon” until LP1); Department (All or one); and Dealership Scope: MAVP, Group (B1) and Dealership dropdowns. Picking a dealership clears MAVP and Group; picking MAVP or Group clears the dealership. Clear all filters appears when anything is set.",
  "A line above the results says what is shown, e.g. “Showing All 119 dealerships · All departments · all content types · This Month (MTD) · compared with the previous period of the same length”.",
  "Two KPI cards: Learning Units and Time Learned (hours). They use the same definitions as the dashboard’s Total Learning Units and Total Learning Time, narrowed by the filters, so with no type or department filter they match the dashboard for the same period and dealerships. Each shows its change against the comparison period as a percentage.",
  "Comparison period: the same days of the previous period of the same kind. This Month (MTD) on 14 Dec compares 1–14 Dec with 1–14 Nov; Last Month with the month before; This Quarter and YTD with the same days of the previous quarter and year; This Week and Last Week with the week before; Last 30 days with the 30 days before; a custom range with the same number of days just before it.",
  "Learning over time: a chart with Learning Units (left axis, solid) and Time Learned in hours (right axis, dashed), by day for periods up to a month, by week for quarters and by month for YTD. A period still running is marked “(so far)”.",
  "Top content: the top 10 items for the filters, with #, Content (thumbnail, name, type and duration), Unique Users, Unique Completions, Completion Rate, Time Spent, Rating / Reactions, and the bookmark icon (G2.2’s behaviour). Sorted by Unique Users by default; every numeric column and Content sort by clicking the header. A search box narrows it. The footer says “Top 10 of n · use Export for the full list”.",
  "Definitions: Unique Users are the people in scope who opened the item in the period. Unique Completions are those of them who have completed it by the end of the period. Completion Rate = Unique Completions ÷ Unique Users, so it never exceeds 100%. Time Spent is the hours they spent in it in the period. Ratings are learners’ average; stories show reaction counts instead; journeys, AI role plays and challenges show “—”.",
  "A note under the table states these definitions in one line.",
  "Empty states: with no activity for the filters, the KPIs show 0 and the table says nothing matches; search with no match says so.",
  "Top content rows are not clickable while F3 (the item stats page) is on hold for Q2; F3 makes them open the item’s stats."
 ],
 "outOfScope": [
  "Schedule and Export (F1.1).",
  "The item stats page a row opens (F3).",
  "Content Consumption on a dealership (F2).",
  "Learning Paths data (LP1)."
 ]
});
