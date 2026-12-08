# velo.party

Ride bikes, make friends. A client-only prototype.

- Open `app/Application.dc.html` — straight from disk is fine; no server needed.
- URLs are hash routes: `#/rides`, `#/ride/{id}`, `#/crew/{city}:{key}`… (see SPEC.md §2.5).
- `data/` holds the mock seed data; `lib/api.js` serves it through a small Promise-based mock API.
- `lib/components.js` is generated: it lets the page find its components when opened from disk.
- Map tiles, fonts and routing need an internet connection.

## Project docs
Two folders: `app/` is the prototype (code, data, assets only — no docs or planning references); `project/` holds everything else. Paths in these docs are relative to `project/`, except prototype files (`Application.dc.html`, `*.dc.html`, `data/`, `lib/`, `icons/`, `support.js`), which live in `../app/`.

- `START-HERE.md` — the owner's guide: what's where, the words used, what to ask for.
- `HANDOFF.md` — start here if you're building the production app.
- `SPEC.md` (the spec, versioned) and `spec/` (scenarios, journeys, lifecycles).
- `planning/` — process, roadmap, backlog (with **Up next**), epics and decisions.
- `CHANGELOG.md` and `VERSION`.
