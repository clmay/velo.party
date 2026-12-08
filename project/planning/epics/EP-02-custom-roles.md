# EP-02 · Custom roles

- **Status:** Ready · **Priority:** Next · **Target:** v0.11
- **Spec:** SPEC §5.2 (stub) · **Scenarios:** `backlog.feature`

**Goal.** Crews and hosts name the jobs people do on a ride (Ride lead, Sweeper, Mech support…) without changing what anyone can do.

## Decided
- Custom roles extend, never replace, the permission roles. Owner / Admin / Member, Host / Co-host, Owner / Editor always read that way. (The earlier renaming of permission roles was built, then removed.)
- Every crew can define roles, typing its own (no starter list). Solo hosts type a role per ride, with no saved list.
- Crew-wide roles apply to the crew's series; one-off rides get per-date roles. Anyone who can manage the ride or crew creates and assigns them.
- Any number of roles per person. Shown in the member list / People panel, the ride roster ("Sweeper: Ana") and invitations; not on cards or profiles.
- Assigned, not offered. The person can decline or step down at any time; whoever assigned it is notified.
- Taking a ride role RSVPs you. Cancelling your RSVP frees the role, shows the slot as needed again and tells managers.
- Open slots ("Sweeper needed"): riders offer, a manager approves.

## Stories

### VP-201 · Data model and seed
Story · Ready · Next · M

roles on crews (and solo rides), assignments {roleId, person, scope}, open slots, requests. Seed from the catalogue's old roleTitles; velo.mine v10 drops roleTitles.

### VP-202 · Crew editor: Roles list
Story · Ready · Next · M

Add, rename, remove.

### VP-203 · Ride editor: assign roles and open slots
Story · Ready · Next · M

Solo hosts type role names.

### VP-204 · Show roles
Story · Ready · Next · M

People panel chips and "Give a role"; ride roster lines; "invited you to ride as {role}".

### VP-205 · Open slots and requests
Story · Ready · Next · M

"{Role} needed", "Offer to {role}", manager approval, auto-RSVP.

### VP-206 · Step down and RSVP cancel
Story · Ready · Next · S

Frees the role and notifies the assigner / managers (needs EP-09).
