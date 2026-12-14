# Changelog

Newest first. One entry per saved version: what changed, why, and the canvas version id.

## v52 · 14 Dec 2026 · canvas 1797260771-aca2
- **What:** F1.1 marked ready; Jira RE-12915 created with the walkthrough link. F3 held for Q2. F1's open question settled: Top content rows aren't clickable until F3 (canvas flag `F3_ON`); RE-12914 updated with a comment. Session learnings written to `process-learnings-2026-12-14.md`.
- **Why:** PM, 14 Dec: F3 is for Q2.
- **Snapshot:** yes, `canvas/project/`

## v51 · 14 Dec 2026 · canvas 1797260351-39a2
- **What:** F1 marked ready; Jira RE-12914 created with the walkthrough link. F1.1 (schedule and export Content Analytics) specified: 4 steps, 9 scenarios, 5 rules, 7 acceptance criteria. Canvas: the Schedule Report drawer brought up to production (Every Week On days, Every Month On options, start and end dates, send time in EST, recipients, PDF / Excel, validation; Edit fills it in; next-run and schedule text handle several days); Content Analytics' Schedule opens it with the filters; Export offers Excel (summary and every item) or PDF (the page). Drift item 2 closed. (Version 1797259755-e7e6 in between was the type's own update.)
- **Why:** PM, 14 Dec: production's drawer; each run uses the on-screen period as of the run date; Excel with every item, PDF of the page.
- **Snapshot:** yes, `canvas/project/`

## v50 · 14 Dec 2026 · canvas 1797259700-2275
- **What:** G2.3 marked ready; Jira RE-12913 created with the walkthrough link. F1 (Content Analytics) specified: 6 steps, 12 scenarios, 7 rules, 9 acceptance criteria, 2 non-blocking questions. Canvas: production's Period list (This Week, + Custom Date), "Quizzes" shown as Challenge, Learning Paths coming soon and left out of Top content, the bookmark icon on Top content rows, footer "Top 10 of n · use Export for the full list". (Version 1797259218-15f2 in between was the canvas type's own update; every project file matched the record.)
- **Why:** PM, 14 Dec: dashboard definitions for the KPIs; completion rate of those who opened, never above 100%; same days of the previous period; top 10 with Export.
- **Snapshot:** yes, `canvas/project/`

## v49 · 14 Dec 2026 · canvas 1797259169-d1d9
- **What:** G2.2 marked ready; Jira RE-12912 created with the walkthrough link. G2.3 (assign from Bookmarks) specified: 3 steps, 6 scenarios, 4 rules, 5 acceptance criteria. Canvas: Continue to Assign on Bookmarks leaves out items that can't be assigned (Learning Paths until LP1; later stories and guides), with a warning on step 1 and Review; with nothing assignable, a toast instead. The selection is kept after assigning.
- **Why:** PM, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v48 · 14 Dec 2026 · canvas 1797258344-f8b6
- **What:** TR4 marked ready; Jira RE-12911 created with the walkthrough link. G2.1 merged into G2.2, which is specified as "Bookmarks: bookmark content and the Bookmarks tab": 6 steps, 9 scenarios, 6 rules, 8 acceptance criteria. Bookmarks and tags are shared on the dashboard; anyone can remove one. Canvas: the remove confirmation says it is removed for everyone and no longer mentions folders. F1 and F3 now note that they add the bookmark icon to their screens. TR1's bookmark references point to G2.2 (RE-12893 updated, with a comment).
- **Why:** PM, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v47 · 14 Dec 2026 · canvas 1797257708-22fb
- **What:** Person panel tables keep production's columns: Last Activity on every chip; Collection's Pre-Assessment Status and Score, Exam Status and Score; AI Role Plays' "No. of Times Attempted" and "Last Completed On" (production's names). TR4's description, rules and acceptance criteria updated.
- **Why:** PM, 14 Dec: include the columns production has today.
- **Snapshot:** yes, `canvas/project/`

