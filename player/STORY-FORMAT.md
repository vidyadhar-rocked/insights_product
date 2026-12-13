# Story file format

One file per story: `stories/<id>.js`, listed in `stories/manifest.js`. Each file calls `STORY({...})`.
`initiatives/hendrick-insights/stories/B1.js` is a complete example.

| Field | What it holds |
|---|---|
| `id`, `title` | Story ID and plain title |
| `status` | `design`, `ready` or `shipped` |
| `covers` | Request IDs it delivers, with short names: `"B1 (dealership groups)"` |
| `summary` | As a… I want… so that… |
| `depends` | Story IDs that must ship first |
| `changes` | (candidates only) the changes from the slice that this story takes |
| `steps` | The walkthrough. Each step: `title`, `body`, optional `route`, `state`, `click` (selectors clicked in order), `target` (selector to spotlight) |
| `scenarios` | Each: `id`, `name`, `kind` (happy, alternative, edge, empty, error, role, config), `decision` (designed, rule, open), `note`, plus the same `route` / `state` / `click` / `target` as a step, and optional `setup` (a named data setup in `app/adapter.js`) |
| `rules` | Business rules and calculations, one per line |
| `acceptance` | `{given, when, then}` |
| `questions` | `{q, owner, blocks, proposal, resolved}`. Blocking questions keep the story in design. |
| `why` | Where the request came from: `{date, source, note}` |
| `history` | Versions of this story: `{version, date, change, why}` |

## Targets

Prefer a selector that won't change when the screen is restyled: `data-v`, `data-act`, ids, or a `data-ui` attribute added for the purpose. The check script fails if a target is missing, so a redesign that breaks a walkthrough is caught before handover.

## Deep links

A claude.ai artifact link only passes a plain `#name` into the page, so deep links are hash names:

- `#story-b1` opens B1 at its first step.
- `#story-b1--step-3` opens step 3.
- `#story-b1--unmapped` opens a scenario.
- `#story-g2-1` opens G2.1. Story IDs are lower-cased, and anything other than a letter or digit becomes `-`.

Jira tickets link to `<artifact URL>#story-…`.
