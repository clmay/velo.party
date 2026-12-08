# velo.party — User journeys

End-to-end journeys, step by step, with how complete each step is in the prototype. SPEC.md says *how* each screen behaves; this says *whether a rider can get all the way through*. Gaps point at `planning/BACKLOG.md` items.

Status: **Built** · **Thin** (works, but a real rider would hit a wall or a shortcut) · **Missing** · **[Proto]** (faked on purpose).

## People
- **Visitor** — logged out, curious. Wants to see what's near before signing up.
- **Rider** — goes on other people's rides. Most users.
- **Host** — posts rides, alone or with co-hosts.
- **Crew admin** — runs rides and members for a crew they don't own.
- **Organizer** — owns crews, pays (or is a verified not-for-profit).
- **Family rider** — brings kids (Kidical Mass). Often RSVPs for more than one person.

## J1. Visitor → first ride
1. Lands on Home, sees the ethos and near-you previews. **Built**
2. Sets a location (detect or search). **Built** · detection **[Proto]**
3. Browses and filters rides. **Built** · filters don't survive Refresh or sharing (EP-12)
4. Opens a ride, taps "Log in to join". **Built**
5. Signs up. **Built** · auth **[Proto]**
6. Comes back to the ride already RSVP'd. **Missing**: the intent is dropped (EP-05)
7. Short welcome (location, riding style, crews nearby). **Missing** (EP-10)
8. Adds the ride to their calendar. **Missing** (EP-05)
9. Gets a reminder the evening before. **Missing** (EP-05, EP-09)
10. Finds the meeting point on the day. **Built** (Directions ↗) · meeting details are free text only (EP-05)
11. After the ride: "Were you there?" prompt; the ride lands in the log. **Thin**: only by finding the past page (EP-05)
12. Discovers who they rode with. **Built** (Riding buddies) · becomes Ridden with + Pals (EP-03)

## J2. Rider → regular
1. Sees their next ride on Home. **Built**
2. RSVPs to a whole series. **Built** · later dates aren't auto-joined **[Proto]** (EP-05)
3. The host changes the time or cancels. **Missing**: no cancel state, no notification (EP-04, EP-09)
4. Brings a friend. **Missing**: no invite on public rides, no plus-ones (EP-05, EP-14)
5. Joins the crew behind the series. **Built** · nothing follows the join (EP-07)
6. Mutes a noisy crew. **Missing** (EP-07)

## J3. Host → a ride that happens
1. Picks or uploads a route. **Built**
2. Sets date, time, repeat, pace, description. **Built** · no "last weekday" or yearly repeat, past dates accepted, km/m inputs (EP-14)
3. Adds co-hosts. **Thin**: free-text names, no acceptance (EP-04, EP-03)
4. Previews and saves. **Built** · leaving drops edits silently (EP-04)
5. Shares the ride link. **Thin**: copy the URL by hand (EP-05)
6. Watches RSVPs arrive. **Thin**: derived bell rows **[Proto]** · no full roster for hosts (EP-04)
7. Changes one date / ends the series. **Missing** (EP-04)
8. Cancels for rain. **Missing**: only Skip or Delete (EP-04)
9. Day-of check-in. **Missing** (EP-04)
10. Hands the series to someone else / steps down. **Missing** (EP-14)

## J4. Route maker
1. Uploads GPX / TCX / KML / GeoJSON. **Built** · FIT unsupported
2. Imports from a connected app. **Missing**: Connect stores a flag **[Proto]** (EP-06)
3. Draws a route without a file. **Missing** (EP-06)
4. Shares privately. **Built** (People panel) · crews can't be shared with yet (EP-03)
5. Rider downloads it to their bike computer. **Missing** (EP-06)
6. Fixes the line later. **Missing**: re-upload only (EP-06)

## J5. Organizer → running a crew
1. Buys the Organizer plan / applies as not-for-profit. **Built** · payments **[Proto]**, only "pending" and a demo approve (EP-11)
2. Starts the crew. **Built**
3. Sets role titles. **Missing** (EP-02)
4. Invites members, including people not on velo.party. **Thin**: 28 seeded riders only (EP-07)
5. Adds admins and hands ownership on. **Thin**: instant, no acceptance **[Proto]** (EP-07, EP-08)
6. Posts crew rides and series. **Built**
7. Adds website, socials, contact. **Missing** (EP-07)
8. Card fails at renewal; crew pauses; resubscribes. **Missing** before the pause; the banner exists (EP-11)
9. Winds the crew down. **Thin**: delete with no notice to members (EP-07)

## J6. Account lifecycle
1. Changes email / password / passkeys. **Missing** (EP-10)
2. Tunes privacy and checks it with View as. **Built**
3. Downloads their data. **Missing** (EP-10)
4. Reports or blocks someone. **Missing** (EP-10)
5. Deletes the account. **[Proto]**: logs out only; no hand-off of crews or rides (EP-10)

## J7. Family rider
1. Finds a Kidical Mass ride. **Built**
2. RSVPs for themselves and two kids. **Missing** (EP-14Q)
3. Knows the route suits kids (no-drop, short, bike path). **Built** via tags and meters

## Cross-cutting
- **Every screen reachable by URL.** Built for screens and quick views; not for search, filters, sort, layout (EP-12).
- **Back keeps your place.** Missing: list scroll and paging reset on Back (EP-14).
- **Touch and keyboard reach every definition.** Thin: glossary tooltips use `title`, which touch and keyboard users can't open (EP-14).
- **Empty states are never dead ends.** Built across lists; missing for unknown riders and lost access (EP-13).
