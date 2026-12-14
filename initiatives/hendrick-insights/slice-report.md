# Slice report: Hendrick Insights

Run 13 Dec 2026. Requirement canvas `UCUHcKoc4d69BTx2mgZvT9` at version `1797168034-2ef3` compared with baseline `prod-2026-12-13` (canvas `5NPixtpJpBxnoLd3Mfwgdr`, version `1797170091-8b04`).
The comparison covers what a user sees. Code and UI-string differences were only used to find the changes, and every change was confirmed on a screenshot of the canvas.

**Result:** 47 changes (3 later found not to be in the canvas, see changes 4–6). 46 are grouped into 22 candidate stories; 1 is a parked placeholder. Separately, 12 places where the requirement canvas is behind production (drift) and 1 rendering bug. Updated the same day with the PM's calls.

**The rule for engineers:** anything no story mentions stays as production has it. Drift items below are not removals.

## Candidate stories, in suggested build order

| # | Story | What | Covers | Needs | Size |
|---|---|---|---|---|---|
| 1 | E1 | Rename the main navigation | E1 (rename Content Library) | — | S |
| 2 | TX1 | Use the content type names AI Role Plays and Quizzes everywhere | E3 (quizzes) | — | S |
| 3 | B1 | View dealer performance by dealership group | B1 (dealership groups) | — | M |
| 4 | OV1 | Explain each overview KPI in an info tooltip | (no request ID: design addition) | — | S |
| 5 | G1 | Last Active column on a dealership's All Users | G1 (Last Active column) | — | S |
| 6 | AS1 | Assign drawer: four steps with Review & Confirm | C1–C6 (assign drawer) | E1 | M |
| 7 | ~~AS2~~ | ~~Mark an assignment as required~~ — **dropped 14 Dec (PM): production already has Mark as Required** | C1–C6 (assign drawer) | AS1 | S |
| 8 | AS3 | Choose whether learners get an assignment notification | C3 (notify) | AS1 | S |
| 8a | AS3.1 | Send scheduled reminders every Monday or on the 1st of every month | C3 (reminders) | AS1, AS3.3 | S |
| 8b | AS3.2 | Remind learners every day in the last 3 days before the due date | C3 (reminders) | AS1, AS3.3 | S |
| 8c | AS3.3 | Send all of a learner's due reminders once a day as one message | C3 (reminder delivery, backend) | AS3.1, AS3.2 | M |
| 9 | ~~AS4~~ | ~~Auto-assign to learners who join later~~ **dropped 14 Dec (PM): role and department assignments already reach people who join later; the note moved into AS1** | C5 (auto-assign new learners) | AS1 | – |
| 10 | TR1 | Assign & Track › Content: filter panel, search and always-on selection | E1 (rename Content Library), Training (assign + track) | E1 | M |
| 10a | ~~TR1.1~~ | ~~Assign & Track › Content: Assigned by filter~~ **dropped 14 Dec (PM): the filter adds complexity this screen doesn't need; removed from the canvas** | Training (assign + track) | TR1 | – |
| 11 | E2 | Journeys: Partners and Categories disabled | E2 (Journeys filter bug) | TR1 | S |
| 12 | LP1 | Learning Paths as an assignable content type | (no request ID: design addition) | TR1, TX1 | M |
| 13 | TR2 | Assign & Track › People: one row per person | Training (assign + track) | E1 | L |
| 13a | ~~TR2.1~~ | ~~Assign & Track › People: open a person’s assigned training~~ **merged into TR4 14 Dec (PM)** | Training (assign + track) | TR2 | – |
| 14 | TR3 | Assign content to selected people | Training (assign + track) | TR2, AS1 | M |
| 15 | TR4 | Learner's training: All Training and Assigned Training, opened from People | Training (assign + track) | AS1, TX1, TR2 (Learning Paths coming soon until LP1) | M |
| 16 | ~~G2.1~~ | ~~Bookmark content from anywhere~~ **merged into G2.2 14 Dec (PM)** | G2 (bookmarks) | E1 | – |
| 17 | G2.2 | Bookmarks: bookmark content and the Bookmarks tab (list, filter, tag) | G2 (bookmarks) | E1, TR1 | M |
| 18 | G2.3 | Assign from Bookmarks | G2 (bookmarks) | G2.2, AS1 | S |
| 19 | F1 | Reports & Analytics › Content Analytics | F1 (content analytics), E1 (rename Content Library) | B1, TX1 | L |
| 20 | F1.1 | Schedule and export Content Analytics | F1 (content analytics) | F1 | M |
| 21 | F3 | Content item stats page **— on hold for Q2 (PM, 14 Dec)** | F3 (item stats) | F1 | L |
| 22 | F2 | Content Consumption tab on a dealership | F2 (rooftop content view) | F1 | S |

