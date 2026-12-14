STORY({
 "id": "E1",
 "title": "Rename the main navigation",
 "status": "ready",
 "jira": "RE-12844",
 "size": "S",
 "covers": [
  "E1 (rename Content Library)"
 ],
 "summary": "As a Hendrick VP or manager, I want the main sections named for the job they do (Usage Dashboard, Assign & Track, Reports & Analytics, alongside Booster Dashboard), with the name visible under each icon, so that I can find where to assign training or pull a report without guessing what an icon means.",
 "depends": [],
 "screens": [
  "Sidebar (every page)",
  "Assign & Track page header",
  "Reports & Analytics page header"
 ],
 "description": [
  "Rename three sidebar items: Dashboard → Usage Dashboard, Content Library → Assign & Track, Reports → Reports & Analytics. Booster Dashboard keeps its name. Icons and order don’t change.",
  "Show each item’s name under its icon, centred, in at most two lines. The sidebar keeps its width, and the name is the item’s accessible label.",
  "Page titles: the Content Library page becomes Assign & Track, and Reports becomes Reports & Analytics. Dealer Performance Overview and Booster Dashboard keep their titles.",
  "The Dealership Insights breadcrumb reads Usage Dashboard › Dealership Insights.",
  "Sub-pages keep their section highlighted, as they do today.",
  "This applies to every dashboard and account. Permissions don’t change, and the Rocket app isn’t affected."
 ],
 "outOfScope": [
  "Tabs, filters and content inside these pages (TR1, TR2, G2.2, F1). Until those ship, each page shows what production shows today under its new title.",
  "The items below the sidebar divider (Settings or Config, Help, Support, Logout)."
 ],
 "changes": [
  "1. Sidebar labels: Dashboard → Usage Dashboard, Content Library → Assign & Track, Reports → Reports & Analytics. Booster Dashboard keeps its name (PM, 13 Dec 2026; the design had Booster Training)",
  "1a. Each sidebar icon shows its name under it (production shows icons only). Found while specifying; the slice listed only the new names.",
  "2. Page titles follow the new names (Assign & Track, Reports & Analytics)",
  "2a. Dealership Insights breadcrumb: Dashboard → Usage Dashboard (PM, 13 Dec 2026)"
 ],
 "steps": [
  {
   "title": "Four sections, named under their icons",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "body": "The sidebar keeps its four icons and their order, and now shows each section’s name under its icon: Usage Dashboard, Booster Dashboard, Assign & Track, Reports & Analytics. Three are renamed; Booster Dashboard keeps production’s name. Today production shows icons only."
  },
  {
   "title": "Content Library is now Assign & Track",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".top h1",
   "body": "The page production calls Content Library is titled Assign & Track, and its sidebar item is highlighted. Only the name changes in this story. The Content, People and Bookmarks tabs and the filter panel below come with TR1, TR2 and G2.2; until those ship, the page shows production’s Content Library content under the new title."
  },
  {
   "title": "Reports is now Reports & Analytics",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "one"
   },
   "target": ".top h1",
   "body": "The Reports page is titled Reports & Analytics. One Time Exports and Scheduled Reports work as they do today. The Content Analytics tab comes with F1."
  },
  {
   "title": "Booster Dashboard keeps its name",
   "route": "booster",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".side .nv.on",
   "body": "The Booster item is labelled Booster Dashboard, the name production uses. Its page title, its breadcrumbs and every Booster detail page are unchanged."
  },
  {
   "title": "Sub-pages keep their section highlighted",
   "route": "dealership",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "dTab": "Learning Activity"
   },
   "target": ".side .nv.on",
   "body": "Pages inside a section highlight that section, as production does today: Dealership Insights highlights Usage Dashboard. Its breadcrumb now reads Usage Dashboard › Dealership Insights, to match."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Sidebar on Usage Dashboard",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "note": "All four names show under their icons; Usage Dashboard is highlighted."
  },
  {
   "id": "people-tab",
   "kind": "alternative",
   "decision": "designed",
   "name": "Another tab inside Assign & Track",
   "route": "people",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".side .nv.on",
   "note": "On Assign & Track › People (TR2) the Assign & Track item stays highlighted. Bookmarks (G2.2) works the same way."
  },
  {
   "id": "booster-detail",
   "kind": "alternative",
   "decision": "designed",
   "name": "Booster detail page",
   "route": "booster-rocked",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".side .nv.on",
   "note": "RockED Booster’s detail page keeps Booster Dashboard highlighted, and its breadcrumb starts with Booster Dashboard, as in production."
  },
  {
   "id": "before-tr1-f1",
   "kind": "config",
   "decision": "rule",
   "name": "E1 ships before TR1 and F1",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "one"
   },
   "target": ".top h1",
   "note": "Rule: E1 changes names only. Until TR1 ships, Assign & Track shows production’s Content Library page under the new title; until F1 ships, Reports & Analytics has only One Time Exports and Scheduled Reports. (The canvas shows the later state.)"
  },
  {
   "id": "other-accounts",
   "kind": "config",
   "decision": "rule",
   "name": "Dashboards other than Hendrick",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "note": "Rule: every dashboard and account gets the new names: RockED Internal, Huffines, Zeigler and the rest, as well as Hendrick. The navigation is the same for everyone."
  },
  {
   "id": "old-links",
   "kind": "edge",
   "decision": "open",
   "name": "Saved bookmarks and links in emails",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": ".top h1",
   "note": "Browser bookmarks and links in sent emails point at /content and /reports. Proposal: keep every URL as it is, so nothing breaks (open question 3)."
  },
  {
   "id": "long-labels",
   "kind": "edge",
   "decision": "rule",
   "name": "Two-line labels in the narrow sidebar",
   "route": "reports",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "rTab": "one"
   },
   "target": "nav.side",
   "note": "Rule: labels are centred under the icon and wrap to at most two lines (Usage Dashboard, Booster Dashboard, Assign & Track and Reports & Analytics each take two). The sidebar keeps its width."
  },
  {
   "id": "restricted-user",
   "kind": "role",
   "decision": "rule",
   "name": "User who sees fewer sections",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "note": "Rule: who sees which sidebar item does not change. Where production hides or disables an item for a user or an account (for example Booster for an account without Booster), it does so under the new name."
  },
  {
   "id": "bottom-icons",
   "kind": "edge",
   "decision": "rule",
   "name": "Items below the four sections",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "note": "Rule: E1 does not touch the items below the divider. They stay as production has them. The canvas shows Settings, Help, Support and Logout there; Settings is the parked A2 placeholder and is not part of this story."
  },
  {
   "id": "no-error-path",
   "kind": "error",
   "decision": "rule",
   "name": "Nothing new can fail",
   "route": "overview",
   "state": {
    "dr": null,
    "pop": null,
    "md": null
   },
   "target": "nav.side",
   "note": "Rule: the names are static text in the web app. No new data is loaded, so there is no new error state."
  }
 ],
 "rules": [
  "Three sidebar items are renamed: Dashboard → Usage Dashboard, Content Library → Assign & Track, Reports → Reports & Analytics. Booster Dashboard keeps its name. Icons and order do not change.",
  "Each of the four items shows its name under its icon, centred, in at most two lines. The sidebar keeps its width. The name is also the item’s accessible label.",
  "The Content Library page is titled Assign & Track; the Reports page is titled Reports & Analytics.",
  "Booster keeps the name Booster Dashboard everywhere: sidebar item, page title and breadcrumbs, as in production.",
  "The Dealership Insights breadcrumb reads Usage Dashboard › Dealership Insights.",
  "The Usage Dashboard page keeps its title, Dealer Performance Overview, as in production.",
  "The new names apply to every dashboard and account, not only Hendrick.",
  "A section stays highlighted on its own sub-pages, as production does today: Dealership Insights under Usage Dashboard; Booster detail pages under Booster Dashboard; People and Bookmarks under Assign & Track; content item stats under Reports & Analytics.",
  "E1 renames only. Tabs, filters and content inside these pages come with their own stories (TR1, TR2, G2.2, F1). Until those ship, each page shows what production shows today under its new title.",
  "Who can see or use each sidebar item does not change.",
  "The items below the divider (Settings or Config, Help, Support, Logout) are not part of this story and stay as production has them.",
  "Only Insights on the web changes. The Rocket app is not affected."
 ],
 "acceptance": [
  {
   "given": "I am signed in to Insights",
   "when": "any page loads",
   "then": "the sidebar shows Usage Dashboard, Booster Dashboard, Assign & Track and Reports & Analytics under their icons, in that order"
  },
  {
   "given": "I am on any page",
   "when": "I click Assign & Track",
   "then": "the page production calls Content Library opens with the title Assign & Track and the Assign & Track item highlighted"
  },
  {
   "given": "I am on any page",
   "when": "I click Reports & Analytics",
   "then": "the reports page opens with the title Reports & Analytics, and One Time Exports and Scheduled Reports work as before"
  },
  {
   "given": "I open a dealership from Usage Dashboard",
   "when": "Dealership Insights loads",
   "then": "Usage Dashboard stays highlighted in the sidebar"
  },
  {
   "given": "I open a Booster program’s details",
   "when": "the page loads",
   "then": "Booster Dashboard stays highlighted in the sidebar"
  },
  {
   "given": "I open a dealership from Usage Dashboard",
   "when": "Dealership Insights loads",
   "then": "the breadcrumb reads Usage Dashboard › Dealership Insights"
  },
  {
   "given": "I open the Booster page or a Booster program’s details",
   "when": "it loads",
   "then": "the sidebar item, page title and breadcrumb all say Booster Dashboard, as in production"
  },
  {
   "given": "I switch to any other dashboard, such as RockED Internal",
   "when": "a page loads",
   "then": "the sidebar shows the same new names"
  },
  {
   "given": "I use a screen reader",
   "when": "I move through the sidebar",
   "then": "each of the four items is announced by the name shown under its icon"
  }
 ],
 "questions": [
  {
   "q": "Do the URLs change (/summary, /booster-dashboard, /content, /reports)?",
   "owner": "Engineering (EM)",
   "blocks": false,
   "proposal": "No. Keep every URL, so browser bookmarks and links in emails already sent keep working."
  },
  {
   "q": "Do the browser tab titles follow the new page names?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "Yes, wherever a tab title uses a section name today."
  },
  {
   "q": "Help-centre articles, onboarding material and email templates that say Content Library or Reports: who updates them, and when?",
   "owner": "PX",
   "blocks": false,
   "proposal": "PX updates them for the release that ships E1, and tells every Insights client in the release note."
  },
  {
   "q": "Does RockED CoPilot (the assistant tab on every Insights page) need the new section names in its prompts or help content, so it doesn’t send people to Content Library?",
   "owner": "Engineering",
   "blocks": false,
   "proposal": "Yes: update whatever CoPilot uses to describe the sections in the same release."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests, item E1",
   "note": "Hendrick asked to rename Content Library: managers use the page to assign and follow up training, not to browse a library."
  },
  {
   "date": "8 Dec 2026",
   "source": "Pen on Paper design rounds",
   "note": "The first rename was Training. The settled design names every section by its job and puts the name under each icon: Usage Dashboard, Booster Training, Assign & Track, Reports & Analytics."
  },
  {
   "date": "13 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Booster keeps its production name, Booster Dashboard. Only Dashboard, Content Library and Reports are renamed."
  },
  {
   "date": "13 Dec 2026",
   "source": "Decision (Vidyadhar)",
   "note": "Do the new names apply to every dashboard and account (RockED Internal, Huffines, Zeigler…), or only to Hendrick? Every account, not only Hendrick"
  },
  {
   "date": "2026-12-14",
   "source": "Decision (Vidyadhar / Pen on Paper)",
   "note": "Do page titles and breadcrumbs follow the new names everywhere (the Booster page title and breadcrumbs, and the Dealership Insights breadcrumb)? Changed by the PM on 13 Dec 2026: Booster keeps the name Booster Dashboard everywhere (sidebar, title, breadcrumbs). The Dealership Insights breadcrumb says Usage Dashboard › Dealership Insights. We updated the canvas ourselves instead of waiting for Pen on Paper."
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
   "change": "Specified on canvas 1797179761-8a58: 5 steps, 10 scenarios, 9 rules, 6 acceptance criteria, 6 questions (2 blocking) after the review gate. Added change 1a (visible labels), which the slice had missed.",
   "why": "Step 4, first in build order"
  },
  {
   "version": "answers",
   "date": "2026-12-13",
   "change": "Both blocking questions answered: every account; Booster title and breadcrumbs say Booster Training, and Dealership Insights’ breadcrumb says Usage Dashboard. 3 rules and 3 acceptance criteria added.",
   "why": "PM answers to the review gate"
  },
  {
   "version": "booster",
   "date": "2026-12-13",
   "change": "Booster keeps the name Booster Dashboard. Canvas updated directly: sidebar label Booster Dashboard; Dealership Insights breadcrumb Usage Dashboard. Step 4 retitled; rules and acceptance criteria updated.",
   "why": "PM, 13 Dec 2026: update the requirement prototype ourselves, and use Booster Dashboard instead of Booster Training"
  },
  {
   "version": "ready",
   "date": "2026-12-13",
   "change": "Marked ready for dev by the PM.",
   "why": "No blocking questions left"
  },
  {
   "version": "RE-12844",
   "date": "2026-12-13",
   "change": "Jira ticket RE-12844 created with the walkthrough link in its description and Web links; the panel links back to it.",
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
   "change": "2 answered questions moved from Questions to Why as decisions; 4 still open. No behaviour change, Jira ticket unchanged.",
   "why": "PM: accepted proposals belong in the story, not in Questions"
  }
 ]
});
