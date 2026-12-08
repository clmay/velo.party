/* ============================================================
   velo.party — data model (mock).
   Defines the data globals (VELO_RIDES, VELO_CREWS, VELO_ROUTES,
   VELO_NEWS, VELO_USER) and the VeloData lookup/derive API.
   Pure data + helpers; no DOM. Loaded before ui.js.
   ============================================================ */

/* Velo.party — mock ride feed (mirrors the Google-Sheet content model).
   Dates are upcoming from "today" = June 7 2026. Distances in km, climb in m.

   TWO ORTHOGONAL RIDE METRICS (1–5), kept distinct from each other and
   from surface type:
     • spiciness  = SPEED / how hard the pace is   (1 soft-pedal → 5 full gas)
     • rowdiness  = ROUGHNESS / technicality & grit (1 smooth → 5 properly gnarly)
   Surface type lives in `routeSurfaces` (what's under your tyres).
   `tags` are the fun, hip vibe labels — never a stand-in for surface. */
window.VELO_RIDES = [
  {
    id: "0",
    rideName: "Dawn Patrol Coffee Outback",
    hostedBy: "Mira & the Early Birds",
    rideDate: "2026-06-13",
    startTime: "07:00",
    endTime: "10:00",
    startLocation: "Sentinel Roasters, Alder St",
    distance: 34,
    elevationGain: 220,
    routeSurfaces: "Road, Shared path",
    spiciness: 2, // speed: easy spin
    rowdiness: 1, // roughness: smooth & tame
    pace: "Conversational",
    tags: ["Coffee outside", "Dawn patrol", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "1",
    rideName: "Fern Gully Night Cruise",
    hostedBy: "Lumen Bike Club",
    rideDate: "2026-06-20",
    startTime: "20:30",
    endTime: "23:00",
    startLocation: "Old Cannery Clock Tower",
    distance: 22,
    elevationGain: 90,
    routeSurfaces: "Road, Shared path",
    spiciness: 1, // speed: soft-pedal
    rowdiness: 1, // roughness: smooth tunnels & paths
    pace: "Party pace",
    tags: ["Night ride", "Lights", "Soft-serve stop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "2",
    rideName: "Salmonberry Trail Social",
    hostedBy: "The Understory Crew",
    rideDate: "2026-06-13",
    startTime: "09:30",
    endTime: "14:00",
    startLocation: "Trailhead Lot, Forest Park Gate 4",
    distance: 41,
    elevationGain: 740,
    routeSurfaces: "Gravel, Trail, Dirt",
    spiciness: 2, // speed: never a race, we wait at every top
    rowdiness: 5, // roughness: technical singletrack, mud, hike-a-bike
    pace: "Adventure",
    tags: ["Adventure", "Hike-a-bike", "Snack-heavy"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "3",
    rideName: "Mossback Gravel Meander",
    hostedBy: "Cedar & Tonic",
    rideDate: "2026-06-16",
    startTime: "08:30",
    endTime: "13:30",
    startLocation: "Ferry Dock, North Slip",
    distance: 62,
    elevationGain: 540,
    routeSurfaces: "Gravel, Road",
    spiciness: 3, // speed: steady all day
    rowdiness: 3, // roughness: chunky logging roads, 40mm+ tyres
    pace: "Steady",
    tags: ["Bakery stop", "All-day", "Quiet roads"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "4",
    rideName: "Beginners' Big Loop",
    hostedBy: "Velo.party Welcome Wagon",
    rideDate: "2026-06-13",
    startTime: "10:00",
    endTime: "12:30",
    startLocation: "Greenway Pavilion, East Lawn",
    distance: 18,
    elevationGain: 70,
    routeSurfaces: "Shared path",
    spiciness: 1, // speed: no-drop, gentle
    rowdiness: 1, // roughness: flat, traffic-free path
    pace: "No-drop",
    tags: ["Beginner-friendly", "No-drop", "Borrow-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "5",
    rideName: "Foxglove Friday Disco Roll",
    hostedBy: "Disco Sandra",
    rideDate: "2026-06-19",
    startTime: "19:00",
    endTime: "22:30",
    startLocation: "The Foxglove, back patio",
    distance: 26,
    elevationGain: 130,
    routeSurfaces: "Road",
    spiciness: 1, // speed: tiny watts, we dance not sprint
    rowdiness: 1, // roughness: smooth streets, hills avoided
    pace: "Party pace",
    tags: ["Disco", "Costumes", "Night ride"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "6",
    rideName: "Rainshadow Ridge Run",
    hostedBy: "The Goat Track Society",
    rideDate: "2026-06-19",
    startTime: "07:30",
    endTime: "15:00",
    startLocation: "Quarry Lot, Mile 9",
    distance: 88,
    elevationGain: 1860,
    routeSurfaces: "Road, Gravel, Dirt",
    spiciness: 5, // speed: the big one, you'll earn the regroup
    rowdiness: 4, // roughness: loose gravel descent, dirt, big terrain
    pace: "Spicy",
    tags: ["Big day", "Epic climb", "Bring snacks"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "7",
    rideName: "Chanterelle Forage & Pedal",
    hostedBy: "Bram from the Co-op",
    rideDate: "2026-07-04",
    startTime: "09:00",
    endTime: "14:30",
    startLocation: "Co-op Grocery, bike racks",
    distance: 30,
    elevationGain: 410,
    routeSurfaces: "Gravel, Dirt",
    spiciness: 1, // speed: a slow weird meander
    rowdiness: 3, // roughness: damp dirt, loose gravel
    pace: "Meander",
    tags: ["Forage", "Slow & weird", "Panniers welcome"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "8",
    rideName: "Tideflat Taco Tempo",
    hostedBy: "South Shore Spinners",
    rideDate: "2026-06-20",
    startTime: "18:15",
    endTime: "21:00",
    startLocation: "Boatyard Gates, Pier 2",
    distance: 38,
    elevationGain: 160,
    routeSurfaces: "Road, Shared path",
    spiciness: 4, // speed: fast-ish, we push the straights
    rowdiness: 1, // roughness: flat, smooth waterfront
    pace: "Brisk-ish",
    tags: ["Taco stop", "Tempo", "Night ride"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "9",
    rideName: "Slug & Cedar Coffeeneuring",
    hostedBy: "Mira & the Early Birds",
    rideDate: "2026-07-18",
    startTime: "08:00",
    endTime: "12:00",
    startLocation: "Sentinel Roasters, Alder St",
    distance: 45,
    elevationGain: 360,
    routeSurfaces: "Road, Gravel",
    spiciness: 2, // speed: relaxed ramble
    rowdiness: 2, // roughness: mostly smooth, one mossy forest road
    pace: "Conversational",
    tags: ["Coffeeneuring", "Coffee outside", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "10",
    rideName: "Sunrise Sprint Social",
    hostedBy: "South Shore Spinners",
    rideDate: "2026-06-20",
    startTime: "06:30",
    endTime: "08:30",
    startLocation: "Tideflats Boat Ramp",
    distance: 30,
    elevationGain: 180,
    routeSurfaces: "Road, Shared path",
    spiciness: 4,
    rowdiness: 1,
    pace: "Tempo",
    tags: ["Dawn patrol", "Tempo", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "11",
    rideName: "Bakery Bonus Loop",
    hostedBy: "Cedar & Tonic",
    rideDate: "2026-06-20",
    startTime: "09:00",
    endTime: "12:30",
    startLocation: "Cedarwood Bakehouse",
    distance: 44,
    elevationGain: 410,
    routeSurfaces: "Road, Gravel",
    spiciness: 2,
    rowdiness: 2,
    pace: "Conversational",
    tags: ["Bakery stop", "Coffee outside", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "12",
    rideName: "Greenway Family Roll",
    hostedBy: "Velo.party Welcome Wagon",
    rideDate: "2026-06-20",
    startTime: "11:00",
    endTime: "13:00",
    startLocation: "Greenway Pavilion, East Lawn",
    distance: 16,
    elevationGain: 60,
    routeSurfaces: "Shared path",
    spiciness: 1,
    rowdiness: 1,
    pace: "Party pace",
    tags: ["Beginner-friendly", "No-drop", "Borrow-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "13",
    rideName: "Quarry Gravel Grinder",
    hostedBy: "The Goat Track Society",
    rideDate: "2026-06-20",
    startTime: "14:00",
    endTime: "18:30",
    startLocation: "Old Quarry Gate, Ridge Rd",
    distance: 82,
    elevationGain: 1540,
    routeSurfaces: "Gravel, Dirt, Trail",
    spiciness: 4,
    rowdiness: 5,
    pace: "Adventure",
    tags: ["Big day", "Epic climb", "Hike-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

/* Velo.party — extended mock data for the social layer:
   crews, routes, news, and the signed-in user. Body copy is
   intentionally vanilla lorem ipsum placeholder for now. */

(function () {
  const L = {
    xs: "Lorem ipsum dolor sit amet.",
    sm: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.",
    md: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    lg: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
  };

  /* ---- crews (several map to the ride hosts in data.js) ---- */
  const CREWS = [
    {
      id: "early-birds",
      blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.",
      name: "Early Birds",
      host: "Mira & the Early Birds",
      area: "Alder District",
      members: 48,
      cadence: "About 4 rides a month",
      color: "var(--amber-500)",
      tags: ["Coffee", "No-drop", "Early"],
    },
    {
      id: "understory",
      blurb:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      name: "The Understory Crew",
      host: "The Understory Crew",
      area: "Forest Park",
      members: 31,
      cadence: "About 2 rides a month",
      color: "var(--moss-500)",
      tags: ["Trail", "Adventure"],
    },
    {
      id: "lumen",
      blurb:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      name: "Lumen Bike Club",
      host: "Lumen Bike Club",
      area: "Riverside",
      members: 64,
      cadence: "About 4 rides a month",
      color: "var(--sky-500)",
      tags: ["Night ride", "Lights"],
    },
    {
      id: "cedar-tonic",
      blurb: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
      name: "Cedar & Tonic",
      host: "Cedar & Tonic",
      area: "North Slip",
      members: 27,
      cadence: "About 1 ride a month",
      color: "var(--foxglove-500)",
      tags: ["Gravel", "Bakery"],
    },
    {
      id: "welcome-wagon",
      blurb:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui.",
      name: "Welcome Wagon",
      host: "Velo.party Welcome Wagon",
      area: "Greenway",
      members: 90,
      cadence: "About 5 rides a month",
      color: "var(--coral-500)",
      tags: ["Beginner-friendly", "Borrow-a-bike"],
    },
    {
      id: "goat-track",
      blurb:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
      name: "The Goat Track Society",
      host: "The Goat Track Society",
      area: "Quarry & Ridge",
      members: 22,
      cadence: "About 6 rides a year",
      color: "var(--ink)",
      tags: ["Epic climb", "Big day"],
    },
    {
      id: "south-shore",
      blurb: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet.",
      name: "South Shore Spinners",
      host: "South Shore Spinners",
      area: "Tideflats",
      members: 39,
      cadence: "About 4 rides a month",
      color: "var(--moss-700)",
      tags: ["Tempo", "Tacos"],
    },
  ];

  /* ---- members pool (initials avatars, no photos) ---- */
  const PEOPLE = [
    "Mira Okafor",
    "Sandra Vela",
    "Bram Holt",
    "Dev Anand",
    "Noa Pearl",
    "Jun Park",
    "Wren Castillo",
    "Ola Berg",
    "Tess Moreau",
    "Kai Russo",
    "Pia Lund",
    "Eli Frost",
    "Rae Quinn",
    "Ada Vance",
    "Sol Nimi",
    "Theo Marsh",
  ];

  /* ---- routes (past routes, multiple providers to show embed variety) ---- */
  const ROUTES = [
    {
      id: "r-bluff",
      name: "Bluff Loop & Inlet Fog",
      distance: 34,
      elevationGain: 220,
      surfaces: "Road, Shared path",
      provider: "Strava",
      crew: "early-birds",
      saves: 62,
      rowdiness: 1,
      area: "Alder District",
    },
    {
      id: "r-salmon",
      name: "Salmonberry Singletrack",
      distance: 41,
      elevationGain: 740,
      surfaces: "Gravel, Trail, Dirt",
      provider: "Komoot",
      crew: "understory",
      saves: 48,
      rowdiness: 4,
      area: "Forest Park",
    },
    {
      id: "r-ridge",
      name: "Rainshadow Ridge Run",
      distance: 88,
      elevationGain: 1860,
      surfaces: "Road, Gravel, Dirt",
      provider: "RideWithGPS",
      crew: "goat-track",
      saves: 120,
      rowdiness: 3,
      area: "Quarry & Ridge",
    },
    {
      id: "r-mossback",
      name: "Mossback Logging Roads",
      distance: 62,
      elevationGain: 540,
      surfaces: "Gravel, Road",
      provider: "Komoot",
      crew: "cedar-tonic",
      saves: 54,
      rowdiness: 3,
      area: "North Slip",
    },
    {
      id: "r-tideflat",
      name: "Tideflat Taco Tempo",
      distance: 38,
      elevationGain: 160,
      surfaces: "Road, Shared path",
      provider: "Strava",
      crew: "south-shore",
      saves: 71,
      rowdiness: 1,
      area: "Tideflats",
    },
    {
      id: "r-greenway",
      name: "Greenway Beginner Loop",
      distance: 18,
      elevationGain: 70,
      surfaces: "Shared path",
      provider: "RideWithGPS",
      crew: "welcome-wagon",
      saves: 96,
      rowdiness: 1,
      area: "Greenway",
    },
  ];

  /* ---- news / community feed ---- */
  const NEWS = [
    {
      id: "n1",
      featured: true,
      kind: "Notice",
      title: "Greenway path resurfacing — June 24–26",
      crew: "welcome-wagon",
      author: "Avery Madsen",
      ago: "2h",
      replies: 7,
      image: "assets/posts/n1.png",
    },
    {
      id: "n2",
      featured: true,
      kind: "Report",
      title: "Trip report: Rainshadow Ridge in the rain",
      crew: "early-birds",
      author: "Eli Frost",
      ago: "6h",
      replies: 14,
      image: "assets/posts/n2.png",
    },
    {
      id: "n3",
      kind: "Chatter",
      title: "Best 40mm gravel tyre for the mossback roads?",
      crew: "early-birds",
      author: "Pia Lund",
      ago: "1d",
      replies: 32,
    },
    {
      id: "n4",
      kind: "Notice",
      title: "Lost & found: blue rain jacket, Pier 2",
      crew: "understory",
      author: "Kai Russo",
      ago: "1d",
      replies: 3,
    },
    {
      id: "n5",
      kind: "Chatter",
      title: "Soft-serve stop vote: which spot wins?",
      crew: "understory",
      author: "Wren Castillo",
      ago: "2d",
      replies: 21,
      image: "assets/posts/n5.png",
    },
    {
      id: "n6",
      featured: true,
      kind: "Report",
      title: "First group ride ever — and I survived!",
      crew: "welcome-wagon",
      author: "Avery Madsen",
      ago: "3d",
      replies: 18,
      image: "assets/posts/n6.png",
    },
  ];

  /* ---- the signed-in user ---- */
  const USER = {
    name: "Avery Madsen",
    initials: "AM",
    handle: "@avery",
    area: "Riverside",
    joined: "2024",
    crews: ["early-birds", "understory"],
    rsvps: ["0", "4", "8"],
    hosting: ["9"],
    savedRoutes: ["r-bluff", "r-greenway"],
    posts: ["n1", "n2", "n3", "n4", "n5", "n6"],
  };

  /* ---- helpers ---- */
  function initialsOf(name) {
    return name
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }
  const AV_COLORS = [
    "var(--moss-500)",
    "var(--coral-500)",
    "var(--amber-500)",
    "var(--sky-500)",
    "var(--foxglove-500)",
    "var(--moss-700)",
  ];
  function avatarColor(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++)
      h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return AV_COLORS[h % AV_COLORS.length];
  }
  // Some members have uploaded a real photo; everyone else falls back to themed initials.
  const PHOTOS = {
    "Avery Madsen": "assets/avatars/avery.png",
    "Mira Okafor": "assets/avatars/mira.png",
    "Kai Russo": "assets/avatars/kai.png",
    "Noa Pearl": "assets/avatars/noa.png",
    "Theo Marsh": "assets/avatars/theo.png",
    "Sandra Vela": "assets/avatars/sandra.png",
    "Bram Holt": "assets/avatars/bram.png",
  };
  function userHref(name) {
    return "profile.html?u=" + encodeURIComponent(name);
  }
  function avatar(name, size, opts) {
    size = size || 34;
    opts = opts || {};
    const photo = PHOTOS[name];
    let inner;
    if (photo) {
      inner = `<span class="avatar avatar--photo" title="${name}" style="width:${size}px;height:${size}px"><img src="${photo}" alt="${name}" loading="lazy" width="${size}" height="${size}"></span>`;
    } else {
      inner = `<span class="avatar" title="${name}" style="width:${size}px;height:${size}px;background:${avatarColor(name)};color:#fff;font-size:${Math.round(size * 0.38)}px">${initialsOf(name)}</span>`;
    }
    if (opts.link === false) return inner;
    return `<a class="avatar-link" href="${userHref(name)}" aria-label="${name}'s profile">${inner}</a>`;
  }
  function userLink(name, opts) {
    opts = opts || {};
    return `<a class="ulink${opts.cls ? " " + opts.cls : ""}" href="${userHref(name)}">${name}</a>`;
  }
  function crewById(id) {
    return CREWS.find((c) => c.id === id);
  }
  function routeById(id) {
    return ROUTES.find((r) => r.id === id);
  }
  function ridesForCrew(id) {
    const c = crewById(id);
    return c
      ? (window.VELO_RIDES || []).filter((r) =>
          rideCrews(r).some((x) => x.id === id),
        )
      : [];
  }

  /* ---- a ride can have multiple hosts (people) and multiple crews ----
     Overrides keyed by ride id; everything else falls back to the legacy
     `hostedBy` string and the crew whose host matches it. */
  const RIDE_HOSTS = {
    0: ["Mira Okafor", "Dev Anand"],
    1: ["Wren Castillo"],
    2: ["Tess Moreau"],
    3: ["Pia Lund"],
    4: ["Ada Vance", "Noa Pearl"],
    5: ["Sandra Vela"],
    6: ["Eli Frost"],
    7: ["Bram Holt"],
    8: ["Kai Russo"],
    9: ["Mira Okafor"],
    10: ["Kai Russo"],
    11: ["Pia Lund"],
    12: ["Ada Vance", "Sol Nimi"],
    13: ["Eli Frost", "Theo Marsh"],
  };
  const RIDE_CREWS = {
    0: ["early-birds"],
    1: ["lumen"],
    2: ["understory", "goat-track"],
    3: ["cedar-tonic"],
    4: ["welcome-wagon"],
    5: ["lumen", "cedar-tonic"],
    6: ["goat-track"],
    7: ["understory"],
    8: ["south-shore"],
    9: ["early-birds"],
    10: ["south-shore"],
    11: ["cedar-tonic"],
    12: ["welcome-wagon"],
    13: ["goat-track", "understory"],
  };
  function rideHosts(r) {
    return (r && RIDE_HOSTS[r.id]) || (r && r.hosts) || (r ? [r.hostedBy] : []);
  }
  function rideCrews(r) {
    if (!r) return [];
    const ids = RIDE_CREWS[r.id] || r.crews;
    if (ids) return ids.map(crewById).filter(Boolean);
    const c = CREWS.find((c) => c.host === r.hostedBy);
    return c ? [c] : [];
  }
  // deterministic member roster for a crew
  function membersOf(id, n) {
    const c = crewById(id);
    if (!c) return [];
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 17 + id.charCodeAt(i)) >>> 0;
    const out = [];
    const count = n || Math.min(8, c.members);
    for (let i = 0; i < count; i++) {
      out.push(PEOPLE[(h + i * 3) % PEOPLE.length]);
    }
    return out;
  }
  // deterministic attendee roster for a ride (matches the ride page)
  function attendeesOf(id, n) {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 23 + id.charCodeAt(i)) >>> 0;
    const out = [];
    const count = n || 5 + (Number(id) % 4);
    for (let i = 0; i < count; i++)
      out.push(PEOPLE[(h + i * 5) % PEOPLE.length]);
    return out;
  }
  // riding buddies: people the user shares the most rides with (RSVPs + hosting), sorted desc
  function buddies() {
    const mine = [...new Set([...(USER.rsvps || []), ...(USER.hosting || [])])];
    const tally = {};
    mine.forEach((rid) => {
      const r = (window.VELO_RIDES || []).find((x) => x.id === rid);
      if (!r) return;
      [...attendeesOf(rid), ...rideHosts(r)].forEach((nm) => {
        if (nm && nm !== USER.name) tally[nm] = (tally[nm] || 0) + 1;
      });
    });
    return Object.entries(tally)
      .map(([name, shared]) => ({ name, shared }))
      .sort((a, b) => b.shared - a.shared || a.name.localeCompare(b.name));
  }
  const PROVIDERS = {
    Strava: { label: "Strava", color: "var(--coral-500)" },
    Komoot: { label: "Komoot", color: "var(--moss-500)" },
    RideWithGPS: { label: "RideWithGPS", color: "var(--sky-500)" },
  };
  function providerMeta(p) {
    return PROVIDERS[p] || { label: p, color: "var(--ink)" };
  }

  window.VELO_CREWS = CREWS;
  window.VELO_ROUTES = ROUTES;
  window.VELO_NEWS = NEWS;
  window.VELO_USER = USER;
  window.VeloData = {
    L,
    PEOPLE,
    avatar,
    userLink,
    crewById,
    routeById,
    ridesForCrew,
    rideHosts,
    rideCrews,
    membersOf,
    attendeesOf,
    buddies,
    providerMeta,
  };
})();
