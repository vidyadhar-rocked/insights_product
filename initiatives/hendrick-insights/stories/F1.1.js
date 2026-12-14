STORY({
 "id": "F1.1",
 "title": "Schedule and export Content Analytics",
 "status": "ready",
 "size": "M",
 "covers": [
  "F1 (content analytics)"
 ],
 "summary": "As a Hendrick leader, I want to export Content Analytics or have it emailed on a schedule, with my filters, so that I can share learning results without opening Insights each time.",
 "depends": [
  "F1"
 ],
 "changes": [
  "41. Schedule and Export buttons on Content Analytics (new Content Analytics Report in Scheduled Reports)",
  "Schedule uses production’s Schedule Report drawer (PM, 14 Dec 2026)",
  "Each run covers the on-screen period as of the run date (PM, 14 Dec 2026)",
  "Excel: summary sheet and every item; PDF: the page (PM, 14 Dec 2026)",
  "Found while specifying: the requirement canvas’s Schedule Report drawer was an old version; brought up to production (weekly days, monthly options, start and end dates, send time, recipients, PDF / Excel, validation)"
 ],
 "steps": [
  {
   "title": "Schedule and Export",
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
   "target": ".cfa",
   "body": "Content Analytics gets Schedule and Export, next to the results."
  },
  {
   "title": "Schedule Content Analytics Report",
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
   "click": [
    ".casch"
   ],
   "target": ".drw",
   "body": "Production’s Schedule Report drawer: frequency and days, start and end date, send time, recipients and PDF or Excel. The filters on screen go with the schedule."
  },
  {
   "title": "In Scheduled Reports",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "sch",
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
   "target": "table",
   "body": "The schedule is listed with the others, with its next run, status, Sent History and Edit."
  },
  {
   "title": "Export now",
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
   "click": [
    ".caexp"
   ],
   "target": ".popx",
   "body": "Excel holds a summary and every item; PDF is the page as you see it. The file appears in One Time Exports."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Weekly to two people",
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
   "click": [
    ".casch"
   ],
   "target": ".drw",
   "note": "Every Monday at 07:00 PM, Excel, two recipients."
  },
  {
   "id": "monthly",
   "kind": "alternative",
   "decision": "designed",
   "name": "Monthly on several dates",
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
   "click": [
    ".casch"
   ],
   "target": ".drw",
   "note": "Any mix of 1st, 15th, last day and 2nd Monday; the schedule text lists them."
  },
  {
   "id": "invalid",
   "kind": "edge",
   "decision": "designed",
   "name": "Missing a day or recipient",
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
   "click": [
    ".casch"
   ],
   "target": ".dfk",
   "note": "Schedule Report stays disabled."
  },
  {
   "id": "export",
   "kind": "alternative",
   "decision": "designed",
   "name": "Export to Excel",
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
   "click": [
    ".caexp"
   ],
   "target": ".popx",
   "note": "Adds a row to One Time Exports."
  },
  {
   "id": "mtd",
   "kind": "edge",
   "decision": "rule",
   "name": "Month-to-date on the 1st",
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
   "target": ".cfa",
   "note": "Rule: a This Month (MTD) run on the 1st covers just that day; the file says which dates it covers."
  },
  {
   "id": "no-activity",
   "kind": "empty",
   "decision": "rule",
   "name": "Nothing happened in the period",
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
   "target": ".cfa",
   "note": "Rule: the file is still sent, with zeros and an empty Content sheet."
  },
  {
   "id": "end-date",
   "kind": "edge",
   "decision": "rule",
   "name": "End date passed",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "sch",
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
   "target": "table",
   "note": "Rule: as production, no further runs; Next Run shows “-”."
  },
  {
   "id": "access",
   "kind": "role",
   "decision": "rule",
   "name": "Recipient with fewer dealerships",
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
   "target": ".cfa",
   "note": "Rule: the file uses the scheduler’s scope as saved, as production’s other scheduled reports do."
  },
  {
   "id": "send-fails",
   "kind": "error",
   "decision": "rule",
   "name": "A run fails",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "sch",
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
   "target": "table",
   "note": "Rule: as production’s scheduled reports (Sent History shows it)."
  }
 ],
 "rules": [
  "Schedule uses production’s Schedule Report drawer, unchanged, titled Schedule Content Analytics Report.",
  "The schedule saves the on-screen filters; each run covers that period as of the run date, with F1’s comparison.",
  "Excel: Summary sheet + Content sheet with every item with activity; PDF: summary line, KPIs, chart and top 10.",
  "Exports go to One Time Exports as “Content Analytics Report”; its Category filter includes Content Analytics.",
  "No learner names in the files."
 ],
 "acceptance": [
  {
   "given": "I am on Content Analytics",
   "when": "I press Schedule",
   "then": "the Schedule Content Analytics Report drawer opens, as production’s for other reports"
  },
  {
   "given": "the drawer is missing a day, recipient or report type",
   "when": "I look at Schedule Report",
   "then": "it is disabled"
  },
  {
   "given": "I schedule with filters set",
   "when": "the report runs",
   "then": "it uses those filters and the saved period as of the run date"
  },
  {
   "given": "I have scheduled it",
   "when": "I open Scheduled Reports",
   "then": "Content Analytics Report is listed with its schedule, recipients, next run, status, Sent History and Edit"
  },
  {
   "given": "I press Export and choose Excel",
   "when": "the file is ready",
   "then": "it has a Summary sheet and a Content sheet with every item with activity"
  },
  {
   "given": "I press Export and choose PDF",
   "when": "the file is ready",
   "then": "it shows the page: summary line, KPIs, chart and top 10"
  },
  {
   "given": "I export",
   "when": "I open One Time Exports",
   "then": "the export is listed as Content Analytics Report with its scope and period"
  }
 ],
 "questions": [
  {
   "q": "Can the file generation reuse the existing report pipeline (Excel and PDF) used by Dealer Engagement and User Activity?",
   "owner": "Engineering",
   "blocks": false,
   "resolved": false,
   "proposal": "Yes, as a new report type."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Split out because it adds a report type to Scheduled Reports. See Needs your call."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar), 13 Dec 2026",
   "note": "Kept separate from F1 (PM, 13 Dec 2026): scheduling and exporting can ship independently of the Content Analytics screen."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: production’s Schedule Report drawer; each run uses the on-screen period as of the run date; Excel has a summary and every item, PDF is the page."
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
   "change": "Specified: 4 steps, 9 scenarios, 5 rules, 7 acceptance criteria. Canvas: Schedule Report drawer brought to production (weekly days, monthly options, dates, send time, recipients, PDF/Excel, validation); Content Analytics’ Schedule opens it with the filters; Export offers Excel or PDF.",
   "why": "PM answers"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM. Jira ticket RE-12915 created in Groomed Items, linked both ways.",
   "why": "No blocking questions left"
  }
 ],
 "jira": "RE-12915",
 "screens": [
  "Reports & Analytics › Content Analytics",
  "Schedule Report drawer",
  "Scheduled Reports",
  "One Time Exports"
 ],
 "description": [
  "Content Analytics (F1) gets Schedule and Export buttons above the KPIs.",
  "Schedule opens production’s Schedule Report drawer, titled “Schedule Content Analytics Report”: Select Frequency (Every Week, choose days Mon–Sun; or Every Month, choose any of 1st of every month, 15th of every month, Last day of the month, 2nd Monday of every month); Select Time Period (Start Date, today by default; End Date, optional); Send at EST (30-minute steps); Recipients (Select Users, with search); Select Report Type (PDF, Excel). Schedule Report is disabled until a frequency, at least one day, a start date, a recipient and a report type are set, and an end date isn’t before the start.",
  "The schedule keeps the filters on screen when it was created: period, content types, department and dealership scope. Each run covers that period as of the run date; for example, “This Month (MTD)” sent on 15 Jan covers 1–15 Jan, compared with 1–15 Dec as in F1.",
  "The schedule appears in Scheduled Reports as “Content Analytics Report”, with production’s columns, its schedule text (e.g. “Every Monday, Thursday at 07:00 PM”, “1st of every month at 08:00 AM”), recipients count, next run, status toggle, Sent History and Edit. Edit opens the same drawer filled in; the filters can’t be edited there (schedule again from Content Analytics to change them).",
  "Export opens a menu: “Excel — summary and every item” or “PDF — this page”. Each adds a “Content Analytics Report” row to One Time Exports with the scope and period, and a toast says it is being prepared, as other exports do. One Time Exports’ Category filter gains Content Analytics.",
  "Excel file: a Summary sheet (the filters, Learning Units and Time Learned with their change) and a Content sheet with every item that had activity in the scope (not only the top 10): Content, Type, Unique Users, Unique Completions, Completion Rate, Time Spent, Rating / Reactions, using F1’s definitions. PDF file: the page as seen — summary line, KPIs, chart and top 10. Scheduled runs attach the chosen types.",
  "Learner names never appear in either file; everything is per content item."
 ],
 "outOfScope": [
  "The Content Analytics page and its definitions (F1).",
  "Changing the other reports’ schedules (production’s drawer is reused as it is)."
 ]
});
