# EP-17 · Pace groups

- **Status:** Needs decision · **Priority:** Next · **Target:** v0.13
- **Spec:** SPEC §4.3, §4.4, §6 · **Scenarios:** `ride-card.feature`, `ride-detail.feature`, `editor.feature`, `ratings.feature`

**Goal.** Rides with several pace groups (Eugene Velo A/B/C) show and filter honestly.

## Decided
- Not a "Varies" value with empty dots: it reads as unknown and can't be filtered.

## Stories

### VP-1701 · Pace as a range, optional named groups
Spike · Needs decision · Next · S

Meter fills the span, word "Easy – Brisk", filter on overlap; groups "A · Brisk · 18–20 mph" on the detail page.

### VP-1702 · Build pace ranges
Story · Needs refinement · Next · M

Editor, card, detail, list, filter, sort on lower end.
