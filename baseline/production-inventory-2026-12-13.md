# Production inventory: insights.rocked.us, 13 Dec 2026

Walked on the RockED Internal dashboard (read-only use of the Hendrick - VP Dashboard is not allowed). People's names are not recorded.
Hendrick overrides (from the PM): "Countries" → "MAVP"; group features apply only to accounts with groups.

## Shell
- Header: page title + info icon; global search "Search across users, content, dealerships..."; "Dashboard for:" select; "Refresh Data" link + "Last Refresh: <Mon D>, <h:mmAM/PM>".
- Sidebar icons: Dashboard, Booster (chart), Content Library (books), Reports (doc); bottom: Config (gear), Analytics (trend), Help (?), Logout.

## Dealer Performance Overview (/summary/<dashboard id>)
- Toolbar: Filters button with count badge (1 = Period); Export Data ▾ on the right.
- Filters flyout: "Filter by" + Reset; Select Countries ▸ (Select All, list, Reset/Apply); Field Representatives ▸ (Select All, list, Reset/Apply); Period ▸ (badge 1): This Week, Last Week, This Month (MTD), Last Month, This Quarter, Last Quarter, YTD, Last 30 days, + Custom Date; Health ▸ (Select All, Below Average, Average, Good, Reset/Apply).
- + Custom Date → modal "Select Date Range" (✕): from/to date fields, month and year selects, prev/next arrows, month grid with future days disabled, Clear / Apply.
- KPI cards (4): Onboarded Dealerships (✓ + health badge), Active Users (✓ + health badge), Total Learning Units (✓), Total Learning Time. Each has an icon tile on the right.
- Left panel: tab row with ‹ › scroll arrows: "Countries" | "Field Representatives". List: "ALL Countries" (info icon) + health badge, then each country + badge.
- Right panel: tab "Dealerships" (info icon); Search; "Manage Data (19 columns)" ▾.
- Table (19 columns, horizontally scrolling): Dealership Name, Countries, Field Rep, Enabled Users, Active Users, Active Users %, Guides Watched, Capstones Watched, Stories Watched, Learning Units, Activity Score, Consistency Score, Management Score, RockED Score, Total Learning Time, Health, Quizzes Completed, AI Exercises Completed, Exams Completed.
  - Row has a coloured left edge (red = below average, green = good).
  - Field Rep may show a link "2 Field Representatives".
  - Footer "1–5 of 5" with prev/next.
- Manage Data menu: Select All + a checkbox for each of the 19 columns, Cancel / Save.
- Field Representatives tab: list "ALL Field Reps" (info icon) + health, then each rep + health badge.
- "N Field Representatives" in the Field Rep column: click shows a dark tooltip with a numbered list of names.
- Formats: Total Learning Time in hours with 1 decimal; Health column shows the health label; RockED Score can exceed 100.
- Export Data ▾: radio list Dealer Engagement Report, User Activity Report; caption CONTENT COMPLETION REPORTS: Assigned Training Completion, All Content Completion; footer "Schedule Report" link + "Export" button.
- Schedule Report → right drawer "Schedule <Report name>" (✕):
  - Select Frequency: two cards, Every Week ("Choose a day of the week") / Every Month ("Choose a day or occurence").
  - Weekly: "Every Week On" Mon–Sun checkboxes (multi). Monthly: "Every Month On" checkboxes: 1st of every month, 15th of every month, Last day of the month, 2nd Monday of every month.
  - Select Time Period: Start Date (defaults today) / End Date (optional), date pickers.
  - Send at EST: time select in 30-minute steps.
  - Recipients: "Select Users" multi-select (search, Select All, checkbox list, Reset/Apply).
  - Select Report Type: PDF / Excel checkboxes.
  - Footer Cancel / Schedule Report (disabled until valid).

