# Baseline

A Claude Design canvas that replicates production Insights, Hendrick - VP Dashboard flavour. It receives no design changes, only corrections that make it match production.

- **Canvas:** [Insights baseline – production replica](https://claude.ai/artifact/5NPixtpJpBxnoLd3Mfwgdr), owned by Vidyadhar (RockED).
- **Version:** `prod-2026-12-13`, canvas version 1797183185-326d (13 Dec corrections: Hendrick's 8 columns and Manage Data; Content Completion from a second walk).
- **Synced:** 13 Dec 2026, from insights.rocked.us. Walked on the **RockED Internal** dashboard; the Hendrick - VP Dashboard is never used for walks.
- **Hendrick overrides applied on top of what was seen on RockED Internal:**
  - "MAVP" in place of "Countries" (left tab, column, filter);
  - the Dealerships table shows Hendrick's 8 columns, not RockED Internal's 19 (Manage Data seen on Hendrick - VP, read-only, 13 Dec 2026);
  - Hendrick dealership names and aggregates;
  - Hendrick's content partners.
- **Data rule:** dealership names and aggregate numbers as in production. Learner and advisor names and per-person numbers are placeholders.
- **What was compared:** `production-inventory-2026-12-13.md`.
- **How it's built:**
  - `tools/build_baseline.py` applies the corrections to the 7 Dec replica and produces `canvas/project/app/baseline-app.js`. Its 7 Dec source isn't in the repository.
  - `tools/patch_baseline_content_completion.py` then rebuilds Dealership Insights › Content Completion. Run it from the repository root.
  - `Main.dc.html` mounts the app inside the canvas.
  - The story-layer adapter (`window.PROTO`) is included.
- **Known gaps:**
  - Config and Booster ops (admin only).
  - The row ⋮ menu on employee rows.
  - The Course Identifier options in Upload Excel to Assign.
  - Preview Selection opens a dialog here; production expands it inline.
  - Booster detail pages weren't re-walked this time.
  - Content Completion › Challenge:
    - the challenge table's columns (Participated By, Average Points, Status) are inferred from production's code, because the walked dealership had no challenges;
    - Challenge Details (one card per quiz) and the quiz side panel are toasts, not replicated.
  - Content Completion chips come from the server per dashboard. Partner or OEM chips Hendrick may have aren't shown.
  - AI Exercises' exercise page and Latest Activity's View Details are toasts.
