# EP-05 · Rider: from RSVP to the ride and after

- **Status:** Needs refinement · **Priority:** Next · **Target:** v0.13
- **Spec:** SPEC §4.4, §4.13 · **Scenarios:** `ride-detail.feature`, `ride-card.feature`, `auth.feature`

**Goal.** After RSVPing, a rider has everything they need to show up, and the ride lands in their log afterwards.

## Stories

### VP-501 · Finish what you started after logging in
Story · Ready · Now · S

Replay the RSVP / join / favorite after auth, with its toast.

### VP-502 · Add to calendar
Story · Ready · Next · S

"Add to calendar" on ride detail and on Going ride cards: .ics download plus Google, Apple and Outlook links. Event carries name, start/end, start point address and the ride link. A series offers "This date" or "Every date" (one subscribe link). Owner request 2026-10-08 (D-017).

### VP-503 · Share a ride, route, crew or profile
Story · Needs decision · Next · M

A Share button on every content type: rides, routes, crews and rider profiles. Opens Copy link, the native share sheet where available, and social buttons (networks to decide). Link-preview metadata. Private items share only with people who can already see them; no share counts. Decide: which networks, and whether profiles share. Owner request 2026-10-08 (D-017).

### VP-504 · Invite a friend / plus-ones and kids
Story · Needs decision · Later · M

"Going · +2". Decide: counts or named guests? Matters for Kidical Mass.

### VP-505 · Reminders
Story · Needs refinement · Next · M

Evening-before bell update; "Tomorrow" on Next up.

### VP-506 · Meeting details
Spike · Needs decision · Later · S

Structured fields (corner, parking, lock-up, regroups) or description only?

### VP-507 · "Were you there?" prompt the next day
Story · Needs refinement · Next · S

On Home: I was there / I missed it.

### VP-508 · Your ride was cancelled or deleted
Story · Needs refinement · Next · S

Clear notice plus similar rides that day.

### VP-509 · Series RSVP for dates added later
Spike · Needs decision · Later · S

Auto-join with opt-out?

### VP-510 · Asking the host a question
Spike · Needs decision · Later · S

Any channel at all?

### VP-511 · Same-day timing
Bug · Ready · Next · S

A 7 A.M. ride still says "Join this ride" at 9 P.M. "Rolling out now" / "Rolled out at 7:00 A.M.", past at start + duration.