## Dealership Insights (/dashboard/dealership)
- Header: breadcrumb "Dashboard > Dealership Insights"; back button; dealership name; "Dealership ID: <n>  Source: <SOURCE>  View OTP  Invite Code".
- Card "Insights" with tabs: Learning Activity · Zero Activity · Content Completion · Leaderboard · All Users · Rewards. Toolbar: Filters (badge) left, Email Report right.
- Filters: "Filter by" + Reset; Departments & Roles ▸ (Departments: Select All, Sales, Service & Parts, F&I / CNAC, Leadership/Corporate; Roles: Select All + roles of the chosen departments; Reset/Apply); Period ▸ (same list as overview, + Custom Date).
- Email Report: sends at once (no dialog) → toast "Report Emailed Successfully" (green check, ✕), top centre.
- Learning Activity: Employee Name (n) [name link + email, ⋮ menu] · Role · Learning Days · Current Streak (Days) · Learning Units ↓ · Journey Completed. Footer "1–12 of 12".
- Zero Activity: Employee Name (n) · Role · Inactivity ↓ ("401 days" + "Last Seen 06 August, 2026 |") · Push Notifications (Android and Apple icons, each "On"/"Off") · App Version (one per platform, e.g. 4.29.0 / 4.40.0) · Action, with header link "Nudge All".
  - Row action: "Nudge" link (hand icon) + "Last nudged 08 Oct, 2026 | 3:16 AM". Clicking Nudge sends at once → toast "User has been nudged successfully."; row shows "Nudged for today" (grey, disabled) + "Last nudged <today> | <time>".
  - Nudge All → dialog "Confirm Nudge All": "You are about to nudge all inactive users. This action will send a notification and an email to all the inactive users." Cancel / Confirm.
- Content Completion: chip row with icons and info icons, scrollable (‹ ›): Challenge · AI Exercises · Topic of the Month · Assigned Training.
  - Challenge / Topic of the Month: empty state (folder icon) "No content found."
  - AI Exercises: expandable tree, "Category Name/Exercise Name (6) · Completed by · Avg. Score".
  - Assigned Training: segmented Journeys · Collections · Certifications · AI Exercises, Search, Filters, Email Report; empty "No content found."
- Leaderboard: Employee Name (n) · Role · Rank · Stars.
- All Users: Employee Name (n) · Role · Push Notifications · App Version.
- Rewards: three tables: [Employee Name · Role · Current Streak (Days)], [Employee Name · Role · Guide Badge Name · Guides Completed], [Employee Name · Role · Story Badge Name · Stories Completed].
- View OTP → dialog "OTP Details": Email · Login OTP (masked ******) · OTP Type (App) · Login OTP Expiry · Last Updated At.
- Invite Code → dialog "Invite Code" (✕): "Dealership invite code", "Share this invite code for users onboarding with personal email", 6-character code + "Copy Code".
- Employee name → right drawer "User Completion Stats" (✕):
  - Profile card: initials avatar, name, "Enabled" chip, pencil (menu: Disable User, Change Role ▸), email, "<Role> at <Dealership>".
  - Stats: 🔥 Current Streak, 🚀 Highest Streak, ⭐ Lifetime Stars, "View More" (expands App Version, Push Notifications, Last Activity, Last Seen; link becomes "View Less").
  - "Content Completion": Search; chips Certification (n) · Collection (n) · Journey (n) · AI Exercises (n) · Challenge (n) · Assigned Training (n); Filters; Email Report.
  - Certification: Code · Certification Name · Completion Status · Exam Score ("-/100" link) · Completed On · Last Activity (sortable headers).
  - Collection: Collection Name · Collection Status · Pre-Assessment Status · Pre-Assessment Score · Exam Status · Exam Score · Completion Date · Last Activity.
  - Journey: Journey Name · Completion Status · Completion Date · Last Activity.
  - AI Exercises: AI Exercise Name · Completion Status · Highest Score · No. of Times Attempted · Last Completed On · Last Activity.
  - Challenge: Challenge Name · Completion Status · Points · Time Taken · Completion Date · Last Activity.
  - Assigned Training: sub-chips Certification (n) · Collection (n) · Journey (n) · AI Exercise (n). Empty: "No completion data for this view. Try another tab, search, or filters." Filters: Completion Date, Due Date.
  - Status pills seen: In Progress, Not Started, Enrolled, Completed, Not Taken.
  - Footer: "Rows per page: 20 ▾", "1–20 of n", prev/next.