## v46 · 14 Dec 2026 · canvas 1797257399-7057
- **What:** TR3 marked ready; Jira RE-12910 created with the walkthrough link. TR4 (person panel) specified: 6 steps, 10 scenarios, 7 rules, 10 acceptance criteria, 2 open questions for engineering. Canvas: the User Completion Stats card is back to production's (streaks, stars, View More, pencil menu) plus Learning Units Completed and Learning Time Spent; the Quizzes chip is back to Challenge; the Learning Paths chip shows as coming soon; production's Search, Filters, Email Report, paging and empty text added to both tabs; opening from People lands on Assigned Training.
- **Why:** PM, 14 Dec. TR4's tables drop production's Last Activity column and Collection's separate status columns, following the PM's call to use TR4's tables.
- **Snapshot:** yes, `canvas/project/`

## v45 · 14 Dec 2026 · canvas 1797256796-b740
- **What:** Fix: Select Content in the people assign flow showed the panel but not the content list. The drawer body is a flex column, so the side-by-side float didn't work; it now lays out as a grid for this step (panel 300px on the left, search and list on the right). Checked with a static mock using the prototype's styles.
- **Why:** PM screenshot, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v44 · 14 Dec 2026 · canvas 1797256305-58bc
- **What:** Fix: the people assign flow's Select Content step was empty. The drawer can't draw a nested block, so the panel and list are now plain blocks laid side by side with CSS.
- **Why:** PM saw it empty in the live prototype, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v43 · 14 Dec 2026 · canvas 1797255817-fa74
- **What:** TR4 no longer waits for LP1: Learning Paths shows as coming soon in the panel. TR2 marked ready; Jira RE-12909 created with the walkthrough link. TR3 (assign to selected people) specified: 5 steps, 9 scenarios, 7 rules, 9 acceptance criteria. Canvas: the people assign flow's Select Content uses TR1's filter panel (Learning Paths coming soon, Journeys filters disabled); a Mark as Required switch for all selected people on Due Date & Reminders, shown on Review and on the success screen; Remove with Undo on each person in Review, and Assign disabled with nobody left; walkthrough presets p-*. Story artboards re-synced with Main's styles (some were behind).
- **Why:** PM, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v42 · 14 Dec 2026 · canvas 1797255033-df5d
- **What:** TR2.1 merged into TR4: opening a person from People now ships with the redesigned User Completion Stats panel. From People it opens on Assigned Training with the Certification sub-chip; People's filters don't carry over. TR4 retitled, now depends on TR2, and has a new blocking question: whether to ship without waiting for LP1, showing Learning Paths as coming soon. The TR2.1 walkthrough is removed. (The version before this, 1797253885-057a, was an update to the canvas type's own files, not a design edit.)
- **Why:** PM, 14 Dec: a manager clicking a user wants their overall picture, so the link and the panel ship together. Found while detailing TR2.1: the prototype's panel is TR4's redesign, and production's panel doesn't mark overdue items.
- **Snapshot:** yes, `canvas/project/`

## v41 · 14 Dec 2026 · canvas 1797253842-f5fb
- **What:** Opening a person from People split out of TR2 into a new story, TR2.1 (1 step, 3 scenarios, 3 acceptance criteria). TR2 now covers the list, counts, sort, search, filters and paging only.
- **Why:** PM, 14 Dec: clicking into User Completion Stats can be its own story.
- **Snapshot:** yes, `canvas/project/`

## v40 · 14 Dec 2026 · canvas 1797252771-1f22
- **What:** E2 marked ready; Jira RE-12894 created with the walkthrough link (v39, canvas 1797252462-3a16). TR2 (People tab) specified: 4 steps, 9 scenarios, 7 rules, 10 acceptance criteria, 2 open questions for engineering. Canvas: People pages 30 at a time with production's footer instead of "showing first 50".
- **Why:** PM, 14 Dec: list everyone in the accessible dealerships; counts per item with the latest assignment winning; page as production; selection belongs to TR3.
- **Snapshot:** yes, `canvas/project/`

## v38 · 14 Dec 2026 · canvas 1797252325-0486
- **What:** TR1.1 (Assigned by) dropped, and the Assigned by filter removed from Assign & Track › Content. With Journeys selected, Partners and Categories are now shown disabled instead of the note (E2). E2 specified: 2 steps, 3 scenarios, 3 rules, 3 acceptance criteria. TR1's out-of-scope references updated and RE-12893 updated with a comment; TR1's scope is unchanged, so it stays ready.
- **Why:** PM, 14 Dec: Assigned by complicates the screen without much value; production has no partner or category filters for journeys, so E2 only disables them.
- **Snapshot:** yes, `canvas/project/`

## v37 · 14 Dec 2026 · canvas 1797251866-d56a
- **What:** TR1 marked ready; Jira RE-12893 created in Groomed Items, with the walkthrough web link. Answered questions moved from Questions to Why as dated decisions in AS1, AS3, AS3.1, AS3.2, AS3.3, B1, E1, G1, OV1 and TX1 (38 in all). Tickets list only open questions, so none changed; those stories stay ready. Story files rewritten in one JSON format.
- **Why:** PM, 14 Dec: accepted proposals belong in the story, not under Questions.
- **Snapshot:** yes, `canvas/project/`

## v36 · 14 Dec 2026 · canvas 1797251632-0cd5
- **What:** Assign & Track › Content: Learning Paths in the Content Type panel is greyed out, with no count and a "Coming soon" tooltip, until LP1 ships. TR1: accepted proposals taken out of Questions (decisions listed under Why); Select All ticks only the visible page, as production; new scenario and acceptance criteria. LP1 notes that it lifts the Coming soon state.
- **Why:** PM, 14 Dec: Learning Paths isn't in production yet; Select All stays as production.
- **Snapshot:** yes, `canvas/project/`

## v35 · 14 Dec 2026 · canvas 1797250669-cf6b
- **What:** TR1 (filter panel, search, always-on selection) specified: 5 steps, 8 scenarios, 7 rules, 9 acceptance criteria. Assigned by split into a new story, TR1.1. The bookmark icon on rows is G2.1's, not TR1's. Slice report: stale "auto-assign stops at the due date" line corrected. No screen changed (the prototype already had these designs).
- **Why:** PM, 14 Dec: tab bar now with other tabs as they ship; one partner and category always selected; ticks kept across filters; Assigned by separate.
- **Not checked visually:** the new walkthrough targets (`.trt`, `.cfl`, `.cfr .srch`, `.abar`) were taken from the markup and not played, because the preview tool does not open this canvas.
- **Snapshot:** yes, `canvas/project/`

## v34 · 14 Dec 2026 · canvas 1797248783-dc70
- **What:** AS1 marked ready for dev; RE-12850 updated with the two custom rule answers and a comment.
- **Why:** PM, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v33 · 14 Dec 2026 · canvas 1797248696-62f3
- **What:** AS1: a custom rule has no single-learner removal, and can be assigned while it matches nobody. Both blocking questions resolved; AS1 waits for the PM to mark it ready. The prototype already behaved this way, so no screen changed.
- **Why:** PM agreed with both proposals, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v32 · 14 Dec 2026 · canvas 1797247817-8743
- **What:** AS4 (auto-assign to learners who join later) dropped. Its Review & Confirm note moved into AS1, without "until the due date". Custom Assignment (RE-11844) added to the drawer as the fourth option on step 2 and on Review & Confirm, with sample partners, categories and counts. AS1 and RE-12850 updated; AS1 back to design with two blocking questions. "(AS4)" wording removed from AS3, AS3.1 and AS3.2.
- **Why:** PM, 14 Dec. Role and department assignments already reach people who join later.
- **Not checked visually:** the preview tool did not serve this canvas; the new drawer states were run in code only.
- **Snapshot:** yes, `canvas/project/`

## v31 · 14 Dec 2026 · canvas 1797247236-5746
- **What:** AS3.3: reminders go at 8:30 am dealership time; push gives only the number due; email lists every item. Design and copy still open.
- **Why:** PM, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v23 · 14 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797232764-c3ef
- **What:** AS1 (assign drawer, four steps) is ready for dev and in Jira as RE-12850. It is in Groomed Items, written in the new format, and linked both ways.
- **Found while starting AS2:** production already has Mark as Required (from production's code; not yet seen on screen):
  - a "Mark as required" checkbox per dealership under Specific Departments and Roles, with Apply to all;
  - a "Mark as required for all the selected users" switch under Specific Users;
  - a per-job-code "Mark as Required" toggle under Partner Job Roles.

  The canvas lacks the per-dealership checkbox. AS2's scope needs the PM's call.
- **Why:** PM, 14 Dec: AS1 ready, next story.
- **Snapshot:** yes, `canvas/project/`

## v22 · 14 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797190798-aaef
- **What:** The assign drawer's Preview Selection now matches production. Production was checked read-only on RockED Internal, and nothing was assigned.
  - **Layout:** it is a panel docked above the buttons, with no dimming.
  - **Header:** it reads like a link, followed by the running summary and a close icon.
  - **Cards:** content cards read "<Type> ID: n • r Rating" and keep the ⋮ menu. Dealership cards show the name, "Dealership Id", employees and Enabled.
  - **Removed:** the department and role chips, which production doesn't show.
  - **Code:** the styles were copied into every story artboard, and two walkthrough presets were added (`who-pv`, `due-pv`).
- **AS1:**
  - Apply to All already exists in production, so it is no longer listed as a change.
  - People who already have the content are reassigned with the new due date, as production does.
  - Learners removed on Review are never auto-assigned later, because auto-assign only adds people who join after the assignment date.
  - No questions are left open.
- **Baseline:** still shows Preview Selection as a dialog (known gap); its look is now recorded here.
- **Why:** PM, 14 Dec: bring the review bottom panel to parity with production, plus answers on reassignment and auto-assign.
- **Snapshot:** yes, `canvas/project/`

## v21 · 14 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797189983-7322
- **What:** AS1's two blocking questions are answered:
  - The four extras found while specifying (Select Group, Apply to All, removing single learners, Assigned Successfully) are in AS1.
  - Upload Excel to Assign gets a required due date (today or later). This adds a description bullet, a rule, a scenario and an acceptance criterion. The Excel drawer is still a toast in the canvas (drift item 8), so that scenario is a rule.
  - AS1 has no blocking questions left and stays `design` until the PM marks it ready.
- **Why:** PM answers, 14 Dec.
- **Snapshot:** yes, `canvas/project/`

## v20 · 14 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797188699-bf91
- **What:** AS1 (assign drawer, four steps) is specified in the new ticket format: 6 steps, 10 scenarios, 8 rules, 8 acceptance criteria and 4 questions, 2 of them blocking. Its walkthrough is at `#play-Story-AS1`.
  - **Adapter:** gained `__spAssign` and the `afPreset` state key, which open the drawer in a fixed state for walkthroughs. No screen changed.
- **Found while specifying:** four things in the design that the slice didn't list:
  - a Select Group filter on step 1;
  - Apply to All on step 2;
  - removing single learners on Review & Confirm;
  - the Assigned Successfully summary.

  Also: production's Upload Excel to Assign has no due date field, although due dates are now mandatory.
- **Why:** Step 4, next in build order.
- **Snapshot:** yes, `canvas/project/`

## v19 · 14 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797187010-a3b3
- **What:**
  - G1 (Last Active column) is ready and in Jira as RE-12847. It is the first ticket created in the new format, it went straight into Groomed Items, and it is linked both ways.
  - RE-12843 (B1), RE-12844 (E1), RE-12845 (TX1) and RE-12846 (OV1) were rewritten in the new format. Each got a short comment, and the scope is unchanged.
  - All five are in Groomed Items (sprint 58): RE-12846 was moved, and the rest were already there.
  - B1, E1, TX1 and OV1 now carry `description` and `outOfScope` fields.
  - Two small cleanups: B1's duplicate mapping question is folded into the other one, and OV1's glossary question is moved to Out of scope.
- **Why:** PM, 14 Dec: rewrite every ticket worked on so far in the new format and move them to the Groomed Items sprint.
- **Snapshot:** yes, `canvas/project/`

## v18 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797186052-7318
- **What:** G1 (Last Active column) is specified: 3 steps, 9 scenarios, 5 rules and 5 acceptance criteria. Its walkthrough is at `#play-Story-G1`.
  - **Canvas:** the All Users column is renamed Last Activity and now follows production's convention: YYYY-MM-DD, and "--" when there is none (it showed Today, Yesterday, n days ago or Never). People with "--" sort last.
  - **Ticket format:** G1 is the first story written in the new format, with `description` and `outOfScope` fields. `tools/jira_description.js` builds the Jira body.
- **Why:**
  - PM, 13 Dec: follow production's convention. Production shows a learner's Last Activity as YYYY-MM-DD and empty dates as "--".
  - The PM also asked for the new ticket format: User Story, Description, Acceptance Criteria, Dependencies, Out of scope, Reference link. Sections that don't apply are left out.
- **Snapshot:** yes, `canvas/project/`

## v17 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797185225-8349
- **What:** OV1 (KPI info tooltips) is marked ready for dev and handed over as Jira RE-12846. The ticket links to the walkthrough in its description and under Web links, and the story panel links back to the ticket.
- **Why:** PM, 13 Dec: go.
- **Snapshot:** yes, `canvas/project/`

## v16 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797184514-933f
- **What:** Clicking a KPI info icon now opens RockED CoPilot with the RockED Insights intro video at the top. The page-title info icon does the same, which matches production. Opening CoPilot from its side tab shows it without the video.
  - **Canvas:** `Main.dc.html` has a small markup addition (an onClick on the KPI info icon and the title icon), plus new styles that were copied into every story artboard.
  - **OV1:** one step, one scenario, one rule and one acceptance criterion added, and the click question is recorded as resolved. The walkthrough has 6 steps and 11 scenarios, with no issues.
- **Why:** PM, 13 Dec: clicking the icons should still launch the CoPilot video, as production does today.
- **Snapshot:** yes, `canvas/project/`

## v15 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797184310-205f
- **What:** OV1 (KPI info tooltips) is specified: 5 steps, 10 scenarios, 9 rules, 7 acceptance criteria. Its walkthrough is at `#play-Story-OV1`.
  - **Production check:** production already explains three KPI cards in click popovers, and its Total Learning Units icon opens the Learning Time definition.
  - **PM decisions:** use the design's hover tooltip, use production's wording with typos fixed, and give each card its own definition.
  - **Canvas:** the four tooltip texts now carry the agreed wording. No other screen changed.
  - **Questions:** no blocking ones. Three non-blocking questions go to engineering and the PM: which Active Users calculation applies, what the Learning Units total counts, and the Terminology panel.
- **Why:** Step 4, next in build order.
- **Snapshot:** yes, `canvas/project/`

## v14 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797183995-c511
- **What:** TX1 is ready again.
  - RE-12845: the description was rewritten and the summary changed to "use the name AI Role Plays everywhere; Challenge keeps its name". Comments say it's back on, plus a later correction.
  - The 19-column Dealerships table already says "AI Role Play Completed" in production, so that column is out of TX1 (one rule, one scenario and one acceptance criterion corrected). The scope only shrank, so the story stayed ready.
- **Why:** PM, 13 Dec: TX1 ready, move on. The correction comes from production's code, read while specifying OV1.
- **Snapshot:** yes, `canvas/project/`

## v12 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797183633-9409
- **What:** Dealership Insights › Content Completion in the requirement canvas now matches production. The only change from production is TX1's: AI Exercises is called AI Role Plays.
  - Chips with an icon, an info icon and a scroll arrow.
  - The Challenge tree ("Challenge Name/Quiz Name"), where each challenge expands into its quizzes.
  - AI Role Plays with the Latest Activity panel.
  - The Topic of the Month table.
  - Assigned Training's segmented control, with Search and Filters.
  - People are placeholders. The opening sub-tab is now Challenge (it was Quizzes).
  - New styles were added to `Main.dc.html` and copied into the three story artboards.
- **TX1:** the blocking question on canvas drift is resolved, the steps and scenarios point at the new screen, and the Challenge scenario is now designed. TX1 stays `design` until the PM marks it ready. B1, E1 and TX1 all replay with no issues.
- **Slice report:** drift item 13 is fixed.
- **Why:** PM, 13 Dec: update the requirement canvas ourselves.
- **Snapshot:** yes, `canvas/project/`

## v11 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797183322-2b5d
- **What:** TX1 is back to `design`, and Jira RE-12845 has a comment putting it on hold.
  - **Production check:** a Challenge holds several quizzes. Challenge keeps its name and its inner rows stay "Quiz"; only AI Exercises → AI Role Plays remains.
  - **Story:** the Quizzes step was removed, a Challenge rule was added, the Latest Activity panel is noted, and the title is now "Use the name AI Role Plays everywhere; Challenge keeps its name" (artboard retitled).
  - **New blocking question:** bring the canvas's Content Completion up to production first (drift item 13 in the slice report).
- **Also:** the baseline's Content Completion was rebuilt from production (canvas 1797183185-326d; see `baseline/sync-log.md`).
- **Why:** The PM spotted that Content Completion didn't look like production. A read-only walk confirmed it, and the PM decided to keep Challenge.
- **Snapshot:** yes, `canvas/project/`

## v10 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797181665-6deb
- **What:** The PM marked E1 and TX1 ready for dev, and both are handed over in Jira. Each ticket has the walkthrough link in its description and under Web links, and each story panel links back to its ticket.
  - **E1 (rename Content Library):** Jira RE-12844.
  - **TX1 (quizzes):** Jira RE-12845.
  - **Fix:** E1's screen-reader acceptance criterion said "its new name" for all four sidebar items, but Booster keeps its name. It now says "the name shown under its icon".
- **Why:** PM, 13 Dec 2026: go.
- **Snapshot:** yes, `canvas/project/`

## v9 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797181377-0d35
- **What:** Two screen changes in the requirement canvas, both in `Main.dc.html`:
  - the sidebar label Booster Training is back to **Booster Dashboard**, production's name; the Booster page title and breadcrumbs already said Booster Dashboard, so Booster now matches production everywhere;
  - the Dealership Insights breadcrumb reads **Usage Dashboard** › Dealership Insights (it said Dashboard).
- **E1 updated to match:**
  - change 1 now renames three sections, not four, and change 2a covers the breadcrumb;
  - step 4 is now "Booster Dashboard keeps its name";
  - the rules and acceptance criteria are updated, and the answer to question 2 is revised.
- **Why:** PM, 13 Dec 2026: Booster keeps its name, and we fix the discrepancy in the canvas ourselves instead of waiting for Pen on Paper.
- **Snapshot:** yes, `canvas/project/`

## v8 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797180993-195e
- **What:** The blocking questions on E1 and TX1 are answered, so neither story has a blocking question open. Both stay `design` until the PM marks them ready.
  - **E1:** 3 rules and 3 acceptance criteria added. The Booster title and breadcrumbs now say Booster Training, and the Dealership Insights breadcrumb starts with Usage Dashboard.
  - **TX1:** 2 rules and 2 acceptance criteria added for exports and other accounts.
  - **Canvas:** only the story files changed. The screens still show Booster Dashboard and Dashboard until Pen on Paper updates them.
- **Why:** PM, 13 Dec:
  - the new names apply to every account, not only Hendrick;
  - page titles and breadcrumbs follow the new names;
  - exports, scheduled reports and emails use the new names from the release, and existing schedules keep running.
- **Snapshot:** yes, `canvas/project/`

## v7 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797180715-eb03
- **What:** E1 (rename Content Library) and TX1 (quizzes: AI Role Plays and Quizzes names) specified, each with 5 steps and 10 scenarios; both reviewed and still `design`, with 2 blocking questions each. Added story artboards `Story-E1` (`#play-Story-E1`) and `Story-TX1` (`#play-Story-TX1`) on the Stories page. No screens changed.
- **Found while specifying:**
  - The sidebar now shows each section's name under its icon; production shows icons only. The slice listed only the new names, so this is now change 1a in E1.
  - The canvas still says Booster Dashboard (Booster page title and breadcrumbs) and Dashboard (Dealership Insights breadcrumb). This is E1's open question 2.
  - The learner drawer's AI Role Plays table changed more than the name: "No. of Times Attempted" became Attempts, "Last Completed On" became "Last Attempted On", and Last Activity was dropped from every chip. The slice didn't list these changes; they belong with TR4 when it is specified.
- **Why:** Step 4 in build order: E1 and TX1 are first, and AS1, TR1, TR2, G2.1, TR4, LP1 and F1 build on their names.
- **Snapshot:** yes, `canvas/project/`

## v6 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797179761-8a58
- **What:** B1 marked ready for dev and handed over as Jira RE-12843. The ticket links to the walkthrough (description and Web links); the story panel shows RE-12843 as a link back to the ticket (`jiraBase` in the adapter, new player version).
- **Why:** PM, 13 Dec: tickets and walkthroughs must link both ways so engineers can move between them.
- **Snapshot:** yes, `canvas/project/`

## v5 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797176418-76c8
- **What:** Stores missing from the group mapping now show Unmapped in the Group column, and Filters › Group offers Unmapped while any store is unmapped. B1's story updated: its blocking questions are answered, and the last step now says the KPI cards recalculate with filters (it said they didn't).
- **Why:** PM, 13 Dec: Group tab dropped; Hendrick provides the mapping; unmapped stores show as Unmapped; restricted users see only their groups; filters are dashboard-level.
- **Snapshot:** yes, `canvas/project/`

## v4 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797174478-f3b3
- **What:** Added the story layer (Layer 2): the story player, all 22 story files, a Stories launcher on the prototype, and the B1 walkthrough artboard on a new Stories page. Main.dc.html gained only the adapter (`window.PROTO`), script tags and a `story` prop; no screens changed. B1 specified: 5 steps, 10 scenarios, 0 missing targets in the check.
- **Why:** Step 4 of the process. Engineers open a story from its artboard: `#play-Story-B1`.
- **Snapshot:** yes, `canvas/project/`

## v3 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797174002-49b1
- **What:** Manage Data now matches production's locks, with Group locked too: only Enabled Users and RockED Score can be hidden. The auto-assign note on Review & Confirm always ends "until the due date".
- **Why:** PM, 13 Dec: people can't hide Group (B1); the due date is mandatory for every assignment (AS1, AS4). The canvas already required a due date; production doesn't.
- **Snapshot:** no

## v2 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797173419-aa08
- **What:** Review & Confirm in the assign drawer now states the auto-assign rule: on for people who join later and match the selection (until the due date, if there is one); for specific users, people who join later are not added. Two interim versions (1797173345-5817, 1797173370-8277) edited unused code and were reverted.
- **Why:** AS4 (C5, auto-assign) is in scope per the PM, and the canvas said the opposite. The PM asked only for the rule to be stated, not a new control.
- **Snapshot:** no

## Slice · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797168034-2ef3
- **What:** Sliced v1 against baseline prod-2026-12-13: 44 changes → 21 candidate stories (status design), 1 change waiting on the PM, 13 drift items, 1 rendering bug. See `slice-report.md`.
- **Why:** The design round has settled enough to break it into stories for spec and Jira.
- **Updated the same day with the PM's calls:** 45 changes → 22 stories (new AS4, auto-assign to learners who join later, not yet in the canvas). Settings stays as the A2 placeholder. Recurring assignments are on hold. Hendrick shows 8 dashboard columns, so that is a baseline fix, not drift.
- **Canvas changed:** no

## v1 · 13 Dec 2026 · canvas UCUHcKoc4d69BTx2mgZvT9 @ 1797168034-2ef3
- **What:** The requirement canvas moved into a RockED-owned canvas: an exact copy of Main.dc.html and canvas.json from Pen on Paper's canvas. No design changes.
- **Why:** The RockED AI use policy approves only RockED's Claude workspace, and the PM needs to own the canvas that engineers will open.
- **Snapshot:** no

## v0 · 13 Dec 2026 · canvas 1797164092-b642
- **What:** Recorded the requirement canvas as it stands. Snapshot: no (the canvas is edited from outside RockED's organization, so its files can only be read in parts).
- **Why:** Start of the prototype-as-spec record for this initiative.

## v24 · 14 Dec 2026 · canvas 1797232990-7612

- **AS2 dropped** (PM decision): Mark as Required already exists in production, so there is no story to build.
- Canvas brought to production parity: Specific Departments and Roles now has a Required column with a "Mark as required" checkbox per dealership and "Apply to all" when more than one dealership is selected.
- Removed the design-only Review & Confirm and summary lines about what is marked as required (production shows none).
- AS1 Out of scope now says Mark as Required is unchanged from production; RE-12850 updated. AS1 stays ready (scope unchanged; replay 6 steps / 11 scenarios, 0 issues).

## v25 · 14 Dec 2026 · canvas 1797233319-53e1

- **AS3 specified** (design): 6 steps, 14 scenarios, 9 rules, 9 acceptance criteria. PM calls: assignment already sends push and email (AS3 adds the off switch); reminders are separate from manual Nudge; default None; no editing reminders after assigning. One open question for engineering (reminder wording and send time), not blocking.
- Canvas: the due date reminder is off and disabled when the due date is 3 days away or less. New AS3 story artboard. Walkthrough presets take modifiers (+weekly, +monthly, +soon, +quiet, +near).

## v26 · 14 Dec 2026 · canvas 1797234341-685d

- **AS3 split into four stories** (PM): AS3 notify switch (S), AS3.1 scheduled reminders (S), AS3.2 due date reminders (S), AS3.3 daily reminder message, backend (M). All in design.
- Due date reminder is now **daily from 3 days before the due date until the due date**, and no longer disables itself when the date is near.
- Scheduled reminders go on the **first day of every week or month**, not counted from the assignment date.
- AS3.3: reminders are clubbed into one email and one push per learner per day. Assignment notifications, manual Nudge and inactivity nudges stay separate. Canvas: a note under Reminders on step 3.
- Open, not blocking: week start day (AS3.1), whether the due date itself gets a reminder (AS3.2), send time and time zone, item limit and wording (AS3.3).

## v27 · 14 Dec 2026 · canvas 1797235432-ebcb

- Review & Confirm now shows **Scheduled reminder** and **Due date reminder** side by side, so both appear when both are on (None / Off when not). Assigned Successfully lists both under Reminders.
- **Notifications renamed Assignment notification** (step 3, Review, Assigned Successfully), so it's clear learners are notified only when content is assigned. AS3's title is now "Choose whether learners get an assignment notification".
- Names aligned across stories: "Repeating reminder" is now **Scheduled reminder**, "Due-soon reminder" is now **Due date reminder**.
- AS1 wording updated to match (scope unchanged; RE-12850 text updated).

## v28 · 14 Dec 2026 · canvas 1797236852-5541

- **Story player floats over the prototype** instead of pushing it left: a rounded panel that moves to the corner hiding least of the highlight (sparing where it starts), with a minimise button. Targets can be a list of selectors, highlighted as one box.
- AS3, AS3.1, AS3.2: walkthrough and scenario highlights narrowed to the one summary item (Assignment notification, Scheduled reminder, Due date reminder). AS3.3 highlights the whole Reminders area.
- Assigned Successfully shows Scheduled reminder and Due date reminder as two separate rows, like Review & Confirm.
- All 10 story walkthroughs replayed: 0 issues.

## v29 · 14 Dec 2026 · canvas 1797237028-1f81

- AS3.1, AS3.2 and AS3.3 artboards renamed Story-AS3-1/2/3.dc.html, so the tickets' `#play-Story-AS3-1` links open them (artboard paths take letters, digits and '-' only). Story artboards are now generated by `tools/sync_story_artboards.py`.

## v30 · 14 Dec 2026 · canvas 1797246350-897f

- **AS3 ready** (RE-12890). **AS3.1 ready** (RE-12891): week starts on Monday (proposal accepted); title now "Send scheduled reminders every Monday or on the 1st of every month". **AS3.2 ready** (RE-12892): the due date itself gets a reminder, up to 4 (proposal accepted). All three in Groomed Items with walkthrough web links.
- **AS3.3 stays in design.** Its three open questions are the PM's and now block readiness. New dependency and blocking question: the daily reminder email and push templates, to design with marketing and design (PM to-do in INITIATIVE.md).
- Step 3 copy: "Weekly: every Monday. Monthly: the 1st of every month."; due date reminder "through the due date itself".
- Story player: **Accept proposal** button on open questions. It marks the proposal accepted in the panel and copies a line to paste into the chat; Claude then applies it. Copy all when several are accepted. Tab bar no longer squashes.
