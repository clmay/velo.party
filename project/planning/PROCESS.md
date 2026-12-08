# How we work

velo.party is a prototype plus a specification. Everything short of production code is managed here like a real software project. The prototype (`Application.dc.html`) is the executable part of the spec.

## Map of the project
Two folders: `app/` is the prototype (code, data, assets only — no docs or planning references); `project/` holds everything else. Paths in these docs are relative to `project/`, except prototype files (`Application.dc.html`, `*.dc.html`, `data/`, `lib/`, `icons/`, `support.js`), which live in `../app/`.

| What | Where | Answers |
| --- | --- | --- |
| Roadmap | `planning/ROADMAP.md` | Which epics land in which version |
| Backlog | `planning/BACKLOG.md` | What's next, ranked; every open story |
| Epics | `planning/epics/EP-nn-*.md` | Goal, decisions, stories for one area |
| Decisions | `planning/DECISIONS.md` | Why things are the way they are |
| Spec | `SPEC.md` | How the product behaves, exactly |
| Scenarios | `spec/features/*.feature` | Concrete, testable examples of the spec |
| Journeys | `spec/JOURNEYS.md` | Can each kind of rider get all the way through? |
| Lifecycles | `spec/LIFECYCLES.md` | States and transitions per entity |
| Housekeeping | `planning/HOUSEKEEPING.md` | Code and project upkeep (ENG, OPS) |
| Checklists | `planning/CHECKLISTS.md` | The routine steps: every turn, Done, release, audit |
| Changelog | `CHANGELOG.md`, `VERSION` | What changed, per version |
| Handoff | `HANDOFF.md`, `design-tokens.json` | How production reads all of the above |
| Prototype | `../app/` | The executable part of the spec |

## Three tracks
Keep product work and the work *about* the work apart, so the backlog stays about riders.
- **Product** (`epics/`, EP-nn and VP-nnn): anything a rider, host or organizer would notice, including the spec and scenarios that describe it. Spec bugs and missing scenarios count here (EP-15), because the spec is the product until 1.0.
- **Engineering** (`HOUSEKEEPING.md`, ENG-nn): the prototype's code and files. Tech debt, tooling, [Proto] swaps that need no product decision.
- **Project** (`HOUSEKEEPING.md`, OPS-nn): planning, docs structure, releases, source control.
- **Routine ceremony** (`CHECKLISTS.md`) is never an item. Re-ranking, changelog lines, cache-bust bumps and the like are steps inside the checklists.
A quick test: if it would appear in the changelog as something a user notices, it's Product. If it changes files but not behaviour, it's ENG. If it changes only planning or docs, it's OPS.

## Work items
- **Epic** (`EP-nn`): a user-facing outcome that takes several stories ("Hosting: running a ride after it's created").
- **Story** (`VP-nnn`, numbered within its epic: VP-401 is in EP-04): one shippable change a rider would notice.
- **Spike**: a question to answer (a decision), not code. Ends in a `planning/DECISIONS.md` entry and stories.
- **Bug**: the app disagrees with the spec, or the spec with itself.
- **Chore**: cleanup nobody sees (dead code, docs, tests).

Each item has: **type · status · priority · size**.
- **Priority:** Now (this or the next session) · Next (this version or the next) · Later.
- **Size:** S (one turn) · M (a few turns) · L (a session) · XL (split it).

## Statuses
`Idea → Needs refinement → Needs decision → Ready → In progress → Needs review → Done → Released`
- **Needs refinement:** the problem is known but the behaviour isn't written down.
- **Needs decision:** blocked on a product question for the owner. Asked in one form (`ask_user`), a few at a time.
- **Ready** (Definition of Ready): the behaviour and exact copy are written in the epic, `@todo` scenarios exist in `backlog.feature` or the area file, and nothing blocks it.
- **Needs review:** built, but waiting on the owner (fact-checks, taste calls).
- **Done** (Definition of Done): the "Closing a story" checklist in `CHECKLISTS.md`.
- **Released:** in a tagged version.
- **On hold:** parked on purpose (News).

## The loop
1. **Refine**: turn a Needs refinement story into Ready by writing behaviour, copy and scenarios. Ask the owner only what can't be decided from the spec, CLAUDE.md rules and the ethos.
2. **Decide**: batch open Spikes into one short form. Record each answer in `planning/DECISIONS.md` and the epic.
3. **Build**: one story at a time, targeted edits (CLAUDE.md "Source of truth & workflow").
4. **Test**: the verifier runs on `Application.dc.html`; the story's scenarios are the acceptance test. Anything found becomes a Bug.
5. **Close**: mark Done, update the Changelog, re-rank Up next.

## Picking what's next
When the owner asks "what's next?", answer from the **Up next** list at the top of `planning/BACKLOG.md`, ranked by these rules in order:
1. Anything **In progress** or **Needs review**: finish what's started.
2. **Bugs** at Now: the spec must never disagree with itself or the app.
3. **Decisions that unblock the most stories**, batched into one form.
4. **Ready stories at Now**, smallest first, preferring ones on the most-used journeys (J1 Visitor → first ride, J2 Rider → regular, J3 Host).
5. Refinement of the biggest **Next** epic.
Housekeeping (ENG/OPS) takes **at most one** Up next slot, unless it blocks product work or needs the owner (e.g. a release commit). Ceremony never takes a slot.
Give the top pick with one line of why, the two after it, and what each costs the owner (a form, a review, nothing). Re-rank at the end of every turn that changes the backlog.

New requests from the owner are captured the same turn: a story (or epic) with status and priority, added to its epic and the backlog. If it's urgent, it goes to Up next with a note.

## Versioning
Semantic versions for the product (spec + prototype together), in `VERSION` and the `SPEC.md` header.
- **0.x** while prototyping. **Minor** (0.11.0): a released epic or a set of stories that changes behaviour. **Patch** (0.10.1): bug fixes, copy, spec corrections.
- **1.0.0** = MVP (see ROADMAP), when the [Proto] shortcuts are replaced.
- Every Done story adds a line under **Unreleased** in `CHANGELOG.md`. Releasing moves them under the new version with the date, bumps `VERSION` and the SPEC header, and (optionally) publishes a standalone HTML copy.
- **Source control:** the GitHub repo `clmay/velo.party` (branch `static`) is the long-term history. This project can read from it but not push; after a release, download the project and commit it there with a `v0.x.y` tag.