## Booster Dashboard (/booster-dashboard)
- Opened by itself on Hendrick - VP Dashboard (the only dashboard with Booster programs); nothing was clicked. Same structure as the 7 Dec inventory.
- Current aggregates: RockED Booster (13 Nov – 12 Dec, 2026; 119 Enabled Dealerships; 72 Mapped Users): Onboarded 5/119, Products Showed Growth 5/7, Active Users 8/72, Zero Usage 5/5 (View list), Sync Enabled 5/5, Sync Fail 0 (View list), Lagging 5 (View list).
- Audi Booster (This Month ▾; 24 Mapped Users): Onboarded 2/119, Growth 2/11, Active Users 3/24, Zero Usage 1/2, Parts Data Synced 2/2, CSI Data Synced 0/2, Data Sync Issues 2/2 (View list).
- VW Booster (0 Mapped Users): Onboarded 0/119, Growth 0/13 (red), Active 0/0, Zero Usage 0/0; "View Details >" greyed out.
- Detail pages (RockED Booster, Product, Dealership) not re-walked: the requirement prototype doesn't change them.

## Content Library (/content/<dashboard id>)
- Pill rows: Content Type (Certifications, Collections, Journeys, AI Exercises); Select Partners (logo + name pills, scrollable ‹ ›; partners depend on the dashboard); Select Categories (Sales, Service & Parts, F&I / CNAC, Leadership/Corporate).
- Search "Search <type>"; "Upload Excel to Assign"; "Assign Content" (primary). Table header "<Type> Name"; row: thumbnail, name, "<Type> ID: n • 4.79 Rating", links Overview | Completion Stats. Loading skeleton rows. Footer pagination.
- Overview drawer "<Type> Overview": name, "ID: n" chip, ★ rating; tabs Overview | Completion Stats.
  - Overview: Code, Overview text, Departments, Skill Level, Duration, Issuer Name.
  - Includes: "6 Journeys" list with ratings; Exam (24 Questions • 30 Mins).
  - Footer: Cancel / Assign.
- Completion Stats:
  - Toolbar: Filters (badge), Sort by, Email Report.
  - Segmented counts: Completed / In Progress / Not Started. An empty segment shows "No users found."
  - In Progress and Not Started show "Nudge All" at the top right of the list.
  - Card: initials avatar, name, "Assigned" chip, "Due <D Month, YYYY>", role, "at <dealership>", "Completion 14.3%" box, "Nudge" button.
  - Filters: Countries ▸, Dealerships ▸, Departments & Roles ▸, Completion Date ▸ (badge 1), Assignment Status ▸, Due Date ▸.
    - Completion Date: This Week … Last 6 Months, Last 12 Months, Year To Date (YTD), + Custom Date.
    - Assignment Status: All Users / Assigned Users / Not Assigned Users.
    - Due Date: This Week … Last 6 Months, + Custom Date.
