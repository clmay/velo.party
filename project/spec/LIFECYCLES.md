# velo.party — Lifecycles

States and transitions for each thing in velo.party. **Built** transitions work in the prototype; **Missing** ones are the gaps (see `planning/BACKLOG.md`). Anything that changes state for someone else should also tell them (EP-09); the "Tells" column says who.

## Ride date (one date of a ride or series)
States: scheduled · rolling out (today, started) · happened · skipped · cancelled · deleted.
| From → to | Who | Status | Tells |
| --- | --- | --- | --- |
| — → scheduled | host | Built | crew members (New rides from my crews, derived **[Proto]**) |
| scheduled → scheduled (edited) | host / co-host / crew admin | Built for every date at once; Missing: this date only, this and later (EP-04) | RSVPs (Missing) |
| scheduled → skipped | host | Built (Skip) | RSVPs (Missing) |
| scheduled → cancelled, with reason; undo | host | Missing (EP-04) | RSVPs |
| scheduled → rolling out → happened | time | Thin: flips at midnight, not at start time (EP-14) | — |
| happened → in your log | rider ("I was there") / host check-in | Built / Missing (EP-04) | — |
| any → deleted | host | Built | RSVPs (promised, Missing) |

## Series
States: running · ended · deleted. Missing: an end date or "last ride on …" (EP-04). Runs to 2026-09-30 **[Proto]**. Missing: repeat "last {weekday}" and yearly (EP-14).

## RSVP (you × one ride date)
States: none · going · not going · (invited, see Invitation) · rode.
Built: none ⇄ going, → not going, not going → going, whole-series join and cancel, happened → rode ⇄ removed from log.
Missing: waitlisted (Decide, EP-04), with guests (Decide, EP-14), carried over after log-in (EP-05), auto-join new series dates (EP-05).

## Invitation (ride, crew, route share, co-host/admin/editor offer, ownership offer, pal request)
States: pending · accepted · declined / not going · removed · cancelled by sender · expired (ride date passed).
- Ride and crew invitations: Built (pending → accepted / not going / removed / declined; ride invites vanish once the date passes).
- Route shares: Built but instant (no pending state).
- Role offers (co-host, admin, editor) and ownership: Missing as invitations; applied instantly **[Proto]** (EP-08, EP-07).
- Pal requests: Missing (EP-03).
- Sender side (resend, cancel, see pending): Missing (EP-08).
- "Who can add me" gate before pending: stored only **[Proto]** (EP-08).

## Crew membership (you × crew)
States: none · invited · member · admin · owner · removed · (blocked, Q).
Built: join public, accept/decline invite, leave, make admin / remove as admin, offer ownership.
Missing: request to join a private crew (Decide, EP-07), removal notice (EP-07), admin step-down UI check, custom role titles (EP-02).

## Crew
States: active · paused (owner lost plan) · deleted.
Built: create, edit, pause banner, delete.
Missing: public ⇄ private with an explanation (EP-07), un-pause confirmation (EP-07), delete with transfer offer and member notice (EP-07).

## Route
States: public · private (shareable or not) · deleted.
Built: upload, edit metadata, re-upload file, share, delete (rides keep their numbers).
Missing: edit the line, draw one (EP-06), notify hosts of rides using a deleted route (EP-06), download (EP-06).

## Plan
States: free · organizer (monthly / yearly) · cancelling (runs to renew date) · lapsed · nonprofit pending · nonprofit approved · nonprofit declined / needs info.
Built: free → organizer, cycle switch, cancel (immediate), free → nonprofit pending → approved (demo).
Missing: cancelling / "Ends {date}" / undo (EP-11), payment failed → grace → lapsed (EP-11), declined and needs-info (EP-11), yearly re-check (EP-11).

## Account
States: signed up · verified email · active · email change pending · deleted.
Built: sign up, log in (passkey, link, password), log out. **[Proto]** throughout.
Missing: email change pending (EP-10), password reset (EP-10), passkey management (EP-10), real deletion with hand-offs (EP-10).

## Notification
States: unread · read.
Built: derived rows, mark read, mark all read, Activity keeps read ones.
Missing: real events for ride changes, reminders, role changes, plan events (EP-09); target gone (EP-09).
