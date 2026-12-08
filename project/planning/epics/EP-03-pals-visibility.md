# EP-03 · Pals, Ridden with and Pals visibility

- **Status:** Ready · **Priority:** Next · **Target:** v0.12
- **Spec:** SPEC §4.9, §4.10, §5 · **Scenarios:** `backlog.feature`, `visibility-people.feature`, `profile-settings.feature`

**Goal.** A mutual friends connection, and a middle visibility level between Public and Private.

## Decided
- Pals: mutual; request, then accept or decline like an invitation. velo.pals {name: pal | sent | incoming}, seeded.
- "Riding buddies" becomes "Ridden with": a rides-in-common list only, no longer used for visibility.
- Visibility Public · Pals · Private. Pals = pals of any individual host/owner/editor, plus members of any hosting or owning crew. Private = only the people and crews it's shared with (a crew share covers later joiners).
- Profile audiences Everyone · My crews · Pals · Only me; add-me Anyone · My crews · Pals · Nobody; View as adds "A pal".
- Owners can be people or crews; a crew never owns or admins a crew. Mixed hosts listed people first. Crew-owned routes and crew favorites. Crew admins manage what the crew hosts or owns.
- One people-and-crews picker: crewmates → crews → pals → ridden with → everyone.

## Stories

### VP-301 · Pals state, requests and profile buttons
Story · Ready · Next · M

Add as pal / Request sent · Cancel / Pals ✓ / Accept · Decline.

### VP-302 · Pal requests on Home; Pals section on your profile
Story · Ready · Next · S

### VP-303 · Rename Riding buddies → Ridden with
Chore · Ready · Next · S

### VP-304 · Pals visibility level
Story · Ready · Next · L

Editor, "Who can see it" slices, catalogue filter, badges, route eyebrows.

### VP-305 · People panel shares with crews
Story · Ready · Next · M

### VP-306 · Unified people-and-crews picker
Story · Ready · Next · L

Replaces the host-mode pills and free-text Hosts field.

### VP-307 · Crew-owned routes and crew favorites
Story · Ready · Next · M

### VP-308 · Crew admins manage crew items (canManage)
Story · Ready · Next · S

### VP-309 · Profile audiences, add-me and View as a pal
Story · Ready · Next · M

Router #/profile/as-pal.