- Assign sidecar (from the drawer's Assign or from Assign Content): title "Assign", sub "1 Certification"; stepper 01 Assign To · 02 Select Dept/Role/User · 03 Due Date.
  - Step 1 "Select Dealerships": Search, Select Countries, Select Field Rep; tabs Accessible Dealerships (n) | Non-Accessible Dealerships (n); grey bar with Select All checkbox + note + "0 of n Selected". Card: name, Dealership Id, "<n> employees", "Enabled" (green).
  - Step 2 "Assign To:" radios Specific Departments and Roles | Specific Users | Partner Job Roles.
    - "Select Departments and Roles" + "Search dealership". Grid: Dealerships (n) | Departments | Roles.
    - Department starts EMPTY. Opening Role before choosing a department → red toast "Please select a department first".
    - Department list: Select All, Sales, Service & Parts, F&I / CNAC, Leadership/Corporate (count badge once chosen). Role list: Select All + the chosen departments' roles.
  - Step 3 "Due Date": a single YYYY-MM-DD field with a calendar icon. **Assign is enabled with no date, so the due date is optional.**
  - Footer: "Preview Selection" link + summary ("1 Certification · 1 dealership"), which expands inline to show the content card and dealership cards; Back / Cancel / Next or Assign.
- Upload Excel to Assign → right drawer "Assign": User Identifier* (Email | External ID), Course Identifier* (select); Cancel / Assign (disabled until valid).

## Reports (/reports)
- Going straight to /reports or /booster-dashboard selects the first dashboard (Hendrick - VP Dashboard); switch back to RockED Internal before anything else.
- Header: "Reports", Dashboard for, Refresh Data + Last Refresh. Tabs: One Time Exports | Scheduled Reports.
- One Time Exports:
  - Toolbar: "Search Report" + Filters.
  - Table: Report Name (type icon + name) · Report (green xlsx / red pdf file icon + underlined file link, e.g. "Content_Consumption_<id>.xlsx") · Period ("2026-12-01 - 2026-12-08") · Generated On ↓ ("Dec 08, 2026 | 10:19 AM") · Action ("Resend").
  - Footer: "Rows per page: 10 ▾", "1–1 of 1".
  - Filters: Period ▸ (month and year picker), Category ▸ (Select All, Dealer Engagement, User Activity, Assigned Training, Content Completion; Reset/Apply), Generated On ▸ (This Week, Last Week, This Month, Last Month, This Quarter, Last Quarter, + Custom Date), File Type ▸ (Select All, PDF, Excel).
- Scheduled Reports: Search Report; table Report Name (icon by type: bars = Dealer Engagement, person = User Activity) · Report (file links; "Available after first run" in grey before a first run) · Schedule ("Every Monday at 07:00 PM", "1st of every month at 12:00 AM") · Recipients (people icon + count) · Next Run ↑ ("Dec 14, 2026 | 07:00 PM" or "-") · Status (toggle) · Action (Sent History | Edit; Sent History greyed when nothing has been sent).
- Edit → drawer "Edit Schedule", same form as Schedule Report with values filled ("1 user selected"); footer Cancel / Schedule Report.

## Not walked
Config, Booster ops (admin only); global search and CoPilot (unchanged per the 7 Dec inventory); the row ⋮ menu on employee rows (didn't open).

## Side effects during the walk (RockED Internal only)
- One single-user Nudge sent to an internal test account (a row Nudge sends with no confirmation).
- One Email Report sent from Dealership Insights (sends to the signed-in user with no confirmation).

## Addendum: KPI definitions (seen 13 Dec 2026, second walk, RockED Internal)
- Each KPI label has a small check-circle icon. Clicking it opens a popover with a title and a ✕:
  - **Onboarded Dealerships:** "What are Onboarded Dealerships?" A dealership counts as onboarded if at least one of its users has created a RockED account. Production's text has typos.
  - **Active Users:** "Active Users Explained". The number of users who used RockED in the selected period, compared with the total enabled users across all dealerships.
  - **Total Learning Units:** its icon opens "What is total Learning Time?": the total time all users spent on RockED content in the selected period. This looks like a production bug.
  - **Total Learning Time:** no icon.
- The info icon next to the page title opens RockED CoPilot with a 20-second "RockED Insights" intro video. It does not open a definitions list.
- Production's code also has a "Terminology" panel with glossary definitions:
  - Active Users: completed at least one learning unit.
  - % Active.
  - Enabled Users.
  - RockED Score: a weighted average of Activity, Consistency and Management, out of 300.
  - Learning Units: guides, stories and capstones watched.
  - Learning Time.
  - LU per active user.
  - Guide, Journey, Capstones.
- The baseline shows the icons but not the popovers (known gap).

## Addendum: assign drawer (seen 14 Dec 2026, RockED Internal, read-only, nothing assigned)
- **Preview Selection:** a panel docked above the buttons, with no dimming.
  - **Header:** "Preview Selection" (purple, 14px, weight 500), then the summary ("1 Certification · 2 dealerships") and a ✕.
  - **Then:** "1 Certification" as a heading, and a content card with a thumbnail, the name, "Certification ID: 45 • 4.79 Rating" and a ⋮ menu.
  - **Then:** "2 Dealerships" as a heading, and dealership cards with the name, "Dealership Id: n", "n employees" and "Enabled" in green.
  - **Across steps:** it stays open on step 2. No department or role chips were seen.
- **Step 2:** after a department is picked, an "Apply to all" link appears under that dealership's Department picker.
