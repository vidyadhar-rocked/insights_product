# Slice report: Hendrick Insights requests

Run 13 Dec 2026. Requirement prototype (RockED's copy, `NWKTKbBpwLuUgPp22VLeVy`) compared with baseline `prod-2026-12-07`.
The comparison covers what a user sees: screens, flows, components, labels and states. Code differences are only used to find them.

**Result:** 46 changes grouped into 18 candidate stories. 2 changes need your call. 0 changes are left without a story.

## Story IDs

A story keeps the Hendrick request ID when it is exactly one request (B1, G1, F1…). When a request was split, or no ID existed, the story gets a new ID: AS = assign, TR = Training, G2.n = parts of G2. The `covers` field in each story file maps it back to the request.

## Candidate stories, in suggested build order

| Story | What | Covers | Needs | Size |
|---|---|---|---|---|
| E1 | Rename Content Library → Training, Reports → Reports & Analytics | E1 | — | S |
| E2 | Journeys respect Partner and Category filters | E2 | — | S |
| **B1** | **View dealer performance by dealership group** *(fully specified in the pilot)* | B1 | — | M |
| G1 | Last Active column on a dealership's All Users | G1 | — | S |
| AS1 | Assign: due date options + Review & Confirm step | C1–C6 | — | M |
| AS2 | Assign: recurring assignments + auto-assign new learners | C1–C6, C5 | AS1 | M |
| AS3 | Assign: notify learners + reminders until complete | C1–C6, C3 | AS1 | M |
| AS4 | Assign: email a completion report | C1–C6 | AS1 | M |
| TR1 | Training › Content: track assigned content | Training | E1 | M |
| TR2 | Training › People: people-first view | Training | E1, AS1, G1 | L |
| TR3 | Assign content to selected people | Training | TR2, AS1, AS3, AS4 | M |
| TR4 | Learner's Assigned Training shows every assignment with due dates | Training | AS1 | S |
| F1 | Reports & Analytics › Content Analytics | F1 | B1, E1 | L |
| F3 | Content item stats page | F3 | F1 | L |
| F2 | Rooftop Content Consumption tab | F2 | F1 | S |
| G2.1 | Bookmark Folders: create and share | G2 | E1 | L |
| G2.2 | Bookmark Folders: engagement, edit, delete | G2 | G2.1 | M |
| G2.3 | Add to folder from Content Analytics | G2 | G2.1, F1, F3 | S |

Size is a first guess for grooming (S ≈ under 3 days, M ≈ a sprint, L ≈ more than a sprint, so it may need splitting again during spec).

## Dependencies worth knowing

- **AS1 is the hub.** Five stories need its due dates. Build it first among the assign work.
- **G2.1 does not depend on the new assign steps.** Folder sharing reuses Assign To and Select Dept/Role/User, which production already has. Only the folder-specific steps are new.
- **F1 needs B1**, because Content Analytics filters by group.
- **TR2 needs G1**, because the People tab reuses the Last Active definition.

## Change list by screen

**Shell**
1. Sidebar: Content Library → Training (E1)
2. Sidebar and page title: Reports → Reports & Analytics (E1)

**Dashboard › Dealer Performance Overview**

3. Left panel: third tab, Group (B1)
4. Group rows show store count + group health (B1)
5. Picking a group filters the table (B1)
6. Table: Group column, sortable, hideable (B1)
7. Filters: Group submenu (B1)

**Dealership Insights**

8. All Users: Last Active column, sortable, "Never" state (G1)
9. New tab: Content Consumption (F2)
10. User Completion Stats › Assigned Training: new columns Assigned By, Assigned On, Due Date (Overdue), Progress; covers all types; empty state (TR4)

**Training (was Content Library)**

11. Tabs: Content, People, Bookmark Folders (TR1)
12. Content rows: Assigned (n assignments), Completed, In Progress, Not Started (TR1)
13. Assigned by filter (TR1)
14. Search within current filters (TR1)
15. Only assignable types listed (TR1)
16. Journeys filtered by Partner and Category (E2)
17. People tab: one row per person with six measures (TR2)
18. People filters cascade Rooftop › Department › Role (TR2)
19. People selection mode → Assign (TR3)
20. Assign from People: Select Content step (TR3)
21. Bookmark Folders list with Learners, Started, Finished (G2.1)
22. Create folder, 4 steps (G2.1)
23. Learning path option (G2.1)
24. Optional learner notification, no due date (G2.1)
25. Folder sidecar: per-step completions, biggest drop (G2.2)
26. Phone preview of Bookmarks › From your manager (G2.2)
27. Edit and delete folder (G2.2)

**Assign drawer**

28. Three steps become five (AS1)
29. Due Date: Fixed date or Time from assignment (AS1)
30. Review & Confirm with learner estimate and warnings (AS1)
31. Repeat: One-time, Quarterly, Annually (AS2)
32. Cycle anchor: today or account creation date (AS2)
33. Auto-assign to new learners (AS2)
34. Notify learners toggle (AS3)
35. Reminders until complete, Super User only (AS3)
36. Email a completion report (AS4)
37. Report appears in Scheduled Reports (AS4)

**Reports & Analytics**

38. New default tab: Content Analytics (F1)
39. Filters: period, department, MAVP, group, rooftop, content type (F1)
40. KPIs vs previous period (F1)
41. Dual-axis chart (F1)
42. Top Content table (F1)
43. Item stats page (F3)
44. Bookmark button on Top Content rows (G2.3)
45. Add to Folder on item page (G2.3)
46. Schedule and Export buttons on Content Analytics (F1, see below)

## Needs your call

- **Change 46, Schedule and Export on Content Analytics.** Is this part of F1, or a separate story? It needs a new report type in Scheduled Reports, so I'd split it out if engineering sizes F1 as L.
- **C8 (unassign)** is agreed in principle but not in the prototype. It is not in this slice. Add it to the prototype first, then re-slice.

## Coverage check

Every change above maps to a story. Re-run this check after each design round. A change without a story means either an untracked decision or a missing story.
