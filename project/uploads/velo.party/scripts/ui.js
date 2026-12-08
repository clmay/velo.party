/* ============================================================
   velo.party — shared UI: icons, partials,
   and renderers for ride cards / metric meters.
   Pure vanilla; pages call into window.Velo.
   ============================================================ */
(function () {
  const MONTHS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const DOW = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const DOW_LONG = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const MON_LONG = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  /* ---------- date helpers ---------- */
  function part(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  /* time: locale-aware, always h:mm (user pref → locale default).
     velo:settings.timeFormat may force '12' or '24'. */
  function timePref() {
    try {
      const s = JSON.parse(localStorage.getItem("velo:settings") || "{}");
      if (s.timeFormat === "12" || s.timeFormat === "24") return s.timeFormat;
    } catch (_) {}
    return "auto";
  }
  function fmtTimeParts(t) {
    if (!t) return { time: "", ap: "" };
    const [h, m] = t.split(":").map(Number);
    const d = new Date(2000, 0, 1, h, m || 0);
    const pref = timePref();
    const opts = { hour: "numeric", minute: "2-digit" };
    if (pref === "12") opts.hour12 = true;
    else if (pref === "24") opts.hour12 = false;
    try {
      const parts = new Intl.DateTimeFormat(undefined, opts).formatToParts(d);
      const get = (ty) => {
        const p = parts.find((x) => x.type === ty);
        return p ? p.value : "";
      };
      const sepPart = parts.find(
        (x) => x.type === "literal" && /[:.\u2236]/.test(x.value),
      );
      const time = `${get("hour")}${sepPart ? sepPart.value : ":"}${get("minute")}`;
      const ap = get("dayPeriod");
      return { time, ap: ap ? ap.toUpperCase() : "" };
    } catch (_) {
      let hh = h % 12;
      if (hh === 0) hh = 12;
      return {
        time: `${hh}:${String(m || 0).padStart(2, "0")}`,
        ap: h >= 12 ? "PM" : "AM",
      };
    }
  }
  function fmtTime(t) {
    const p = fmtTimeParts(t);
    return p.ap ? `${p.time} ${p.ap}` : p.time;
  }

  /* ---------- icons (inline svg strings) ---------- */
  const I = {
    bike: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17" r="3.4"/><circle cx="18.5" cy="17" r="3.4"/><path d="M5.5 17 9.5 8h5l3 9"/><path d="M9.5 8 8 6m6.5 2 1.5 4"/><circle cx="12" cy="5.4" r=".4" fill="currentColor"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`,
    road: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21 9 3M18 21 15 3M12 6v2M12 12v2M12 18v2"/></svg>`,
    mountain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 19 6-12 4 7 2-3 6 8z"/><path d="m8 11 1.2 2"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>`,
    cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.5 5.3 5.8.8-4.2 4 1 5.7L12 16l-5.1 2.8 1-5.7-4.2-4 5.8-.8z"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2.2a2.3 2.3 0 0 1 0 4.6H17"/><path d="M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.4 6.4 0 0 0 10.5 10.5Z"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C4 11 9 5 19 5c0 10-6 15-14 14Z"/><path d="M5 19 13 11"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.6 4.7 1.8 5.9 6.5 6.5-4.7.6-5.9 1.8-6.5 6.5-.6-4.7-1.8-5.9-6.5-6.5C10.2 8.4 11.4 7.2 12 2.5Z"/><path d="M18.5 14c.3 2.2.9 2.8 3 3-2.1.3-2.7.9-3 3-.3-2.1-.9-2.7-3-3 2.1-.2 2.7-.8 3-3Z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4 10 14M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>`,
    // spiciness = SPEED (a chili flame); rowdiness = ROUGHNESS (jagged rock)
    flame: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 2c.6 2.7-.6 4.3-2 6-1.6 2-3.4 3.8-3.4 6.6A6.2 6.2 0 0 0 18 15c0-2.3-1-4-1.9-5.3-.3 1-.9 1.6-1.8 1.9.7-2.7 0-6.6-1.1-9.6Z"/><path d="M11 14.4c-.1 1.4.7 2.3 1.8 2.4 1.2.1 2.1-.7 2.1-1.8 0-.9-.5-1.5-1-2.1-.2.5-.5.8-1 1 .1-1-.2-2-.7-2.8-.8.9-1.1 2-1.2 3.3Z" fill="var(--paper)" opacity=".0"/></svg>`,
    rough: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 19 4.5-6 3 3.5L13 11l3 4"/><path d="m13 19 3.5-5 4.5 5z"/><path d="M2 19h20"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>`,
    bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3Z"/></svg>`,
    snack: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9h.01M14.5 10h.01M10 15h.01M15 14.5h.01"/></svg>`,
  };
  function icon(name) {
    return I[name] || "";
  }

  /* ---------- the two ride metrics (kept consistent everywhere) ----------
     spiciness = SPEED / pace intensity   ·   rowdiness = ROUGHNESS / grit  */
  const SPICE_WORDS = ["", "Very easy", "Easy", "Moderate", "Brisk", "Fast"];
  const ROWDY_WORDS = [
    "",
    "Smooth",
    "A few bumps",
    "Bumpy",
    "Rough",
    "Very rough",
  ];
  const METRIC = {
    spice: {
      key: "spiciness",
      label: "Spicy",
      sub: "how fast",
      icon: "flame",
      kind: "spice",
      words: SPICE_WORDS,
    },
    rowdy: {
      key: "rowdiness",
      label: "Rowdy",
      sub: "how technical",
      icon: "rough",
      kind: "rowdy",
      words: ROWDY_WORDS,
    },
  };

  /* ---------- vibe / category headline (NEVER derived from surface) ----------
     Surface type is its own attribute; this is just the playful headline tag. */
  function vibeOf(r) {
    const t = (r.startTime || "").split(":").map(Number)[0] || 0;
    const tags = (r.tags || []).map((s) => s.toLowerCase());
    const has = (w) => tags.some((x) => x.includes(w));
    if (has("disco") || has("costume"))
      return { icon: "sparkle", label: "Party", cls: "chip--fox" };
    if (has("beginner"))
      return { icon: "leaf", label: "Beginner", cls: "chip--moss" };
    if (t >= 19) return { icon: "moon", label: "Night ride", cls: "chip--sky" };
    if (r.distance >= 80 || r.spiciness >= 5)
      return { icon: "mountain", label: "Big day", cls: "chip--coral" };
    if (has("forage") || has("adventure"))
      return { icon: "leaf", label: "Adventure", cls: "chip--moss" };
    if (
      has("coffee") ||
      /coffee|caf|roaster/i.test(r.startLocation + r.rideName)
    )
      return { icon: "coffee", label: "Caf\u00e9", cls: "chip--amber" };
    return { icon: "leaf", label: "Social", cls: "chip--moss" };
  }

  /* ---------- creative tags (separate from surface) ---------- */
  // tag -> a friendly little icon (keyword matched)
  function tagIcon(tag) {
    const t = String(tag).toLowerCase();
    if (/coffee|caf|roaster|barista/.test(t)) return "coffee";
    if (/night|moon|dark/.test(t)) return "moon";
    if (/dawn|early|sunrise|morning/.test(t)) return "clock";
    if (/disco|costume|party|glitter/.test(t)) return "sparkle";
    if (/light/.test(t)) return "bulb";
    if (/taco|bakery|soft-serve|soft serve|snack|treat|food|scone/.test(t))
      return "snack";
    if (/forage|leaf|mushroom|berr/.test(t)) return "leaf";
    if (/big day|epic|climb|all-day|all day|hike|mountain|ridge/.test(t))
      return "mountain";
    if (/beginner|welcome|friendly/.test(t)) return "user";
    if (/no-drop|borrow|buddy|group/.test(t)) return "user";
    if (/quiet|road|tarmac|paved|lane/.test(t)) return "road";
    if (/tempo|quick|fast|brisk|sprint/.test(t)) return "flame";
    if (/pannier|bag|slow|weird|meander|adventure|explore/.test(t))
      return "leaf";
    return "tag";
  }
  function tagChips(r, max, exclude) {
    let tags = (r.tags || []).slice();
    if (exclude) {
      const ex = String(exclude).toLowerCase();
      tags = tags.filter((t) => t.toLowerCase() !== ex);
    }
    if (typeof max === "number") tags = tags.slice(0, max);
    return tags
      .map(
        (t) => `<span class="chip chip--tag">${icon(tagIcon(t))} ${t}</span>`,
      )
      .join("");
  }

  /* ---------- surfaces ---------- */
  function surfaceClass(s) {
    s = s.toLowerCase();
    if (s.includes("single") || s.includes("trail")) return "single";
    if (s.includes("dirt")) return "dirt";
    if (s.includes("gravel")) return "gravel";
    if (s.includes("path")) return "path";
    return "tarmac";
  }
  // unique, ordered list of surfaces present across rides (rough → smooth feel)
  const SURFACE_ORDER = ["Road", "Shared path", "Gravel", "Dirt", "Trail"];
  function allSurfaces(rides) {
    const set = new Set();
    rides.forEach((r) =>
      r.routeSurfaces
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => set.add(s)),
    );
    return SURFACE_ORDER.filter((s) => set.has(s)).concat(
      [...set].filter((s) => !SURFACE_ORDER.includes(s)),
    );
  }
  function allTags(rides) {
    const set = new Set();
    rides.forEach((r) => (r.tags || []).forEach((t) => set.add(t)));
    return [...set];
  }
  function rideSurfaces(r) {
    return r.routeSurfaces
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  function surfaceChips(str) {
    return str
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(
        (s) =>
          `<span class="chip"><span class="surf-dot surf-dot--${surfaceClass(s)}"></span>${s}</span>`,
      )
      .join("");
  }

  /* ---------- unified resource card (rides · routes · crews · posts) ---------- */
  function card(o) {
    o = o || {};
    return `<a class="vcard" href="${o.href || "#"}">
      <div class="vcard__bar"${o.color ? ` style="background:${o.color}"` : ""}></div>
      ${o.image ? `<img class="vcard__img" src="${o.image}" alt="" loading="lazy">` : ""}
      <div class="vcard__body">
        ${o.eyebrow ? `<div class="vcard__eyebrow">${o.eyebrow}</div>` : ""}
        <h3 class="vcard__name">${o.name || ""}</h3>
        ${o.meta ? `<div class="vcard__meta">${o.meta}</div>` : ""}
        ${o.desc ? `<p class="vcard__desc">${o.desc}</p>` : ""}
        ${o.strip ? `<div class="vcard__strip">${o.strip}</div>` : ""}
        ${o.chips ? `<div class="vcard__chips">${o.chips}</div>` : ""}
        ${o.go ? `<span class="vcard__go">${o.go}</span>` : ""}
      </div>
    </a>`;
  }
  function stat(value, unit) {
    return `<span class="vstat"><b>${value}</b>${unit ? " " + unit : ""}</span>`;
  }

  /* ---------- host(s) + crew(s): intelligently pluralized, optionally linked ---------- */
  function joinNames(arr) {
    if (!arr || !arr.length) return "";
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return arr[0] + " &amp; " + arr[1];
    return arr.slice(0, -1).join(", ") + " &amp; " + arr[arr.length - 1];
  }
  function hostsHtml(r, link) {
    const names =
      window.VeloData && VeloData.rideHosts
        ? VeloData.rideHosts(r)
        : [r.hostedBy];
    return joinNames(
      names.map((n) =>
        link
          ? `<a class="vlink" href="profile.html?u=${encodeURIComponent(n)}">${n}</a>`
          : n,
      ),
    );
  }

  /* ---------- per-type card builders (shared by resource pages + dashboard) ---------- */
  function spiceGlyphs(v) {
    return ["", "🫑", "🫑🌶️", "🫑🫑🌶️", "🫑🫑🌶️🌶️", "🌶️🌶️🌶️🌶️🌶️"][v] || "🫑";
  }
  function rowdyGlyphs(v) {
    return ["", "🥱", "🧘🧘", "🎉🎉🎉", "🎉🎉🎉🤯", "🤯🤯🤯🤯🤯"][v] || "🥱";
  }
  const KIND_COLOR = {
    Notice: "var(--amber-500)",
    Report: "var(--sky-500)",
    Chatter: "var(--moss-500)",
  };
  // surface-type colour coding (matches the surface dots in the filter legends)
  const SURF_COLOR = {
    tarmac: "var(--sky-500)",
    path: "var(--fern-200)",
    gravel: "var(--amber-500)",
    dirt: "var(--coral-500)",
    single: "var(--moss-600)",
  };
  function surfBarColor(surfStr) {
    const first = (surfStr || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)[0];
    return first
      ? SURF_COLOR[surfaceClass(first)] || "var(--ink)"
      : "var(--ink)";
  }
  const cards = {
    ride(r) {
      return card({
        href: `ride.html?id=${r.id}`,
        color: surfBarColor(r.routeSurfaces),
        eyebrow: `<span class="rt-time">${icon("clock")} ${fmtTime(r.startTime)}</span>`,
        name: r.rideName,
        meta: `${icon("user")} ${hostsHtml(r, false)} &nbsp;·&nbsp; ${icon("pin")} ${r.startLocation}`,
        desc: r.rideDescription,
        strip:
          `${stat(r.distance, "km")}${stat(r.elevationGain, "m")}` +
          `<span class="vstat vstat--emoji" data-term="Spicy" title="Spiciness ${r.spiciness}/5">${spiceGlyphs(r.spiciness)}</span>` +
          `<span class="vstat vstat--emoji" data-term="Rowdy" title="Rowdiness ${r.rowdiness}/5">${rowdyGlyphs(r.rowdiness)}</span>`,
        chips: tagChips(r, 3),
        go: `More details ${icon("arrow")}`,
      });
    },
    route(rt) {
      const pm = VeloData.providerMeta(rt.provider);
      return card({
        href: `route-detail.html?id=${rt.id}`,
        color: pm.color,
        eyebrow: `<span>${pm.label}</span><span class="spacer">in ${rt.saves} rides</span>`,
        name: rt.name,
        meta: `${icon("pin")} ${rt.area}`,
        strip:
          `${stat(rt.distance, "km")}${stat(rt.elevationGain, "m climb")}` +
          `<span class="vstat vstat--emoji" data-term="Rowdy" title="Rowdiness ${rt.rowdiness}/5">${rowdyGlyphs(rt.rowdiness)}</span>`,
        chips: surfaceChips(rt.surfaces),
        go: `View route ${icon("arrow")}`,
      });
    },
    crew(c) {
      const faces = VeloData.membersOf(c.id, 5)
        .map((n) => VeloData.avatar(n, 32, { link: false }))
        .join("");
      const upcoming = VeloData.ridesForCrew(c.id).length;
      return card({
        href: `crew.html?id=${c.id}`,
        name: c.name,
        meta: `${icon("cal")} ${c.cadence}`,
        desc: c.blurb,
        strip: `<span class="facestack">${faces}</span>${stat(c.members, "members")}`,
        chips: c.tags
          .map((t) => `<span class="chip chip--tag">${t}</span>`)
          .join(""),
        go: `${upcoming} ride${upcoming !== 1 ? "s" : ""} upcoming · View crew ${icon("arrow")}`,
      });
    },
    post(p) {
      const crew = VeloData.crewById(p.crew);
      return card({
        href: `post.html?id=${p.id}`,
        color: KIND_COLOR[p.kind] || "var(--ink)",
        image: p.image,
        eyebrow: `<span>${p.kind}</span><span class="spacer">${p.ago} ago</span>`,
        name: p.title,
        meta: `${VeloData.avatar(p.author, 22, { link: false })} ${p.author}${crew ? ` · ${crew.name}` : ""}`,
        desc: VeloData.L.md,
        go: `${p.replies} replies <span class="spacer"></span>Read post ${icon("arrow")}`,
      });
    },
  };

  /* ---------- shared partials ---------- */
  function nav(active) {
    const link = (href, label, key) =>
      `<li><a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
    return `
    <header class="site-nav">
      <div class="wrap site-nav__inner">
        <a class="brand" href="index.html">
          <span class="brand__mark">${I.bike}</span>
          <span class="brand__col">
            <span class="brand__word">velo<b>.party</b></span>
            <span class="brand__tag">All paces welcome</span>
          </span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav-links">
            ${link("index.html", "Home", "home")}
            ${link("rides.html", "Rides", "rides")}
            ${link("routes.html", "Routes", "routes")}
            ${link("crews.html", "Crews", "crews")}
            ${link("news.html", "News", "news")}
          </ul>
        </nav>
        <div class="nav-cta">
          <a class="btn btn--accent btn--sm" href="submit.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Add a ride</a>
          <div class="navnotif" id="navNotif">
            <button class="navbell" id="navBellBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Notifications"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="navbell__badge" id="navBellBadge" hidden></span></button>
            <div class="navnotif__pop" role="menu">
              <div class="navnotif__head"><span>Notifications</span><button type="button" id="notifReadAll" class="navnotif__readall">Mark all read</button></div>
              <div class="navnotif__list" id="navNotifList"></div>
              <a class="navnotif__foot" href="account-settings.html">Notification settings →</a>
            </div>
          </div>
          <div class="navmenu${active === "account" ? " navmenu--active" : ""}">
            <button class="navuser" id="navUserBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Your account">${(window.VELO_USER && window.VELO_USER.initials) || "AM"}</button>
            <div class="navmenu__pop" role="menu">
              <a class="navmenu__head" role="menuitem" href="profile.html">
                <span class="navmenu__name">${(window.VELO_USER && window.VELO_USER.name) || "Your account"}</span>
                <span class="navmenu__handle">${(window.VELO_USER && window.VELO_USER.handle) || ""}</span>
              </a>
              <a role="menuitem" href="profile.html">Profile</a>
              <a role="menuitem" href="account-settings.html">Settings</a>
              <div class="navmenu__sep"></div>
              <a role="menuitem" href="auth.html">Sign out</a>
            </div>
          </div>
        </div>
      </div>
    </header>`;
  }

  function footer() {
    return `
    <footer class="site-footer">
      <div class="wrap foot-grid">
        <div>
          <a class="brand foot-brand" href="index.html">
            <span class="brand__mark">${I.bike}</span>
            <span class="brand__col">
              <span class="brand__word">velo<b>.party</b></span>
              <span class="brand__tag">Social bike rides</span>
            </span>
          </a>
        </div>
        <div>
          <p class="eyebrow foot-col-title">Ride</p>
          <ul class="foot-nav">
            <li><a href="rides.html">Rides</a></li>
            <li><a href="routes.html">Routes</a></li>
            <li><a href="submit.html">Add a ride</a></li>
          </ul>
        </div>
        <div>
          <p class="eyebrow foot-col-title">Community</p>
          <ul class="foot-nav">
            <li><a href="crews.html">Crews</a></li>
            <li><a href="news.html">News</a></li>
            <li><a href="glossary.html">Glossary</a></li>
          </ul>
        </div>
        <div>
          <p class="eyebrow foot-col-title">Find us</p>
          <div class="foot-social">
            <a class="foot-soc" href="#" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg></a>
            <a class="foot-soc" href="#" aria-label="Strava club" title="Strava club"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3 4.5 15h3.6l2.4-4.9 2.4 4.9h3.5zM13.9 15l-1.6 3.2-1.6-3.2H8l4.3 6 4.3-6z"/></svg></a>
            <a class="foot-soc" href="#" aria-label="Signal group" title="Signal group"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z"/></svg></a>
            <a class="foot-soc" href="#" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.3 1.4-1.3h1.4V5.6c-.7-.1-1.4-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2H8.2V14h2.4v7z"/></svg></a>
            <a class="foot-soc" href="#" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a2.6 2.6 0 0 0-1.8-1.8C18.6 6 12 6 12 6s-6.6 0-8.2.4A2.6 2.6 0 0 0 2 8.2 27 27 0 0 0 1.7 12 27 27 0 0 0 2 15.8a2.6 2.6 0 0 0 1.8 1.8C5.4 18 12 18 12 18s6.6 0 8.2-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22.3 12 27 27 0 0 0 22 8.2ZM10 14.7V9.3l4.7 2.7z"/></svg></a>
            <a class="foot-soc" href="#" aria-label="Email newsletter" title="Email newsletter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></a>
          </div>
        </div>
      </div>
      <div class="wrap foot-meta">
        <span class="foot-seg">Built for the ❤️❤️❤️ of 🚲🚲🚲 <a class="foot-brandlink" href="https://www.velo.party">with <span class="foot-glyph">${I.bike}</span><span class="brand__word">velo<b>.party</b></span></a> by <a class="foot-byline" href="https://www.clm.dev">Chase&nbsp;May</a>.</span>
        <span class="foot-div" aria-hidden="true"></span>
        <span class="foot-seg">All paces welcome</span>
        <span class="foot-div" aria-hidden="true"></span>
        <span class="foot-seg">2026 © velo.party</span>
      </div>
    </footer>`;
  }

  /* ---------- units (user preference → locale fallback) ----------
     Settings page persists {units:'metric'|'imperial'} to velo:settings.
     If unset, fall back to the visitor's locale (US/MM/LR ≈ imperial). */
  function localeUsesImperial() {
    try {
      const loc =
        (navigator.languages && navigator.languages[0]) ||
        navigator.language ||
        "en-US";
      return /^en-US\b|-US$|^my\b|^en-LR\b/i.test(loc);
    } catch (_) {
      return false;
    }
  }
  function unitSystem() {
    try {
      const s = JSON.parse(localStorage.getItem("velo:settings") || "{}");
      if (s.units === "metric" || s.units === "imperial") return s.units;
    } catch (_) {}
    return localeUsesImperial() ? "imperial" : "metric";
  }
  const units = {
    system: unitSystem,
    distance(km, opt) {
      const imp = unitSystem() === "imperial";
      const n = imp ? Math.round(km * 0.621371) : km;
      const u = imp ? "mi" : "km";
      return opt && opt.unit === false ? String(n) : `${n}${u}`;
    },
    distanceUnit() {
      return unitSystem() === "imperial" ? "mi" : "km";
    },
    // climbing / elevation, stored in metres
    elevation(m, opt) {
      const imp = unitSystem() === "imperial";
      const n = imp ? Math.round((m * 3.28084) / 10) * 10 : m;
      const u = imp ? "ft" : "m";
      return opt && opt.unit === false ? String(n) : `${n}${u}`;
    },
    elevationUnit() {
      return unitSystem() === "imperial" ? "ft" : "m";
    },
  };

  /* ---------- week start (user preference → locale fallback) ----------
     Settings persists {weekMon:boolean} to velo:settings. If unset, use the
     visitor's locale (most of the world starts Monday; US/CA/JP/etc. Sunday). */
  function localeStartsMonday() {
    try {
      const loc = new Intl.Locale(navigator.language || "en-US");
      const wi = loc.weekInfo || (loc.getWeekInfo && loc.getWeekInfo());
      if (wi && wi.firstDay) return wi.firstDay === 1; // 1=Mon … 7=Sun
    } catch (_) {}
    try {
      const reg = (
        (navigator.language || "en-US").split("-")[1] || "US"
      ).toUpperCase();
      return ![
        "US",
        "CA",
        "JP",
        "MX",
        "PH",
        "BR",
        "IL",
        "KR",
        "SA",
        "EG",
        "ZA",
        "AU",
        "NZ",
        "CO",
        "PE",
        "VE",
        "IN",
        "HK",
        "TW",
      ].includes(reg);
    } catch (_) {
      return true;
    }
  }
  function weekStartsMonday() {
    try {
      const s = JSON.parse(localStorage.getItem("velo:settings") || "{}");
      if (typeof s.weekMon === "boolean") return s.weekMon;
    } catch (_) {}
    return localeStartsMonday();
  }

  /* ---------- map link (preferred map app → google default) ---------- */
  function mapProvider() {
    try {
      const s = JSON.parse(localStorage.getItem("velo:settings") || "{}");
      if (["google", "apple", "osm"].includes(s.mapApp)) return s.mapApp;
    } catch (_) {}
    return "google";
  }
  function mapUrl(q) {
    const e = encodeURIComponent(q);
    switch (mapProvider()) {
      case "apple":
        return `https://maps.apple.com/?q=${e}`;
      case "osm":
        return `https://www.openstreetmap.org/search?query=${e}`;
      default:
        return `https://www.google.com/maps/search/?api=1&query=${e}`;
    }
  }

  /* ---------- ride sort + soonest ---------- */
  function byDate(a, b) {
    const da = a.rideDate + (a.startTime || ""),
      db = b.rideDate + (b.startTime || "");
    return da < db ? -1 : da > db ? 1 : 0;
  }

  /* ---------- account dropdown (delegated; nav injected after load) ---------- */
  document.addEventListener("click", function (e) {
    const menu = document.querySelector(".navmenu");
    if (!menu) return;
    const btn = e.target.closest("#navUserBtn");
    if (btn) {
      e.preventDefault();
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      return;
    }
    if (menu.classList.contains("open") && !e.target.closest(".navmenu__pop")) {
      menu.classList.remove("open");
      const b = document.getElementById("navUserBtn");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    const menu = document.querySelector(".navmenu.open");
    if (menu) {
      menu.classList.remove("open");
      const b = document.getElementById("navUserBtn");
      if (b) b.setAttribute("aria-expanded", "false");
    }
    const nt = document.querySelector(".navnotif.open");
    if (nt) {
      nt.classList.remove("open");
      const b = document.getElementById("navBellBtn");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- notifications (bell dropdown; crew invites + activity) ---------- */
  const NOTIF_IC = {
    invite:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    ride: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17l4-7h5l3 7M10 10l-1-3H7"/></svg>',
    comment:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z"/></svg>',
    admin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21l-4.9-2.6.9-5.5-4-3.9L9.5 8z"/></svg>',
  };
  let NST;
  try {
    NST = JSON.parse(localStorage.getItem("velo:notifs") || "{}");
  } catch (_) {
    NST = {};
  }
  NST.handled = NST.handled || {};
  NST.read = NST.read || [];
  function saveNST() {
    try {
      localStorage.setItem("velo:notifs", JSON.stringify(NST));
    } catch (_) {}
  }
  function notifSeed() {
    const C = window.VELO_CREWS || [];
    const nm = (i) => (C[i] && C[i].name) || "a crew";
    const id = (i) => (C[i] && C[i].id) || "";
    return [
      {
        id: "inv1",
        type: "invite",
        crewId: id(2),
        html: `<b>Pia Lund</b> invited you to join <b>${nm(2)}</b>`,
        time: "2h",
      },
      {
        id: "inv2",
        type: "invite",
        crewId: id(3),
        html: `<b>Theo Marsh</b> invited you to join <b>${nm(3)}</b>`,
        time: "1d",
      },
      {
        id: "rd1",
        type: "ride",
        href: "ride.html?id=2",
        html: `New ride from <b>${nm(0)}</b> — <b>Beginners' Big Loop</b>`,
        time: "5h",
      },
      {
        id: "cm1",
        type: "comment",
        href: "post.html?id=0#r0",
        html: `<b>Eli Frost</b> replied to your post`,
        time: "1d",
      },
      {
        id: "ad1",
        type: "admin",
        href: "crew-settings.html",
        html: `You're now an admin of <b>${nm(0)}</b>`,
        time: "3d",
      },
    ];
  }
  function renderNotifs() {
    const listEl = document.getElementById("navNotifList");
    if (!listEl) return;
    const items = notifSeed().filter(
      (n) => !(n.type === "invite" && NST.handled[n.id]),
    );
    let unread = 0;
    listEl.innerHTML =
      items
        .map((n) => {
          const handled = NST.handled[n.id];
          const isRead = NST.read.includes(n.id) || !!handled;
          if (!isRead) unread++;
          const tag = n.href ? "a" : "div";
          const href = n.href ? ` href="${n.href}"` : "";
          let actions = "";
          if (n.type === "invite") {
            actions = `<div class="notif__act">
          <button class="btn btn--mint btn--sm" data-nact="accept" data-nid="${n.id}" data-crew="${n.crewId || ""}">Accept</button>
          <button class="btn btn--sm" data-nact="decline" data-nid="${n.id}">Decline</button>
        </div>`;
          }
          return `<${tag} class="notif notif--${n.type} ${isRead ? "" : "notif--unread"}"${href} data-nid="${n.id}">
        <span class="notif__ic notif__ic--${n.type}">${NOTIF_IC[n.type] || ""}</span>
        <span class="notif__bd"><span class="notif__tx">${n.html}</span><span class="notif__tm">${n.time} ago</span>${actions}</span>
      </${tag}>`;
        })
        .join("") || `<div class="notif__empty">You're all caught up 🎉</div>`;
    const badge = document.getElementById("navBellBadge");
    if (badge) {
      if (unread > 0) {
        badge.hidden = false;
        badge.textContent = unread > 9 ? "9+" : unread;
      } else badge.hidden = true;
    }
  }
  document.addEventListener("click", function (e) {
    const wrap = document.querySelector(".navnotif");
    if (!wrap) return;
    const bell = e.target.closest("#navBellBtn");
    if (bell) {
      e.preventDefault();
      const open = wrap.classList.toggle("open");
      bell.setAttribute("aria-expanded", open);
      const m = document.querySelector(".navmenu.open");
      if (m) {
        m.classList.remove("open");
        const ub = document.getElementById("navUserBtn");
        if (ub) ub.setAttribute("aria-expanded", "false");
      }
      return;
    }
    const act = e.target.closest("[data-nact]");
    if (act) {
      e.preventDefault();
      const nid = act.dataset.nid;
      if (act.dataset.nact === "accept") {
        NST.handled[nid] = "accepted";
        const cid = act.dataset.crew;
        if (cid && window.VELO_USER) {
          VELO_USER.crews = VELO_USER.crews || [];
          if (!VELO_USER.crews.includes(cid)) VELO_USER.crews.push(cid);
        }
      } else if (act.dataset.nact === "decline") {
        NST.handled[nid] = "declined";
      }
      saveNST();
      renderNotifs();
      return;
    }
    if (e.target.closest("#notifReadAll")) {
      e.preventDefault();
      notifSeed().forEach((n) => {
        if (!NST.read.includes(n.id)) NST.read.push(n.id);
      });
      saveNST();
      renderNotifs();
      return;
    }
    const notif = e.target.closest(".notif");
    if (notif) {
      const id = notif.dataset.nid;
      if (id && !NST.read.includes(id)) {
        NST.read.push(id);
        saveNST();
      }
      return;
    }
    if (wrap.classList.contains("open") && !e.target.closest(".navnotif")) {
      wrap.classList.remove("open");
      const b = document.getElementById("navBellBtn");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("DOMContentLoaded", renderNotifs);

  /* ---------- shared pill-dropdown control (sort / single-select filter) ---------- */
  function pillSelect(opts) {
    const def =
      opts.defaultValue != null
        ? opts.defaultValue
        : opts.options[0] && opts.options[0].value;
    let value = opts.value != null ? opts.value : def;
    const wrap = document.createElement("div");
    wrap.className = "tmenu";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tbtn";
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", "false");
    const pop = document.createElement("div");
    pop.className = "tmenu__pop";
    pop.setAttribute("role", "menu");
    const curLabel = () => {
      const o = opts.options.find((o) => o.value === value);
      return o ? o.label : "";
    };
    const isDefault = () => value === def;
    function paintBtn() {
      btn.innerHTML = `${opts.icon || ""}<span>${opts.label}</span>${!isDefault() ? `<span class="tbtn__val">${curLabel()}</span>` : ""}`;
      btn.classList.toggle("is-active", !isDefault());
    }
    function paintPop() {
      pop.innerHTML = opts.options
        .map(
          (o) =>
            `<button type="button" role="menuitemradio" data-v="${o.value}" aria-checked="${o.value === value}">${o.label}</button>`,
        )
        .join("");
    }
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    pop.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      value = b.dataset.v;
      paintPop();
      paintBtn();
      wrap.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      opts.onChange && opts.onChange(value);
    });
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    wrap.appendChild(btn);
    wrap.appendChild(pop);
    paintBtn();
    paintPop();
    return {
      el: wrap,
      get: () => value,
      set: (v) => {
        value = v;
        paintPop();
        paintBtn();
      },
    };
  }
  const SORT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11M4 12h7M4 17h4"/><path d="M18 8v11M18 19l-3-3M18 19l3-3"/></svg>`;

  window.Velo = {
    MONTHS,
    DOW,
    DOW_LONG,
    MON_LONG,
    part,
    fmtTime,
    fmtTimeParts,
    icon,
    vibeOf,
    tagChips,
    surfaceChips,
    surfaceClass,
    cards,
    SPICE_WORDS,
    ROWDY_WORDS,
    METRIC,
    allSurfaces,
    allTags,
    rideSurfaces,
    nav,
    footer,
    byDate,
    units,
    weekStartsMonday,
    mapUrl,
    pillSelect,
    SORT_ICON,
  };
})();
