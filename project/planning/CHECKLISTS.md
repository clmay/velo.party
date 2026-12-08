# Checklists

The routine ceremony. These are never backlog items: they're part of doing the work (the Definition of Done points here). Keep them short; if a step keeps getting skipped, either automate it or drop it.

## Every turn that changes something
- [ ] New request from the owner? It's a story, epic or housekeeping item now, with status and priority.
- [ ] Product answer given? It's in `DECISIONS.md` and the epic.
- [ ] Unfinished work? Its story says In progress and what's left.
- [ ] Backlog changed? **Up next** re-ranked.

## Closing a story (Definition of Done)
- [ ] Built in the app with targeted edits.
- [ ] `SPEC.md` and the area `.feature` updated, exact copy included; `@todo` scenarios moved out of `backlog.feature`.
- [ ] `spec/JOURNEYS.md` and `spec/LIFECYCLES.md` if a step or transition changed.
- [ ] Mechanical upkeep: `?v=N` bumped on edited `data/` and `lib/` scripts; `MAP_V` if `lib/map.js` changed; `lib/components.js` regenerated if a component changed; new components listed in the head and `lib/components.js`.
- [ ] Verifier passed on `Application.dc.html`.
- [ ] Story marked Done; one line under Unreleased in `CHANGELOG.md`.

## Release
- [ ] Unreleased entries moved under the new version and date in `CHANGELOG.md`.
- [ ] `VERSION` and the SPEC.md header bumped.
- [ ] Done stories marked Released; epic statuses and `ROADMAP.md` updated.
- [ ] `HANDOFF.md` and `design-tokens.json` still match SPEC.md; screenshots re-captured for changed screens.
- [ ] Owner downloads the project and commits it to GitHub with the tag (see PROCESS.md, Versioning).

## Periodic audit (every release, or when things feel tangled)
- [ ] Read SPEC.md against the app for contradictions; each one found becomes a Bug.
- [ ] Journeys: anything marked Built that isn't, or Missing that now is?
- [ ] Backlog: stale Ideas pruned, Needs decision items batched into one form.
- [ ] Project files: stray screenshots, uploads, old exports removed.
