# Insights product: design record

Prototypes here are the spec. Engineers read Jira tickets that link to a story walkthrough inside the requirement canvas. This repository records the decisions: baselines, what changed and why, the stories and their status. It is not production code.

The process is run with the `prototype-spec` skill. Start a session with "where are we on Insights?"

## Canvases

| What | Canvas | Owner |
|---|---|---|
| Baseline (production replica) | [Insights baseline – production replica](https://claude.ai/artifact/5NPixtpJpBxnoLd3Mfwgdr) · prod-2026-12-13 | Vidyadhar (RockED) |
| Hendrick Insights requests (requirement) | [Insights Prototype – Hendrick VP (left filter panel)](https://claude.ai/artifact/UCUHcKoc4d69BTx2mgZvT9) | Vidyadhar (RockED). Copied 13 Dec 2026 from Pen on Paper's canvas 6sM9GimjvjV5uvEjfuAJPK, which designers should stop editing |

## Layout

```
player/                    shared story player (Layer 2)
baseline/BASELINE.md       canvas link, version, sync date, known gaps
baseline/sync-log.md       one entry per production sync
initiatives/<name>/
  INITIATIVE.md            canvas, starting baseline version, requests, people
  changelog.md             every saved version: what, why, canvas version id
  slice-report.md          changes → stories → dependencies → coverage
  stories/<ID>.js          one story each; manifest.js lists them in build order
```

## Story status

`design` → `ready` (ready for dev) → `shipped`

- Sprint state lives in Jira.
- A ready story that changes goes back to design.
- A shipped story can list deviations.

## The cycle

1. Sync baseline after each release.
2. Save versions with their reasons.
3. Slice changes into stories.
4. Specify each story and hand it over to Jira.

## History

The branch `pilot-2026-12-13` holds the first pilot: the story player, the B1 format and the slice method. It was built on an older HTML copy of the prototype, so its slice doesn't apply to the real requirement canvas.
