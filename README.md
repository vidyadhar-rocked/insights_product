# Insights prototypes

The design record for RockED Insights. Prototypes here are the spec: engineering reads Jira tickets that link into them. Nothing here is production code.

## Layout

```
baseline/                  what production looks like today. Changed ONLY by a production sync.
initiatives/<name>/        one requirement prototype per initiative, started from a baseline tag
  index.html               opens Layer 1 (the full design). Add #<route>?story=<id> for Layer 2.
  app/                     Layer 1: styles, one script per screen area, adapter.js
  stories/                 Layer 2 content: one file per story + manifest.js (build order)
  player/                  copy of the shared story player
  INITIATIVE.md            which baseline it started from, who is involved
  changelog.md             every saved version: what changed and why
  slice-report.md          latest change list → stories → dependencies → coverage
player/                    the shared story player (master copy)
tools/                     split, check and sync scripts
```

## Story status

`design` → `ready` (ready for dev) → `shipped`

- **Ready** means it can be built, whether or not it's in a sprint yet. Sprint state lives in Jira.
- A story can't be marked ready while a blocking question is open. The check script enforces this.
- If a ready story changes, it goes back to `design`, and its Jira ticket is updated when it's ready again.
- `shipped` can carry a `deviations` list: what engineering built differently, and whether it's accepted or filed as a bug.
- To drop a story, remove its change from the prototype and delete the story file. Otherwise the coverage check will flag the change.

## The cycle

1. **Sync baseline.** After a release, Claude walks production in the browser and updates `baseline/`, then tags it `prod-YYYY-MM-DD`. Learner and advisor names stay placeholders (AI use policy).
2. **Start an initiative.** Copy `baseline/` at a tag into `initiatives/<name>/` and record the tag in INITIATIVE.md.
3. **Explore.** Design with stakeholders in any order. Every save gets a changelog entry: what changed and why.
4. **Slice.** Claude lists every change a user would notice, groups them into stories, maps dependencies and checks coverage (`slice-report.md`). You merge, split and rename.
5. **Specify.** For each story: walkthrough steps, scenarios (happy, alternative, edge, empty, error, role, config), rules, acceptance criteria, open questions. Each scenario is either designed (a playable state), a rule, or an open question.
6. **Hand over.** A ready story becomes a Jira ticket generated from its story file, with a deep link to its walkthrough.
7. **Ship and reconcile.** Sync the baseline again, then re-slice. Shipped stories drop out. Deviations are listed. Deferred stories carry on against the new baseline.

## Checking a prototype

```
python3 -I tools/check_prototype.py initiatives/<name> --stories
```

This opens every route and plays every walkthrough step and scenario. It reports errors, missing targets, missing data setups, and ready stories that still have open questions.
