# Baseline sync log

## 13 Dec 2026 · prod-2026-12-13 · correction 2 (canvas 1797183185-326d)
- **Dealership Insights › Content Completion**, walked on RockED Internal › RockED Commercial Team at the PM's request, read-only (only chips were opened). The 7 Dec replica and the first walk had this tab wrong:
  - **Chips:** a scroll arrow, then chips with a coloured icon, the name and an info icon. The server sends the chip list for each dashboard, and partner or OEM content can add its own chips.
  - **Challenge:** a tree "Challenge Name/Quiz Name". Each challenge holds several quizzes. A challenge name opens a Challenge Details page (one card per quiz: Live or Yet To Start, Publish Date, No. of Questions, Total Time, users completed). A quiz opens a side panel; a quiz that hasn't started shows "Quiz is yet to start". It has an extra Status filter, and Email Report has a menu caret.
  - **AI Exercises:** the tree "Category Name/Exercise Name (n)" with Completed by and Avg. Score. Exercise names link to an exercise page. A **Latest Activity** panel on the right shows cards ("<name> completed <exercise>", Score, a Fail badge, View Details).
  - **Topic of the Month:** a table "Topic Name/Journey Name (n)" with Start Date, End Date, Completed, In Progress and Not Started. Each topic expands into its steps.
  - **Assigned Training:** a segmented control (Journeys, Collections, Certifications, AI Exercises), Search, Filters and Email Report.
- **Built with:** `tools/patch_baseline_content_completion.py`. People are placeholders, and content names avoid partner content.

## 13 Dec 2026 · prod-2026-12-13 · correction (canvas 1797173529-16f5)
- **Dealer Performance Overview on Hendrick - VP:** 8 columns, not the 19 seen on RockED Internal: Dealership Name, MAVP, Field Rep, Enabled Users, Active Users, Active Users %, Learning Units, RockED Score.
- **Manage Data on Hendrick - VP:** Select All plus the 8 columns. Dealership Name, MAVP, Field Rep, Active Users, Active Users % and Learning Units are greyed and can't be hidden. Only Enabled Users and RockED Score can be switched off, so Select All toggles only those two.
- **How it was seen:** with the PM's permission, switched to Hendrick - VP, opened Manage Data, pressed Cancel and switched back to RockED Internal. Nothing was saved.

## 13 Dec 2026 · prod-2026-12-13
Rebuilt the baseline as a Claude Design canvas from a production walk. The 7 Dec HTML replica was incomplete. Corrections:
- **Dealer Performance Overview:**
  - 19 columns (added Guides Watched, Capstones Watched, Stories Watched, Activity Score, Consistency Score, Management Score, Total Learning Time, Health, Quizzes Completed, AI Exercises Completed, Exams Completed);
  - info icons on "ALL …" and the Dealerships tab;
  - "+ Custom Date" opens the Select Date Range dialog.
- **Schedule Report drawer:**
  - weekly days or monthly options (1st, 15th, last day, 2nd Monday);
  - start and end date;
  - send time (EST, 30-minute steps);
  - recipients;
  - PDF / Excel;
  - "Schedule Report" stays disabled until the form is valid.
- **Dealership Insights:**
  - Filters (Departments & Roles, Period).
  - Zero Activity: Last Seen dates; push and app version per platform; Nudge (sends at once) with "Nudged for today" and "Last nudged …"; Nudge All with a confirmation dialog.
  - Email Report sends at once, with a toast.
  - Content Completion chips with info icons; Search on Assigned Training.
  - OTP dialog gains "Last Updated At".
  - 6-character invite codes.
- **User Completion Stats:**
  - View More / View Less (App Version, Push Notifications, Last Activity, Last Seen);
  - pencil menu (Disable User, Change Role);
  - Enrolled and Completed statuses;
  - Assigned Training sub-chips with an empty state.
- **Content Library:**
  - Completion Stats cards show "Assigned" and a due date;
  - Filters: Countries, Dealerships, Departments & Roles, Completion Date, Assignment Status, Due Date;
  - Upload Excel to Assign drawer (User Identifier: Email / External ID; Course Identifier).
- **Assign sidecar:**
  - departments start empty;
  - opening Roles first warns "Please select a department first";
  - **the due date is optional**.
- **Reports:**
  - One Time Exports table (Report Name, Report file, Period, Generated On, Resend) with Search and Filters (Period, Category, Generated On, File Type);
  - Scheduled Reports type icons, "Available after first run", Sent History greyed before a first run.
- **Toasts:** white card at top centre, with a green ✓ or a red !.
- **Booster aggregates:** as of 13 Dec.
- **Side effects of the walk** (RockED Internal only): one single-user Nudge and one Email Report.
