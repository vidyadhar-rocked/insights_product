# Prototype-as-spec: learnings from the 14 Dec 2026 session

Session: Hendrick Insights, stories AS1 through F1.1 (14 stories specified or changed, 12 tickets created or updated). This note lists what the `prototype-spec` skill missed, what it cost, and the fix proposed for each.

## What went wrong or needed manual work

| # | What happened | Cost | Proposed fix |
|---|---|---|---|
| 1 | **No visual check on this canvas.** The preview tool refuses canvases that outside designers edit, so no walkthrough was played. My code tests checked the data, not what the drawer can draw. TR3's Select Content shipped empty twice: first a nested block the template can't render, then a float inside a flex column. | Two rounds with the PM finding it in the live prototype | A `vm_check` script that runs every step and scenario state in Node and checks each block against the kinds the template can render. For new layouts, a static mock rendered with Main's CSS (this caught the second bug). Say "not checked visually" in the changelog whenever the walkthrough wasn't played. |
| 2 | **Other stories' work shows on the same screen.** The TR2.1 walkthrough opened TR4's redesigned panel while the text said "production's panel". TR1's screen showed Assigned by and Learning Paths, which belonged elsewhere. | One story rewritten, then merged | An ownership pass at the start of each story: list every visible element on the screens it touches and tag each one as production, this story, another story (by ID) or nobody's. Name other stories' elements in the description, and flag the ones nobody owns. |
| 3 | **Drift from production was found one story at a time.** Examples: the profile card had lost streaks and stars; Challenge had been renamed Quizzes; the toolbar, Last Activity and Collection columns, Period options and the Schedule Report drawer were all missing or old. | About six extra rounds of questions and fixes | The same element list, compared with `baseline/production-inventory`. Also check the slice report's drift list whenever a story touches a screen on it. |
| 4 | **Decisions that span stories were re-applied by hand.** Learning Paths as "coming soon" (TR1, TR3, TR4, F1, G2.3), Select All covering only the visible page (TR1, TR2, TR3, G2.2), Challenge keeping its name (TX1, TR4, F1), shared bookmarks. | Risk of inconsistency; caught only because I remembered them | A decisions register in `INITIATIVE.md`: one line per cross-story rule, with its date and the stories it covers. Spec step 1 reads it, and new rules are added as they're decided. |
| 5 | **Accepted proposals stayed under Questions.** The PM wants them moved into the story. The Accept proposal button marks a question resolved but keeps it in the list. | 38 questions moved by hand across 10 stories | Story format: `questions` holds only open ones. Answered ones move to `why` as dated decisions, and their substance goes into `description` and `rules`. The Accepting proposals procedure does this move. |
| 6 | **Dropping, merging or splitting a story left stale references.** AS4 was still named in AS1 and AS3–AS3.2; G2.1 and TR1.1 in TR1 and its ticket; TR2.1 in TR2. | Several ticket edits and comments found late | A reference sweep after any scope change: search every story file and the slice report for the ID, update them, and comment on any affected ticket. Make clear that reference-only edits don't send a ready story back to design. The skill currently says any change does. |
| 7 | **Story shape kept changing during spec.** AS4 was dropped (production already does it). TR1.1 was dropped (not worth the complexity). TR2.1 was split, then merged into TR4. G2.1 merged into G2.2. E2 was cut to "disable the filters". TR4 stopped depending on LP1. F3 moved to Q2. | Rework of story files, artboards and tickets | Slice rules: (a) a story whose result can't be seen without another ships with it; (b) don't depend on an unreleased story, show it as "coming soon"; (c) for design additions nobody requested, ask "is this worth it?" before specifying. |
| 8 | **Jira handover is manual and repetitive.** `jira_description.js` prints dependencies without ticket keys, so I patched them by hand every time. Create, web link, key into the file, publish and commit: about seven steps, repeated 12 times. | Time, and room for error | Make `jira_description.js` resolve dependency keys from the other story files. Add a short handover checklist, or a script that prints the summary, labels, sprint and link title. |
| 9 | **Unexpected versions between my publishes.** Each time this was the canvas type updating its own files, but each time I had to compare file hashes to be sure nothing was overwritten. | Extra checks each time | A documented post-publish check: if `appliedOver` isn't the base version, compare the project files with the record. Changes only to the type's own files are harmless. |
| 10 | **Coding in the canvas.** New `ca*` helpers collided with existing Content Analytics code. Positional selectors were fragile. | One rename; selector fixes | Prefix new helpers per feature and search for the names before adding them. Give every walkthrough target a class, rather than relying on `nth-child`. |
| 11 | **No warning when the canvas changes under the story layer.** This is the PM's earlier question; the PM chose to save manually for now. | — (deferred) | Backlog: per-story fingerprints of the code each story depends on, and expected text in walkthrough steps, so drift fails a check. |

## What worked well

- Asking the blocking questions in one round before writing anything. Every story followed this, and answers were quick.
- Searching production's JavaScript bundle for labels such as "Overdue", "Custom Assignment" and "Bookmark" settled "is this in production?" in seconds, without clicking anything.
- Writing "not checked visually" in the changelog and in replies made the gap visible to the PM.
- Running the review gate (`rocked-prd-review`) on TR1 caught the role-access question.

## Decisions register (to seed `INITIATIVE.md`)

- Learning Paths shows as "coming soon" (greyed out, tooltip, no count) everywhere until LP1 ships.
- Select All ticks only the rows visible on the current page (production behaviour).
- Challenge keeps its name; AI Exercises is AI Role Plays (TX1).
- Bookmarks and tags are shared on the dashboard; anyone can remove one, after a confirmation.
- Assigned counts are per item, with the latest assignment winning; Overdue means not completed and past the due date.
- People who join later get role and department assignments (as production does), but not Specific Users or assignments made from People.
- Due date is required for every assignment.
- F3 (item stats) is on hold for Q2. Top content rows aren't clickable until then.
