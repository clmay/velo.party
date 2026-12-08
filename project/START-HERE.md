# Start here

A plain-language tour of this project for its owner. Five minutes. Nothing here is required reading for riders or for code; it's so you always know where things are and what to ask for.

## The one-sentence version
There's a **working prototype** you can click through, a **spec** that describes it exactly, and a **planning folder** that tracks what's next. You steer by asking questions; the files keep everyone (you, me, Claude Code) in sync.

## The three things that matter
1. **The app** — `app/Application.dc.html`. Open it and click around. It's fake underneath (no real accounts or payments), but it looks and behaves like the real thing.
2. **The spec** — `SPEC.md`. Every screen, rule and piece of copy, in words. If the app and the spec disagree, one of them has a bug. The `spec/` folder adds test scenarios (`.feature` files, "Given / When / Then") and two maps: journeys (can a rider get all the way through?) and lifecycles (what states a ride, RSVP or crew can be in).
3. **The plan** — `planning/BACKLOG.md`. Its top section, **Up next**, is always the answer to "what should we do next?"

Everything else supports those three.

## The words you'll see
| Word | Means | Example |
| --- | --- | --- |
| **Epic** (EP-04) | A big goal, several pieces of work | EP-04 Hosting: running a ride after it's created |
| **Story** (VP-401) | One change a rider would notice. The first digits match its epic. | VP-401 Cancel a ride or one date |
| **Spike** | A question you need to answer before we build | VP-412 Where should Delete take you? |
| **Bug** | Something's wrong or contradicts itself | VP-1505 The spec says invitations are counted in two places |
| **ENG-nn** | Cleanup in the prototype's code. Riders never notice. | ENG-01 Remove old Dashboard code |
| **OPS-nn** | Project admin: docs, releases, GitHub | OPS-03 Commit v0.10.0 to GitHub |
| **Now / Next / Later** | Priority | |
| **S / M / L** | Size: one reply / a few / a whole session | |
| **Ready** | Decided and written down; can be built | |
| **Needs decision** | Waiting on you | |
| **[Proto]** / `@proto` | A shortcut that only exists in the prototype | Fixed "today" of June 13, 2026 |
| **`@todo`** | A test scenario for something decided but not built | |
| **v0.10.0** | The spec's version. The middle number goes up when behaviour changes; the last for fixes. 1.0 = the real launch. | |

ENG and OPS live in `planning/HOUSEKEEPING.md`, apart from the product backlog, so the backlog stays about riders. Routine steps (updating the changelog, re-ranking) are in `planning/CHECKLISTS.md` and never show up as tasks.

## What you can just say
- **"What's next?"** — I answer from Up next: the top pick, why, the next two, and what each needs from you.
- **"Let's do VP-501"** (or describe it in words) — I build it, update the spec and tests, and mark it done.
- **"New idea: …"** — I file it as a story or epic, ask anything I must, and rank it.
- **"Any decisions for me?"** — I batch open Spikes into one short form.
- **"Where are we on hosting?"** — I summarise the epic.
- **"Cut a release."** — I bump the version and changelog; you download and commit to GitHub.
You never need to type an ID. They're there so we can point at things precisely.

## Where things live
```
app/                    the app — code, data and assets only
  Application.dc.html   the app (open this)
  *.dc.html             its building blocks (cards, header, dialogs…)
  data/  lib/  icons/   sample data, helpers, icons
project/                everything else:
SPEC.md                 how everything works, exactly
spec/features/          test scenarios, one file per area
spec/JOURNEYS.md        can each kind of rider get all the way through?
spec/LIFECYCLES.md      the states things move through
planning/
  BACKLOG.md            Up next + everything, by priority
  epics/                one file per big goal
  DECISIONS.md          what you decided and why
  ROADMAP.md            which goals land in which version
  HOUSEKEEPING.md       code cleanup (ENG) and admin (OPS)
  CHECKLISTS.md         the routine steps
  PROCESS.md            the full rulebook (you don't need to read it)
HANDOFF.md              for Claude Code: how to read all of the above
design-tokens.json      colours, fonts, sizes, for code
screenshots/            every screen, for reference
CHANGELOG.md  VERSION   what changed, and the current version
```
At the top level, next to the two folders: `CLAUDE.md` (standing instructions for me and Claude Code) and `github.md` (the linked repo).

## Moving to Claude Code
Two projects, two jobs:
- **Here** you keep designing: the prototype, the spec, the plan. This stays the source of truth for what the product *does*.
- **Claude Code** builds the real app from a released version of the spec.

Claude Code reads `CLAUDE.md` automatically. Its top note sends it to `HANDOFF.md`, which explains everything above in developer terms, so it will orient itself. You can also ask it "read START-HERE.md and HANDOFF.md, then tell me what you'd build first."

The loop between the two:
1. Design or change something here → it's in the spec and the changelog.
2. Cut a release here (e.g. v0.11.0), download, commit to GitHub.
3. In Claude Code: "Update to v0.11.0; see CHANGELOG.md." It builds the difference.
4. If Claude Code hits a gap ("the spec doesn't say what happens when…"), bring the question back here. It becomes a Spike, you decide, the spec updates.

Before the first Claude Code session:
- [ ] Commit this project to `clmay/velo.party` as `v0.10.0` (OPS-03).
- [ ] Decide the tech stack, or let Claude Code propose one (OPS-07). Record the answer back here.
