# Baseline

A Claude Design canvas that replicates production Insights (Hendrick - VP Dashboard). It receives no design changes, only corrections that make it match production.

- **Status:** not built yet. The HTML replica from 7 Dec 2026 (on branch `pilot-2026-12-13`) is incomplete and is not the baseline.
- **First job:** run the baseline sync (prototype-spec step 1) against insights.rocked.us. Add the story-layer adapter while building it, so requirement canvases copied from it inherit it.
- **Screen inventory to start from:** the Claude project note `claude/insights-hendrick-vp-screen-inventory.md` (7 Dec 2026). Its known gaps: admin-only sections, row ⋮ menu, Manage Config, View Users, View list targets, Custom Date picker, Group Leaderboard grid.
- **Data rule:** dealership names and aggregate numbers as in production. Learner and advisor names and per-person numbers are placeholders.