Size is a first guess for grooming: S ≈ under 3 days, M ≈ a sprint, L ≈ more than a sprint (it may need splitting again during spec).

## Dependencies worth knowing

- **AS1 is the hub of the assign work.** AS3, TR3, TR4 and G2.3 all build on its steps.
- **AS4 was dropped (14 Dec).** Its Review & Confirm note is part of AS1.
- **LP1 waits for the app.** Learning Paths is a planned content type, still in design.
- **F1 needs B1**, because Content Analytics filters by group, and **F2 and F3 reuse F1's definitions** (unique users, completions, time learned).
- **TX1 goes early.** The new names show up in TR4, LP1 and F1, so renaming first avoids reworking them.
- **G2.1 merged into G2.2 (14 Dec).** Bookmarking ships with the Bookmarks tab.

## Change list by screen


**Shell**

1. Sidebar labels: Dashboard → Usage Dashboard, Booster Dashboard → Booster Training, Content Library → Assign & Track, Reports → Reports & Analytics (E1) — *13 Dec: Booster keeps the name Booster Dashboard (PM); the Dealership Insights breadcrumb now says Usage Dashboard*
2. Page titles follow the new names (Assign & Track, Reports & Analytics) (E1)

**Everywhere**

3. Content type names: AI Exercises → AI Role Plays, Challenge → Quizzes (chips, filters, Content Completion sub-tabs, reports) (TX1) — *13 Dec: Challenge keeps its name; only AI Exercises is renamed (PM, after the production check)*

**Usage Dashboard**

4. Left panel: third tab Group (ALL Groups, Import, Domestic, Highline, Admin) (B1 — correction 13 Dec: not in this canvas; the tab’s code exists but nothing opens it. Open question on B1)
5. Group rows show store count and a health badge (B1 — correction 13 Dec: not in this canvas; the tab’s code exists but nothing opens it. Open question on B1)
6. Picking a group filters the Dealerships table (B1 — correction 13 Dec: not in this canvas; the tab’s code exists but nothing opens it. Open question on B1)
7. Dealerships table: Group column (Manage Data now 9 columns) (B1)
8. Filters flyout: Group submenu (B1)
47. Manage Data: Group can't be hidden; production's locked columns stay locked (B1; added 13 Dec)
9. Info tooltip on each KPI card with its definition (Onboarded Dealerships, Active Users, Total Learning Units, Total Learning Time) (OV1)

**Dealership Insights**

10. New tab: Content Consumption (F2)
11. All Users: Last Active column, sortable (Today, Yesterday, n days ago, Never) (G1)

**User Completion Stats**

12. Content Completion splits into All Training and Assigned Training; chips gain Learning Paths and Quizzes; failed exam scores marked Failed; Assigned Training shows Assigned By, Assigned On, Due Date (Overdue) and Progress, with an empty state (TR4)

**Assign & Track › Content**

13. Tabs: Content, People, Bookmarks (TR1)
14. Pill filters become a left panel: Content Type, Partners and Categories, each with counts; content types have info tooltips (TR1)
15. ~~Assigned by filter (Anyone, Me, other assigners) with its own empty state~~ dropped 14 Dec (PM), removed from the canvas
16. Search within the current type, partner and category (TR1)
17. Row checkboxes always shown, with a bottom bar (n selected, Select All, Continue to Assign) instead of the Assign Content select mode (TR1); the bookmark icon per row is G2.2
18. With Journeys selected, Partners and Categories are shown disabled (E2; note dropped 14 Dec, PM)
19. New content type Learning Paths (also in learner stats and Content Analytics) (LP1)

