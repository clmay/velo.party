# Backlog

Every open story, by priority, then epic. The epics (`planning/epics/*.md`) hold the detail; this list must match them. Process: [PROCESS.md](PROCESS.md).

## Up next
The ranked answer to "what's the next most important thing?" Re-rank at the end of every turn (PROCESS.md, "Picking what's next").

1. **VP-105 · Fact-check the seed** (EP-01, needs you, ~10 min). Closes the only epic in progress.
2. **VP-1505 · Invitation count location** + **VP-1508 · Logged-out header buttons** (EP-15, bugs, S). The spec and app disagree.
3. **Decision session** (one form, ~10 min): VP-1504 Past scope "Rode", VP-412 where Delete lands, VP-1701 pace ranges, VP-902 invitations in the bell. Unblocks 4 stories. Add VP-503 share networks if there's time.
4. **VP-501 · Finish what you started after logging in** (EP-05, S). Highest-traffic gap: every logged-out RSVP loses its intent.
5. **VP-1201 · Filters in the URL** (EP-12, M). Breaks the "every navigation round-trips through a URL" rule.
Then: refine EP-04 Hosting and VP-906 Notification rework, the two biggest Next epics.

Housekeeping slot: **OPS-03 · First tagged release to GitHub** (needs you: download and commit `v0.10.0`).

Code and project upkeep (ENG, OPS) is in [HOUSEKEEPING.md](HOUSEKEEPING.md); routine steps are in [CHECKLISTS.md](CHECKLISTS.md). This list is product work only.

## Now

**[EP-01 Realistic sample data](epics/EP-01-sample-data.md)**
- VP-105 · Spike · Needs review · M — Fact-check the seed

**[EP-05 Rider: from RSVP to the ride and after](epics/EP-05-rider-journey.md)**
- VP-501 · Story · Ready · S — Finish what you started after logging in

**[EP-12 Discovery follow-through](epics/EP-12-discovery.md)**
- VP-1201 · Story · Ready · M — Filters in the URL

**[EP-15 Spec and test quality](epics/EP-15-spec-quality.md)**
- VP-1508 · Bug · Ready · S — Logged-out header buttons
- VP-1504 · Spike · Needs decision · S — Past scope "Rode" quick view
- VP-1505 · Bug · Ready · S — Invitation count location

## Next

**[EP-01 Realistic sample data](epics/EP-01-sample-data.md)**
- VP-106 · Bug · Ready · S — Stale seeded Activity

**[EP-02 Custom roles](epics/EP-02-custom-roles.md)**
- VP-201 · Story · Ready · M — Data model and seed
- VP-202 · Story · Ready · M — Crew editor: Roles list
- VP-203 · Story · Ready · M — Ride editor: assign roles and open slots
- VP-204 · Story · Ready · M — Show roles
- VP-205 · Story · Ready · M — Open slots and requests
- VP-206 · Story · Ready · S — Step down and RSVP cancel

**[EP-03 Pals, Ridden with and Pals visibility](epics/EP-03-pals-visibility.md)**
- VP-301 · Story · Ready · M — Pals state, requests and profile buttons
- VP-302 · Story · Ready · S — Pal requests on Home; Pals section on your profile
- VP-303 · Chore · Ready · S — Rename Riding buddies → Ridden with
- VP-304 · Story · Ready · L — Pals visibility level
- VP-305 · Story · Ready · M — People panel shares with crews
- VP-306 · Story · Ready · L — Unified people-and-crews picker
- VP-307 · Story · Ready · M — Crew-owned routes and crew favorites
- VP-308 · Story · Ready · S — Crew admins manage crew items (canManage)
- VP-309 · Story · Ready · M — Profile audiences, add-me and View as a pal

