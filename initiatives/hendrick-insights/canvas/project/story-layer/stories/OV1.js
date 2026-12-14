STORY({
 "id": "OV1",
 "title": "Explain each overview KPI in an info tooltip",
 "status": "ready",
 "jira": "RE-12846",
 "size": "S",
 "covers": [
  "(no request ID: design addition)"
 ],
 "summary": "As a Hendrick VP, I want to see what each headline number on the Usage Dashboard means just by pointing at it, so that I can read the four KPI cards correctly without asking my RockED contact.",
 "depends": [],
 "screens": [
  "Usage Dashboard › Dealer Performance Overview › Dashboard Overview (KPI cards)"
 ],
 "description": [
  "Each of the four KPI cards on Dealer Performance Overview gets an info icon after its label. It replaces production’s check-circle icon and click popover.",
  "Pointing at the icon or focusing it shows the definition in a dark tooltip (about 240 px wide, wrapping). Moving away, blurring or Esc hides it.",
  "Clicking the icon, or pressing Enter or Space, opens RockED CoPilot with the RockED Insights intro video at the top, as the page-title info icon already does.",
  "Definitions, word for word. Onboarded Dealerships: “A dealership is considered onboarded if it has at least one user who created a RockED account.” Active Users: “Active Users represents the number of users who used RockED in the selected period, compared against the total enabled users across all dealerships.” Total Learning Units: “The total number of guides, stories and capstones watched by all users in the selected period.” Total Learning Time: “The total time spent by all users engaging with RockED content during the selected period.”",
  "This fixes production’s bug where the Total Learning Units icon showed the Learning Time definition and Total Learning Time had no icon.",
  "The text is static and the same on every dashboard. Badges, numbers and card order don’t change. The icon’s accessible description is the definition."
 ],
 "outOfScope": [
  "KPI cards on other pages (Content Analytics, item stats, Booster).",
  "Production’s Terminology glossary panel."
 ],
 "changes": [
  "9. Info tooltip on each KPI card with its definition (Onboarded Dealerships, Active Users, Total Learning Units, Total Learning Time). Production already explains three cards in click popovers; OV1 replaces them with hover tooltips, keeps production’s wording, and fixes the two gaps. Clicking an info icon opens RockED CoPilot with the RockED Insights intro video, as production’s page-title icon does (PM, 13 Dec 2026)"
 ],
 "steps": [
  {
   "title": "An info icon on every KPI card",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "body": "Each of the four KPI cards has an info icon after its label. Pointing at it (or focusing it with the keyboard) shows the definition in a dark tooltip. Today production shows a small check-circle icon on three cards that opens a popover with a title and a close button. That popover goes; the health badges stay as they are."
  },
  {
   "title": "Clicking an icon opens the intro video",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "cp": true,
    "cpv": true
   },
   "target": ".cpx",
   "body": "Clicking any KPI info icon opens RockED CoPilot with the RockED Insights intro video (about 20 seconds) at the top, exactly as clicking the info icon next to the page title does in production today. Closing CoPilot closes the video. The walkthroughs and how-to videos below it are unchanged."
  },
  {
   "title": "Onboarded Dealerships",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(1) .tipi",
   "body": "Tooltip: “A dealership is considered onboarded if it has at least one user who created a RockED account.” Production’s wording, with its typos fixed."
  },
  {
   "title": "Active Users",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(2) .tipi",
   "body": "Tooltip: “Active Users represents the number of users who used RockED in the selected period, compared against the total enabled users across all dealerships.” Production’s wording."
  },
  {
   "title": "Total Learning Units gets its own definition",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(3) .tipi",
   "body": "Tooltip: “The total number of guides, stories and capstones watched by all users in the selected period.” In production this card’s icon wrongly opens the Learning Time definition; that bug goes away. The wording follows production’s own Terminology entry for Learning Units."
  },
  {
   "title": "Total Learning Time gets an icon",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(4) .tipi",
   "body": "Tooltip: “The total time spent by all users engaging with RockED content during the selected period.” Production has no icon on this card; the text is the one production shows, by mistake, on Total Learning Units."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Point at a KPI’s info icon",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(2) .tipi",
   "note": "Hovering the Active Users icon shows its definition above the icon; moving away hides it."
  },
  {
   "id": "click-video",
   "kind": "alternative",
   "decision": "designed",
   "name": "Click an info icon",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "cp": true,
    "cpv": true
   },
   "target": ".cpx",
   "note": "Clicking a KPI info icon (or the page title’s) opens CoPilot with the RockED Insights intro video on top."
  },
  {
   "id": "keyboard",
   "kind": "alternative",
   "decision": "rule",
   "name": "Keyboard and screen reader",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(1) .tipi",
   "note": "Rule: the icon can be reached with Tab; focus shows the tooltip, Esc hides it, and Enter or Space opens the intro video like a click. Screen readers read the definition as the icon’s description."
  },
  {
   "id": "filters",
   "kind": "alternative",
   "decision": "rule",
   "name": "With filters or another period applied",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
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
   "note": "Rule: the definitions are fixed text. They say “the selected period” and don’t change with the period, Group or other filters, even though the numbers do."
  },
  {
   "id": "health-badge",
   "kind": "edge",
   "decision": "designed",
   "name": "Cards with a health badge",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(1)",
   "note": "Onboarded Dealerships and Active Users keep their Good / Average / Below Average badge after the label, next to the new icon."
  },
  {
   "id": "long-text",
   "kind": "edge",
   "decision": "rule",
   "name": "Long definitions near the screen edge",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis .kpi:nth-child(4) .tipi",
   "note": "Rule: tooltips wrap at about 240 px and stay inside the window; on the right-most card they open towards the left rather than off screen."
  },
  {
   "id": "zero",
   "kind": "empty",
   "decision": "rule",
   "name": "A dashboard with no activity",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "note": "Rule: with zero active users or learning units, the cards show 0 as today and the tooltips are unchanged."
  },
  {
   "id": "load-fail",
   "kind": "error",
   "decision": "rule",
   "name": "KPI numbers fail to load",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "note": "Rule: the tooltip text is static, so the icons and definitions still work whatever the cards show when their numbers fail to load (production’s current behaviour for that is unchanged)."
  },
  {
   "id": "other-dashboards",
   "kind": "config",
   "decision": "rule",
   "name": "Every dashboard",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "note": "Rule: the KPI cards are the same on every dashboard (RockED Internal, Huffines, Zeigler, Hendrick), so every dashboard gets the four tooltips."
  },
  {
   "id": "roles",
   "kind": "role",
   "decision": "rule",
   "name": "Users who see only some rooftops",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "note": "Rule: everyone sees the same definitions; a restricted user’s numbers cover only their rooftops, as today."
  },
  {
   "id": "other-kpis",
   "kind": "config",
   "decision": "rule",
   "name": "KPI cards on other pages",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".kpis",
   "note": "Rule: OV1 covers only the four cards on Dealer Performance Overview. KPI cards elsewhere (Content Analytics in F1, item stats in F3, Booster) are not part of it."
  }
 ],
 "rules": [
  "Each of the four KPI cards on Dealer Performance Overview (Onboarded Dealerships, Active Users, Total Learning Units, Total Learning Time) has an info icon after its label.",
  "Pointing at the icon or focusing it shows the definition in a dark tooltip (about 240 px wide, wrapping); moving away, blurring or Esc hides it.",
  "Clicking the icon (or Enter / Space when it has focus) opens RockED CoPilot with the RockED Insights intro video at the top, the same video and panel production opens from the info icon next to the page title. The page-title icon keeps doing that. Closing CoPilot closes the video; opening CoPilot from its side tab shows it without the video.",
  "Production’s check-circle icon and its click popover (title plus close button) are replaced by this tooltip on all four cards.",
  "Definitions, word for word: Onboarded Dealerships: “A dealership is considered onboarded if it has at least one user who created a RockED account.” Active Users: “Active Users represents the number of users who used RockED in the selected period, compared against the total enabled users across all dealerships.” Total Learning Units: “The total number of guides, stories and capstones watched by all users in the selected period.” Total Learning Time: “The total time spent by all users engaging with RockED content during the selected period.”",
  "Production’s bug where the Total Learning Units icon shows the Learning Time definition is fixed: each card explains its own number.",
  "The definitions are fixed text: they don’t change with period, filters, dashboard or user.",
  "Health badges, numbers, icons on the right of each card and the card order are unchanged.",
  "Every dashboard gets the tooltips.",
  "The icon has an accessible description equal to the definition."
 ],
 "acceptance": [
  {
   "given": "I am on Dealer Performance Overview",
   "when": "the KPI cards load",
   "then": "each of the four cards shows an info icon after its label"
  },
  {
   "given": "the KPI cards are shown",
   "when": "I point at the Active Users icon",
   "then": "a tooltip shows the Active Users definition above"
  },
  {
   "given": "the KPI cards are shown",
   "when": "I point at the Total Learning Units icon",
   "then": "the tooltip explains learning units (guides, stories and capstones watched), not learning time"
  },
  {
   "given": "the KPI cards are shown",
   "when": "I point at the Total Learning Time icon",
   "then": "the tooltip shows the Learning Time definition"
  },
  {
   "given": "a tooltip is showing",
   "when": "I move the pointer away or press Esc",
   "then": "it disappears"
  },
  {
   "given": "the KPI cards are shown",
   "when": "I click any KPI info icon",
   "then": "RockED CoPilot opens with the RockED Insights intro video, as it does from the page title’s info icon"
  },
  {
   "given": "I use only the keyboard",
   "when": "I tab to a KPI info icon",
   "then": "its tooltip appears, and a screen reader reads the definition"
  },
  {
   "given": "I change the period or apply a filter",
   "when": "I point at an icon",
   "then": "the definition text is the same as before"
  }
 ],
 "questions": [
  {
   "q": "Production’s KPI popover says Active Users are people who “used RockED” in the period, while production’s Terminology list says “completed at least one learning unit”. Which matches the actual calculation?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "PM chose production’s popover wording (13 Dec 2026). Engineering confirms the calculation in refinement; if it is “at least one learning unit”, the tooltip is updated to say so before release."
  },
  {
   "q": "Total Learning Units had no definition in production; the wording is adapted from production’s Terminology entry for Learning Units. Does it match how the total is counted (for example, are quizzes or AI role plays excluded)?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "Engineering confirms in refinement; the wording changes only if the count includes other content."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Added by the designers so VPs know how each headline number is counted."
  },
  {
   "date": "13 Dec 2026",
   "source": "Production check and PM (Vidyadhar)",
   "note": "Production already explains three cards in click popovers, with a bug on Total Learning Units. PM: use the design’s hover tooltip with production’s wording, and fix the gaps."
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Vidyadhar)",
   "note": "Does production’s Terminology panel (glossary of Active Users, % Active, Enabled Users, RockED Score, Learning Units and others) still open anywhere? If not, should it? Out of OV1; listed under Out of scope."
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Click popover (production) or hover tooltip (design)? Hover tooltip, as in the design"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "What does clicking the info icon do? It opens RockED CoPilot with the intro video, as production’s page-title info icon does today"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Whose wording: production’s, the design’s, or engineering to confirm? Production’s wording, with typos fixed"
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Fix production’s bug (Total Learning Units opens the Learning Time definition; Total Learning Time has no icon) in OV1? Yes, in OV1: each card explains its own number"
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
   "change": "Specified: 5 steps, 10 scenarios, 9 rules, 7 acceptance criteria. The canvas tooltips now carry production’s wording.",
   "why": "Step 4, fourth in build order"
  },
  {
   "version": "click",
   "date": "2026-12-13",
   "change": "Clicking a KPI info icon opens CoPilot with the RockED Insights intro video. Added to the canvas (the page-title icon now does the same, as in production), one step, one scenario, one rule and one acceptance criterion.",
   "why": "PM: clicking should still launch the CoPilot video"
  },
  {
   "version": "ready",
   "date": "2026-12-13",
   "change": "Marked ready for dev by the PM.",
   "why": "No blocking questions left"
  },
  {
   "version": "RE-12846",
   "date": "2026-12-13",
   "change": "Jira ticket RE-12846 created with the walkthrough link in its description and Web links; the panel links back to it.",
   "why": "Handover to engineering"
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
   "change": "5 answered questions moved from Questions to Why as decisions; 2 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ]
});
