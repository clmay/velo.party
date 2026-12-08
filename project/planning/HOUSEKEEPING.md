# Housekeeping

Work that isn't product behaviour. It never goes in SPEC.md or the feature files, and it doesn't get a version bump of its own. Product work lives in `epics/` (see PROCESS.md, "Three tracks").

Same statuses and sizes as stories. IDs: **ENG-nn** (the prototype's code and files), **OPS-nn** (planning, docs, releases, source control).

## Engineering (ENG)
Tech debt and tooling in the prototype. Nobody using the app would notice these.

### ENG-01 · Remove dead Dashboard code
Chore · Ready · Later · S
`manage` view, `manageTab`, `crewsDash`, dash scopes, `openManage`, and the `afterBack()` fallback to "manage". Do it together with VP-412 (where Delete lands). *(was VP-1507)*

### ENG-02 · Production geocoder [Proto]
Chore · Ready · Later · S
Public Nominatim allows ~1 request/s and discourages type-ahead. Needed before 1.0, not before. *(was VP-1207)*

### ENG-03 · Old seed migrations
Chore · Idea · Later · S
`velo.mine` migrations v1–v8 add crews and rides that v9 then removes. Collapse them into one "anything older than v9 → v9" step.

## Project (OPS)
Planning, docs and release admin.

### OPS-09 · Split prototype and project folders
Chore · Done · S
Moved code, data and assets to `app/`, everything else to `project/`; stripped spec/tag references from code comments (D-016).

### OPS-01 · Unnumbered feature files
Chore · Done · S *(was VP-1503)*

### OPS-02 · Planning structure
Chore · Done · M
`planning/` with process, backlog, epics, decisions, roadmap, housekeeping, checklists; TODO.md retired.

### OPS-03 · First tagged release to GitHub
Chore · Needs review · Now · S
Owner downloads the project and commits it to `clmay/velo.party` as `v0.10.0`. Nothing to do here after that except tick it off.

### OPS-04 · Refresh github.md
Chore · Ready · Next · S
Its "Last sync" and screen map predate the Dashboard retirement and the planning setup. Refresh the next time we read from the repo (e.g. VP-1601, the News review).

### OPS-06 · Handoff package for production
Chore · Done · M
`HANDOFF.md` (what's a reference vs. requirements, where to look, non-negotiables, working split), `design-tokens.json`, a two-audience note atop CLAUDE.md. Keep HANDOFF.md current at every release (see CHECKLISTS.md, Release).

### OPS-08 · Screenshots and owner guide
Chore · Done · M
49 screenshots in `screenshots/` (indexed in HANDOFF.md); `START-HERE.md`. Re-capture at each release (CHECKLISTS.md).

### OPS-07 · Choose the production stack
Spike · Needs decision · Next · S
Frontend framework, backend, auth, payments, map tiles and geocoder. Record in DECISIONS.md and HANDOFF.md "Stack".

### OPS-05 · Backlog consistency check
Chore · Ready · Next · S
One pass to confirm every epic's stories match BACKLOG.md, and every "Ready" story has scenarios (Definition of Ready). Then keep it true through the checklists.