**[EP-04 Hosting: running a ride after it's created](epics/EP-04-hosting.md)**
- VP-401 · Story · Needs refinement · M — Cancel a ride or one date
- VP-402 · Story · Needs refinement · M — Change one date only
- VP-403 · Story · Needs refinement · M — Edit scope for series
- VP-404 · Story · Needs refinement · S — End a series
- VP-405 · Story · Needs refinement · M — Tell riders what changed
- VP-409 · Story · Needs decision · S — Unsaved changes guard
- VP-412 · Spike · Needs decision · S — Where Delete lands
- VP-415 · Story · Needs refinement · S — Repeat: last weekday and yearly
- VP-416 · Bug · Ready · S — Editor accepts past dates
- VP-417 · Bug · Ready · S — Editor units

**[EP-05 Rider: from RSVP to the ride and after](epics/EP-05-rider-journey.md)**
- VP-502 · Story · Ready · S — Add to calendar
- VP-503 · Story · Needs decision · M — Share a ride, route, crew or profile
- VP-505 · Story · Needs refinement · M — Reminders
- VP-507 · Story · Needs refinement · S — "Were you there?" prompt the next day
- VP-508 · Story · Needs refinement · S — Your ride was cancelled or deleted
- VP-511 · Bug · Ready · S — Same-day timing

**[EP-06 Routes: getting a route onto your bike](epics/EP-06-routes-to-bike.md)**
- VP-601 · Story · Ready · S — Download GPX

**[EP-07 Crews: after joining, and running one](epics/EP-07-crew-ops.md)**
- VP-701 · Story · Needs refinement · S — After you join
- VP-705 · Story · Needs refinement · M — Ownership transfer, receiving side
- VP-710 · Story · Ready · S — Crew links

**[EP-08 Invitations and people](epics/EP-08-invitations.md)**
- VP-802 · Story · Ready · S — Invite notes
- VP-803 · Story · Needs refinement · M — Role offers are invitations
- VP-804 · Story · Ready · S — Enforce "Who can add me"
- VP-805 · Story · Needs refinement · M — Find a rider

**[EP-09 Notifications and email](epics/EP-09-notifications.md)**
- VP-906 · Story · Needs refinement · L — Rework the notification experience (refine before VP-901)
- VP-901 · Story · Needs refinement · L — Real notification events
- VP-902 · Spike · Needs decision · S — Do invitations appear in the bell?
- VP-905 · Bug · Ready · S — Notifications pointing at things that are gone

**[EP-10 Account, sign-up and safety](epics/EP-10-account-safety.md)**
- VP-1001 · Story · Needs refinement · M — Welcome after sign-up
- VP-1011 · Story · Needs refinement · M — Trust pages

**[EP-11 Plans and billing](epics/EP-11-billing.md)**
- VP-1105 · Story · Needs refinement · S — When cancelling takes effect

**[EP-13 Errors and edge states](epics/EP-13-errors.md)**
- VP-1301 · Story · Ready · S — Page-level data error with Retry
- VP-1302 · Story · Ready · S — Unknown rider link state
- VP-1304 · Story · Ready · S — "You can't see this anymore"

**[EP-14 Accessibility and interaction quality](epics/EP-14-accessibility-ux.md)**
- VP-1401 · Story · Ready · M — Back keeps your place
- VP-1402 · Story · Ready · M — Focus management
- VP-1403 · Story · Needs refinement · M — Tooltips on touch and keyboard
- VP-1404 · Bug · Ready · S — Reduced motion

**[EP-15 Spec and test quality](epics/EP-15-spec-quality.md)**
- VP-1506 · Chore · Ready · M — Thin coverage

**[EP-17 Pace groups](epics/EP-17-pace-groups.md)**
- VP-1701 · Spike · Needs decision · S — Pace as a range, optional named groups
- VP-1702 · Story · Needs refinement · M — Build pace ranges

## Later

**[EP-04 Hosting: running a ride after it's created](epics/EP-04-hosting.md)**
- VP-406 · Story · Needs decision · M — Roster for hosts
- VP-407 · Story · Needs decision · M — Day-of check-in
- VP-408 · Story · Needs refinement · S — After the ride, for the host
- VP-410 · Story · Needs refinement · S — Duplicate a series with its repeat
- VP-411 · Spike · Needs decision · S — Guest crews need approval?
- VP-413 · Spike · Needs decision · M — Size limit and waitlist
- VP-414 · Spike · Needs decision · S — Rain plan / cancellation policy field
- VP-418 · Spike · Needs decision · M — Meet vs roll-out time, end time, multi-day events
- VP-419 · Story · Needs refinement · S — Co-hosts step down; editors leave a route

**[EP-05 Rider: from RSVP to the ride and after](epics/EP-05-rider-journey.md)**
- VP-504 · Story · Needs decision · M — Invite a friend / plus-ones and kids
- VP-506 · Spike · Needs decision · S — Meeting details
- VP-509 · Spike · Needs decision · S — Series RSVP for dates added later
- VP-510 · Spike · Needs decision · S — Asking the host a question

**[EP-06 Routes: getting a route onto your bike](epics/EP-06-routes-to-bike.md)**
- VP-602 · Story · Needs refinement · L — Import from connected apps
- VP-603 · Story · Needs refinement · L — Draw a route without a file
- VP-604 · Story · Needs refinement · L — Edit the line
- VP-605 · Spike · Needs decision · S — "Suggest a fix" from riders
- VP-606 · Story · Needs refinement · S — Deleting a route rides use
- VP-607 · Spike · Needs decision · S — Public ride on a private route

**[EP-07 Crews: after joining, and running one](epics/EP-07-crew-ops.md)**
- VP-702 · Story · Needs refinement · M — Per-crew notification settings
- VP-703 · Story · Needs refinement · M — Invite people not on velo.party
- VP-704 · Spike · Needs decision · M — Request to join
- VP-706 · Story · Needs refinement · S — Paused crew end to end
- VP-707 · Spike · Needs decision · S — Removing and blocking members
- VP-708 · Story · Needs refinement · S — Public ⇄ private with members
- VP-709 · Story · Needs refinement · S — Deleting a crew
- VP-711 · Story · Ready · S — Crew calendar subscription

**[EP-08 Invitations and people](epics/EP-08-invitations.md)**
- VP-801 · Story · Needs refinement · M — Invitations you sent
- VP-806 · Story · Needs refinement · S — Duplicate-name warning

**[EP-09 Notifications and email](epics/EP-09-notifications.md)**
- VP-903 · Spike · Needs decision · L — Design the emails
- VP-904 · Story · Needs refinement · M — Weekly roundup

**[EP-10 Account, sign-up and safety](epics/EP-10-account-safety.md)**
- VP-1002 · Story · Needs refinement · S — Forgot / change password
- VP-1003 · Story · Needs refinement · S — Passkeys in Settings
- VP-1004 · Story · Needs refinement · S — Verified email change
- VP-1005 · Spike · Needs decision · S — Profile photos?
- VP-1006 · Story · Needs refinement · M — Delete account for real
- VP-1007 · Story · Needs refinement · M — Download my data
- VP-1008 · Spike · Needs decision · L — Report and block
- VP-1009 · Spike · Needs decision · S — Emergency contact for hosts
- VP-1010 · Spike · Needs decision · S — What logged-out visitors can open

**[EP-11 Plans and billing](epics/EP-11-billing.md)**
- VP-1101 · Story · Needs refinement · M — Payment problems and grace period
- VP-1102 · Story · Ready · S — Update card
- VP-1103 · Story · Ready · S — Receipts and billing history
- VP-1104 · Story · Ready · S — Renewal reminder
- VP-1106 · Story · Needs refinement · M — Nonprofit review outcomes
- VP-1107 · Spike · Needs decision · S — Several volunteers at one nonprofit
- VP-1108 · Story · Ready · S — "Start your first crew" after checkout

**[EP-12 Discovery follow-through](epics/EP-12-discovery.md)**
- VP-1202 · Spike · Needs decision · M — Saved searches and alerts
- VP-1203 · Story · Needs refinement · M — Saved places
- VP-1204 · Story · Ready · M — Kilometres
- VP-1205 · Story · Ready · S — Time zones for other cities' rides

**[EP-13 Errors and edge states](epics/EP-13-errors.md)**
- VP-1303 · Story · Needs refinement · S — Date moved after RSVPs
- VP-1305 · Chore · Ready · S — Two tabs

**[EP-14 Accessibility and interaction quality](epics/EP-14-accessibility-ux.md)**
- VP-1405 · Chore · Needs refinement · M — Narrow-screen test pass

**[EP-15 Spec and test quality](epics/EP-15-spec-quality.md)**

**[EP-16 News (no interactions)](epics/EP-16-news.md)**
- VP-1601 · Spike · On hold · S — Review the original News section
- VP-1602 · Spike · On hold · M — Decide who posts, kinds, placement, radius, photos, expiry, moderation, relation to ride notices
- VP-1603 · Story · On hold · L — Build News

**[EP-18 Logo and icon assets](epics/EP-18-brand-assets.md)**
- VP-1801 · Story · Ready · S — logo.svg and logo-tile.svg
- VP-1802 · Story · Ready · S — Favicon
- VP-1803 · Chore · Ready · S — Icon reference sheet
- VP-1804 · Story · Ready · S — Drawn Not-for-profit heart
- VP-1805 · Spike · Needs decision · S — Drawn repeat mark for "↻"?

**[EP-19 Activity rework](epics/EP-19-activity.md)**
- VP-1901 · Spike · Needs decision · S — Decide what Activity is for
- VP-1902 · Spike · Needs decision · S — Invitation taxonomy
- VP-1903 · Story · Needs refinement · M — Activity filters and grouping
- VP-1904 · Story · Needs refinement · L — Redesign the Activity page

## Done (not yet released)

- VP-101 (EP-01) — Eugene crews, rides, routes, areas and start points
- VP-102 (EP-01) — Portland, Phoenix, Chicago and Boston
- VP-103 (EP-01) — Seed v9 and migration
- VP-104 (EP-01) — Replace Mount Pisgah
- VP-1206 (EP-12) — Search folding
- VP-1501 (EP-15) — Remove the retired Dashboard from spec and scenarios
- VP-1502 (EP-15) — Audit contradictions

## Parked ideas
- Card-spacing polish as feedback comes in.