**Assign & Track › People**

20. New tab: one row per person with Dealership, Role, Assigned, Completed, In Progress, Not Started, Overdue; sortable; paged as production (TR2; 50 cap dropped 14 Dec, PM)
21. Search plus Dealership, Department and Role filters (TR2)
22. Select people (or all shown) → Continue to Assign (TR3)

**Assign drawer (from People)**

23. Steps: Select Content (type, partner, category, search) → Due Date & Reminders → Review & Confirm (TR3)

**Assign drawer**

24. Steps go from 3 to 4: Assign To → Select Dept/Role/User → Due Date & Reminders → Review & Confirm (AS1)
25. Review & Confirm: summary (due date, reminders, notifications, learners), content list, dealerships table with departments, roles, learners and Remove (AS1)
26. Mark as Required: per partner job code, or Required for chosen users — *already in production (per dealership for departments and roles, all selected users, per job code); AS2 dropped 14 Dec, canvas brought to parity*
27. Notify learners when assigned (push and email), on by default; off assigns quietly (AS3)
28. Reminders: scheduled (None, Weekly on the first day of the week, Monthly on the first day of the month) until complete or the due date passes (AS3.1); due date reminder every day from 3 days before the due date until the due date (AS3.2); all reminders sent once a day as one email and one push (AS3.3)
29. Preview Selection link with a running count at the bottom of every step (AS1)
45. Review & Confirm says people who join later and match the selection also get it; a custom rule says it stays live (AS1; reworded 14 Dec)
46. Due date is required (production: optional) (AS1)

**Bookmarks**

30. Bookmark icon on Content rows, Top Content rows and the item stats page; toast says where to find it (G2.2; Top Content and item stats with F1 and F3)
31. Removing a bookmark asks for confirmation (G2.2)

**Assign & Track › Bookmarks**

32. New tab: Content, Type, Tags, Bookmarked By; search; Type and Tags filters; empty states (G2.2)
33. Tags: pick tags per item, create a new tag, + Tag in the row (G2.2)
34. Select bookmarks → Add Tags in bulk (G2.2)
35. Select bookmarks → Continue to Assign (G2.3)

**Reports & Analytics**

36. New default tab Content Analytics, before One Time Exports and Scheduled Reports (F1)
37. Left filter panel: Period, Content Type, Department, Dealership Scope (MAVP, Group, Dealership) (F1)
38. KPIs Learning Units and Time Learned with change vs previous period (F1)
39. Learning over time: dual-axis chart (F1)
40. Top content: Unique Users, Unique Completions, Completion Rate, Time Spent, Rating; click a row for its stats (F1)
41. Schedule and Export buttons on Content Analytics (new Content Analytics Report in Scheduled Reports) (F1.1)

**Item stats**

42. Page with breadcrumb, type, length, relevance, scope; KPIs Unique Users, Unique Completions, Completion Rate, Time Spent, Learning Units (F3)
43. Engagement over time, drop-off curve (stories and guides), By department, By dealership with vs Group Avg (F3)

**Shell**

44. Settings item in the sidebar, disabled, tooltip "Settings (admin only)" (parked: A2 admin tiers)

## Decisions (PM, 13 Dec 2026)

