# Baseline

A replica of production Insights (Hendrick - VP Dashboard), for measuring changes against. It never receives design changes. It only receives corrections that make it match production.

- **Current tag:** `prod-2026-12-07`
- **Captured from:** insights.rocked.us, a read-only walkthrough on 7 Dec 2026. The screen inventory is in the project note "insights-hendrick-vp-screen-inventory".
- **Data rule:** dealership names and aggregate numbers as in production. Learner and advisor names and per-person numbers are placeholders.
- **Known gaps:** admin-only sections (Config, Booster ops, RockED Data Analytics) are not replicated. Row ⋮ menu, Manage Config, View Users, View list targets, the Custom Date picker and the Group Leaderboard grid were not captured.
- **Only change since capture:** routes accept deep-link parameters after `?`, so links can open a screen in a set state. Nothing visible changed.
