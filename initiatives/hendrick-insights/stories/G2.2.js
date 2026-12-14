STORY({
 "id": "G2.2",
 "title": "Bookmarks: bookmark content and the Bookmarks tab (list, filter, tag)",
 "status": "ready",
 "size": "M",
 "covers": [
  "G2 (bookmarks)"
 ],
 "summary": "As a Hendrick manager, I want to bookmark useful content and find it again on a shared Bookmarks tab, tagged the way my team thinks about it, so that the team’s go-to training is one click away.",
 "depends": [
  "E1",
  "TR1"
 ],
 "changes": [
  "30. Bookmark icon on Content rows; toast says where to find it (Top Content and the item stats page add theirs with F1 and F3)",
  "31. Removing a bookmark asks for confirmation",
  "32. New tab Bookmarks: Content, Type, Tags, Bookmarked By; search; Type and Tags filters; empty states",
  "33. Tags: pick tags per item, create a new tag, + Tag in the row",
  "34. Select bookmarks → Add Tags in bulk",
  "Merged from G2.1 (PM, 14 Dec 2026). Bookmarks and tags are shared by everyone on the dashboard; anyone can remove a bookmark. The confirmation no longer mentions folders (out of this initiative)."
 ],
 "steps": [
  {
   "title": "Bookmark from Content",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "ct": "Certifications",
    "partner": "RockED",
    "cat": "Sales",
    "cq": ""
   },
   "target": ".lib tbody tr:first-child .bmk",
   "body": "Each row on the Content tab has a bookmark icon. Click it to bookmark the item for the whole team; a toast says where to find it."
  },
  {
   "title": "The Bookmarks tab",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".lib",
   "body": "Assign & Track’s third tab lists everything bookmarked on this dashboard, newest first, with who added it and when."
  },
  {
   "title": "Search and filter",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": [
     "Closing Skills"
    ]
   },
   "target": ".ctop",
   "body": "Search by name, and filter by Type and by Tags. A bookmark shows when it has any of the chosen tags."
  },
  {
   "title": "Tag a bookmark",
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
    ".lib tbody tr:first-child .tagcell a:last-child"
   ],
   "target": ".mod",
   "body": "+ Tag opens the tags for that item: tick existing tags or create a new one."
  },
  {
   "title": "Tag several at once",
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
    ".lib tbody tr:nth-child(2) input[type=checkbox]"
   ],
   "target": ".abar",
   "body": "Tick bookmarks and press Add Tags to tag them together."
  },
  {
   "title": "Remove a bookmark",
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
    ".lib tbody tr:first-child .bmk"
   ],
   "target": ".mod",
   "body": "The filled icon removes a bookmark, after a confirmation saying it is removed for everyone on the dashboard."
  }
 ],
 "scenarios": [
  {
   "id": "happy",
   "kind": "happy",
   "decision": "designed",
   "name": "Find the team’s closing content",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": [
     "Closing Skills"
    ]
   },
   "target": ".lib",
   "note": "Filtered by a tag; each row shows who bookmarked it."
  },
  {
   "id": "by-type",
   "kind": "alternative",
   "decision": "designed",
   "name": "Only certifications",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "Certifications",
    "bmTagF": []
   },
   "target": ".lib",
   "note": "Type filter."
  },
  {
   "id": "no-match",
   "kind": "empty",
   "decision": "designed",
   "name": "Nothing matches",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "zzzz",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".lib",
   "note": "“No bookmarks match — try another tag, type or search.”"
  },
  {
   "id": "bulk-some",
   "kind": "edge",
   "decision": "designed",
   "name": "Tag on some of the selected",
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
    ".abar .btn:not(.pri)"
   ],
   "target": ".mod",
   "note": "Tags on only some selected bookmarks show “on some”; ticking adds the tag to all."
  },
  {
   "id": "none-yet",
   "kind": "empty",
   "decision": "rule",
   "name": "No bookmarks on the dashboard",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".lib",
   "note": "Rule: “No bookmarks yet — use the bookmark icon on any content.”"
  },
  {
   "id": "same-item",
   "kind": "edge",
   "decision": "rule",
   "name": "Someone already bookmarked it",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "ct": "Certifications",
    "partner": "RockED",
    "cat": "Sales",
    "cq": ""
   },
   "target": ".lib",
   "note": "Rule: the icon is already filled for everyone; clicking it offers removal, not a second bookmark."
  },
  {
   "id": "others",
   "kind": "role",
   "decision": "rule",
   "name": "Removing a colleague’s bookmark",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".lib",
   "note": "Rule: anyone with the dashboard can remove any bookmark, after the confirmation."
  },
  {
   "id": "long-tag",
   "kind": "edge",
   "decision": "rule",
   "name": "Long or duplicate tag name",
   "route": "folders",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "bq2": "",
    "bmType": "",
    "bmTagF": []
   },
   "target": ".lib",
   "note": "Rule: tag names are cut at 32 characters; creating a name that already exists applies the existing tag."
  },
  {
   "id": "save-fails",
   "kind": "error",
   "decision": "rule",
   "name": "Bookmarking fails",
   "route": "content",
   "state": {
    "dr": null,
    "pop": null,
    "md": null,
    "ct": "Certifications",
    "partner": "RockED",
    "cat": "Sales",
    "cq": ""
   },
   "target": ".lib",
   "note": "Rule: the icon goes back to empty and an error toast says it couldn’t be saved."
  }
 ],
 "rules": [
  "Bookmarks and tags are shared by everyone on the dashboard; one bookmark per item.",
  "Bookmark: toast “Bookmarked — find it in Assign & Track › Bookmarks”. Remove: confirmation, then “Removed from Bookmarks”. Anyone can remove.",
  "Bookmarks tab: newest first; search by name; Type filter; Tags filter matches any chosen tag.",
  "Tags: up to 32 characters; an existing name reuses the tag; no rename or delete in this story.",
  "Bulk Add Tags: tick adds to all selected, untick removes from all; partial shows “on some”.",
  "Select All covers the visible rows only, as TR1."
 ],
 "acceptance": [
  {
   "given": "I am on Assign & Track › Content",
   "when": "I click a row’s empty bookmark icon",
   "then": "the icon fills and a toast says to find it in Assign & Track › Bookmarks"
  },
  {
   "given": "an item is bookmarked",
   "when": "I click its filled icon and confirm",
   "then": "it is removed for everyone and a toast confirms it"
  },
  {
   "given": "I open the Bookmarks tab",
   "when": "it loads",
   "then": "I see every bookmark on the dashboard, newest first, with Type, Tags and Bookmarked By"
  },
  {
   "given": "I search or pick a type or tags",
   "when": "the list refreshes",
   "then": "it shows only matching bookmarks, or says none match"
  },
  {
   "given": "I press + Tag on a row",
   "when": "I tick a tag or create a new one",
   "then": "the row shows the tag"
  },
  {
   "given": "I select bookmarks and press Add Tags",
   "when": "I tick a tag",
   "then": "all selected bookmarks get it"
  },
  {
   "given": "a colleague bookmarked an item",
   "when": "I look at the Content tab",
   "then": "its icon is filled for me too"
  },
  {
   "given": "there are no bookmarks",
   "when": "I open the Bookmarks tab",
   "then": "it says to use the bookmark icon on any content"
  }
 ],
 "questions": [
  {
   "q": "Is there a limit on bookmarks or tags per dashboard?",
   "owner": "Engineering",
   "blocks": false,
   "resolved": false,
   "proposal": "No limit."
  }
 ],
 "why": [
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Managers collect content they mean to assign later."
  },
  {
   "date": "Nov 2026",
   "source": "Hendrick · RockED Insights Dev Requests; Pen on Paper design rounds",
   "note": "Tags group bookmarks by topic (New Hire Onboarding, Service Lane…) so they can be filtered and picked together."
  },
  {
   "date": "14 Dec 2026",
   "source": "PM (Vidyadhar)",
   "note": "Decided: G2.1 merged into this story; bookmarks shared across the dashboard; anyone can remove one, with confirmation; the icon goes on Content rows now, and F1 and F3 add theirs."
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
   "version": "merge-spec",
   "date": "2026-12-14",
   "change": "G2.1 merged in and the story specified: 6 steps, 9 scenarios, 6 rules, 8 acceptance criteria. Canvas: the remove confirmation says it is removed for everyone and no longer mentions folders.",
   "why": "PM answers"
  },
  {
   "version": "ready",
   "date": "2026-12-14",
   "change": "Marked ready for dev by the PM. Jira ticket RE-12912 created in Groomed Items, linked both ways.",
   "why": "No blocking questions left"
  }
 ],
 "jira": "RE-12912",
 "screens": [
  "Assign & Track › Content",
  "Assign & Track › Bookmarks"
 ],
 "description": [
  "Bookmarks are shared by everyone with access to the dashboard. Each bookmark records who added it and when.",
  "Assign & Track › Content (TR1): every row has a bookmark icon after Completion Stats. Clicking an empty icon bookmarks the item, fills the icon and shows the toast “Bookmarked — find it in Assign & Track › Bookmarks”. Clicking a filled icon asks “Remove bookmark?” — “<name> will be removed from Bookmarks for everyone on this dashboard.” — with Cancel and Remove; Remove shows “Removed from Bookmarks”. F1 (Top Content) and F3 (item stats page) add the same icon to their screens.",
  "Assign & Track gets a third tab, Bookmarks. Its table has Content (thumbnail, name linking to the item’s Overview drawer, “<Type> ID: n”), Type, Tags, Bookmarked By (name, with the date below) and the filled bookmark icon to remove it. Newest bookmarks come first.",
  "Above the table: Search bookmarks (name), Type (All or one type) and Tags (one or more tags, with a count of bookmarks per tag, and Clear tag filter). A bookmark matches the Tags filter when it has any of the chosen tags. Clicking a tag in a row filters by that tag.",
  "Tags: + Tag in a row opens Tags for that item: tick existing tags, or type a name (up to 32 characters) and Create to add a new tag and apply it. Tags are shared on the dashboard like bookmarks.",
  "Each row has a checkbox; a bar at the bottom shows “n selected”, Select All (visible rows, as TR1), Deselect All and Add Tags, which opens “Tag n bookmarks”: ticking a tag adds it to all selected bookmarks, unticking removes it from all; a tag on only some of them shows “on some”.",
  "Empty states: with no bookmarks, “No bookmarks yet — use the bookmark icon on any content.”; with filters that match nothing, “No bookmarks match — try another tag, type or search.”",
  "The bar’s Continue to Assign, shown in the prototype, is G2.3."
 ],
 "outOfScope": [
  "Assigning from Bookmarks (G2.3).",
  "Bookmark icons on Top Content and the item stats page (F1, F3).",
  "Renaming or deleting tags, and bookmark folders (not in this initiative).",
  "Bookmarks in the learner app."
 ]
});