1. **Settings in the sidebar** stays greyed out as the placeholder for A2 (admin tiers, parked). It isn't a story in this initiative and gets no ticket.
2. **F1.1** stays separate from F1: scheduling and exporting are independent of the Content Analytics screen.
3. **LP1 (Learning Paths)** is a planned content type that the PM is designing for the app. LP1 stays in the initiative, blocked until the app's content type is defined.
4. **TX1** is the fix for E3: AI Role Plays = production's AI Exercises, Quizzes = production's Challenge.
5. **E2** is agreed with Hendrick: partner and category don't make sense for journeys, so those filters are left out for them.
6. **Recurring assignments** are on hold. That needs a bigger discussion and is out of this initiative.
7. **Auto-assign to learners who join later (C5)**: AS4 dropped 14 Dec (PM). Role and department assignments already reach people who join later, so AS1 only states it on Review & Confirm.
8. **Due date is mandatory** for every assignment (AS1), and joining later is covered by AS1 (AS4 dropped). Learners who join later follow the notification and reminder choices made at assignment.
9. **Group column** can't be hidden in Manage Data (B1).
10. **Dashboard columns:** Hendrick - VP shows 8 columns, not RockED Internal's 19. The baseline gets a Hendrick override, including Hendrick's Manage Data dropdown. The requirement canvas (8 + Group) is right, so this is no longer drift.

Still out of this initiative: relative due dates, the completion report email, bookmark folders, Last Active on People, and C8 (unassign, not in the canvas).

## Requirement canvas behind production (drift)

These exist in production and in the baseline but not in the requirement canvas. They are not stories. Ask Pen on Paper to bring the requirement canvas up to `prod-2026-12-13` where a story's screens touch them, so walkthroughs don't show old behaviour.

1. "+ Custom Date" doesn't open the Select Date Range dialog.
2. ~~Schedule Report drawer is the old version~~ fixed 14 Dec with F1.1 (weekly days, monthly options, dates, send time, recipients, PDF / Excel, validation).
3. Zero Activity: no Last Seen, per-platform push and app version, "Nudged for today" or Nudge All confirmation.
4. Email Report has no success toast.
5. View OTP has no Last Updated At column.
6. User Completion Stats: no View More / View Less, no pencil menu (Disable User, Change Role), no Enrolled status.
7. Content Completion Stats filters (MAVP, Dealerships, Departments & Roles, Completion Date, Assignment Status, Due Date) are not built out.
8. Upload Excel to Assign is a toast, not production's drawer (User Identifier, Course Identifier).
9. One Time Exports: no Generated On, Resend, search or filters.
10. Scheduled Reports: no "Available after first run" or greyed Sent History.
11. Dates on the Booster cards are the 7 Dec period, not 13 Dec.
12. CoPilot panel content differs slightly from production.
13. Dealership Insights › Content Completion (found 13 Dec, second production walk; the baseline was also wrong and is now corrected):
    - chips with a coloured icon, an info icon and a scroll arrow; the canvas has plain tabs;
    - the Challenge tree ("Challenge Name/Quiz Name": challenges expand into quizzes, link to Challenge Details and a quiz side panel, Status filter); the canvas has a flat "Quizzes" list;
    - the Latest Activity panel beside AI Exercises, and exercise names linking to an exercise page; missing;
    - Topic of the Month as a table (Topic Name/Journey Name, Start Date, End Date, Completed, In Progress, Not Started); the canvas shows an empty state;
    - Assigned Training's segmented control with Search and Filters; the canvas has pills.
    **Fixed in the canvas on 13 Dec (v12)**, with AI Exercises renamed AI Role Plays.

## Rendering bug in the requirement canvas

The text `{{ x.s }}` shows next to every KPI value (Usage Dashboard, Content Analytics, item stats). It looks like an empty sub-label that isn't rendered. Pen on Paper should fix it. It is not a requirement.

## Baseline follow-ups

1. **Hendrick columns (done 13 Dec):** the baseline now shows Hendrick's 8 columns and its Manage Data dropdown, where 6 columns are locked and only Enabled Users and RockED Score can be hidden (baseline canvas 1797173529-16f5).
2. **Content Library select mode.** Production's "Assign Content" button switches on checkboxes. Change 17 replaces that with always-on checkboxes. I've treated it as a design change in TR1.

## Coverage check

Every change maps to exactly one story, except change 44, which is a parked placeholder. Re-run this check after each design round. A change without a story means either an untracked decision or a missing story.
