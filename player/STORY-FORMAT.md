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

- `index.html#overview?story=B1&step=2` opens step 3 of B1.
- `index.html#overview?story=B1&scenario=unmapped` opens a scenario.

Jira tickets link to these.
