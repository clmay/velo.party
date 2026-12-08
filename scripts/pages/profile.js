const U = VELO_USER;
document.getElementById("nav").innerHTML = Velo.nav("account");
document.getElementById("footer").innerHTML = Velo.footer();

const PKEY = "velo:profile";
const DEFAULT_BIO =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.";
let P = { name: U.name, handle: U.handle, area: U.area, bio: DEFAULT_BIO };
try {
  const saved = JSON.parse(localStorage.getItem(PKEY) || "{}");
  P = Object.assign(P, saved);
} catch (_) {}

// viewing your own profile, or another rider's public profile via ?u=Name
const uParam = new URLSearchParams(location.search).get("u");
const viewingSelf = !uParam || uParam === U.name;
if (!viewingSelf) {
  P = {
    name: uParam,
    handle: "@" + uParam.toLowerCase().replace(/[^a-z0-9]+/g, ""),
    area: "",
    bio: DEFAULT_BIO,
  };
  document.body.classList.add("viewing-other");
}
const otherRides = viewingSelf
  ? []
  : VELO_RIDES.filter(
      (r) =>
        VeloData.rideHosts(r).includes(P.name) ||
        VeloData.attendeesOf(r.id, 8).includes(P.name),
    ).sort(Velo.byDate);
const otherCrews = viewingSelf
  ? []
  : VELO_CREWS.filter((c) =>
      VeloData.membersOf(c.id, 200).includes(P.name),
    ).map((c) => c.id);
const otherPosts = viewingSelf
  ? []
  : VELO_NEWS.filter((p) => p.author === P.name);

function renderHero() {
  document.getElementById("avatar").innerHTML = VeloData.avatar(P.name, 150, {
    link: false,
  });
  document.getElementById("eyebrow").textContent = P.handle;
  document.getElementById("name").textContent = P.name;
  if (viewingSelf) {
    const jd = new Date(`${U.joined}-03-15T12:00:00`);
    document.getElementById("meta").innerHTML =
      `${Velo.icon("cal")} Joined ${jd.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}`;
  } else {
    document.getElementById("meta").innerHTML =
      `${Velo.icon("pin")} Rider on velo.party`;
  }
  document.getElementById("bio").textContent = P.bio;
  const fn = P.name.split(" ")[0] || P.name;
  document.getElementById("ridesTitle").textContent = `${fn}'s rides`;
  document.getElementById("routesTitle").textContent = `${fn}'s routes`;
  document.getElementById("crewsTitle").textContent = `${fn}'s crews`;
  document.getElementById("postsTitle").textContent = `${fn}'s posts`;
  const psMine = document.querySelector('#postSeg button[data-v="mine"]');
  if (psMine) psMine.textContent = `${fn}'s`;
  const psCrews = document.querySelector('#postSeg button[data-v="crews"]');
  if (psCrews) psCrews.textContent = `${fn}'s crews`;
}
renderHero();

/* ---- stats ---- */
const STAT_COLORS = [
  "var(--coral-500)",
  "var(--moss-500)",
  "var(--amber-500)",
  "var(--sky-500)",
  "var(--foxglove-500)",
];
const stats = viewingSelf
  ? [
      { n: U.rsvps.length, lab: "Going", href: "#rides" },
      { n: U.hosting.length, lab: "Hosting", href: "#rides" },
      { n: U.savedRoutes.length, lab: "Routes", href: "#routes" },
      { n: U.crews.length, lab: "Crews", href: "#crews" },
      { n: (U.posts || []).length, lab: "Posts", href: "#posts" },
    ]
  : [
      { n: otherRides.length, lab: "Rides", href: "#rides" },
      { n: otherCrews.length, lab: "Crews", href: "#crews" },
      { n: otherPosts.length, lab: "Posts", href: "#posts" },
    ];
document.getElementById("stats").innerHTML = stats
  .map(
    (s, i) =>
      `<a class="pstat" href="${s.href}">
      <div class="pstat__bar" style="background:${STAT_COLORS[i % STAT_COLORS.length]}"></div>
      <div class="pstat__body"><div class="pstat__n">${s.n}</div><div class="pstat__lab">${s.lab}</div></div>
    </a>`,
  )
  .join("");
document
  .querySelectorAll(".pl-arrow")
  .forEach((e) => (e.innerHTML = Velo.icon("arrow")));

/* ---- each section shows the user's own items, with the shared cards ---- */
const rideById = (id) => VELO_RIDES.find((r) => r.id === id);
function fillGrid(gid, items, cardFn, empty) {
  const el = document.getElementById(gid);
  const list = items.filter(Boolean);
  el.innerHTML = list.length
    ? list.map(cardFn).join("")
    : `<p class="filter-empty">${empty}</p>`;
}
const goingRides = U.rsvps.map(rideById).filter(Boolean);
const hostingRides = U.hosting.map(rideById).filter(Boolean);
function renderRides(v) {
  const list = !viewingSelf
    ? otherRides
    : v === "going"
      ? goingRides
      : v === "hosting"
        ? hostingRides
        : [
            ...new Map(
              [...goingRides, ...hostingRides].map((r) => [r.id, r]),
            ).values(),
          ].sort(Velo.byDate);
  const el = document.getElementById("grid-rides");
  el.innerHTML = list.length
    ? list.map(Velo.cards.ride).join("")
    : `<p class="filter-empty">No rides yet.${viewingSelf ? ` <a href="rides.html">Find one \u2192</a>` : ""}</p>`;
}
renderRides("all");
document.getElementById("rideSeg").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document
    .querySelectorAll("#rideSeg button")
    .forEach((x) => x.setAttribute("aria-pressed", x === b));
  renderRides(b.dataset.v);
});
fillGrid(
  "grid-routes",
  (viewingSelf ? U.savedRoutes : []).map(VeloData.routeById),
  Velo.cards.route,
  viewingSelf
    ? `No saved routes yet. <a href="routes.html">Explore routes \u2192</a>`
    : `No public routes.`,
);
fillGrid(
  "grid-crews",
  (viewingSelf ? U.crews : otherCrews).map(VeloData.crewById),
  Velo.cards.crew,
  `No crews yet.${viewingSelf ? ` <a href="crews.html">Browse crews \u2192</a>` : ""}`,
);
const minePosts = VELO_NEWS.filter((p) => p.author === P.name);
const crewPostsP = VELO_NEWS.filter((p) =>
  (viewingSelf ? U.crews : otherCrews || []).includes(p.crew),
);
function renderPosts(v) {
  const list = !viewingSelf
    ? minePosts
    : v === "mine"
      ? minePosts
      : v === "crews"
        ? crewPostsP
        : [
            ...new Map(
              [...minePosts, ...crewPostsP].map((p) => [p.id, p]),
            ).values(),
          ];
  const el = document.getElementById("grid-posts");
  el.innerHTML = list.length
    ? list.map(Velo.cards.post).join("")
    : `<p class="filter-empty">No posts yet.${viewingSelf ? ` <a href="news.html">Share an update \u2192</a>` : ""}</p>`;
}
(function () {
  const pv = new URLSearchParams(location.search).get("posts");
  const v = ["mine", "crews", "combined"].includes(pv) ? pv : "mine";
  renderPosts(v);
  document
    .querySelectorAll("#postSeg button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
})();
document.getElementById("postSeg").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document
    .querySelectorAll("#postSeg button")
    .forEach((x) => x.setAttribute("aria-pressed", x === b));
  renderPosts(b.dataset.v);
});

/* ---- riding buddies: 6-wide grid that fills the header height, +N when it overflows ---- */
if (viewingSelf) {
  const allBuddies = VeloData.buddies();
  const buddyStack = document.getElementById("buddyStack");
  document.getElementById("buddyNote").textContent = allBuddies.length
    ? `${allBuddies.length} riders you've shared a ride with`
    : "Ride together to meet your crew";
  function buddyAvatarHTML(b) {
    return `<span class="pb__av" title="${b.name} · ${b.shared} ride${b.shared !== 1 ? "s" : ""} together">${VeloData.avatar(b.name, 30)}</span>`;
  }
  function layoutBuddies() {
    const aside = document.querySelector(".phero__buddies");
    const title = aside.querySelector(".pb__title");
    const note = document.getElementById("buddyNote");
    const cs = getComputedStyle(aside);
    const padV = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const gap = parseFloat(cs.rowGap || cs.gap) || 13;
    const avail =
      aside.clientHeight -
      padV -
      title.offsetHeight -
      note.offsetHeight -
      gap * 2;
    const COLS = 6,
      AV = 30,
      RGAP = 6,
      rowH = AV + RGAP;
    const rows = Math.max(2, Math.floor((avail + RGAP) / rowH));
    const cap = COLS * rows;
    let shown, extra;
    if (allBuddies.length <= cap) {
      shown = allBuddies;
      extra = 0;
    } else {
      shown = allBuddies.slice(0, cap - 1);
      extra = allBuddies.length - shown.length;
    }
    buddyStack.innerHTML =
      shown.map(buddyAvatarHTML).join("") +
      (extra > 0
        ? `<span class="pb__count" title="${extra} more">+${extra}</span>`
        : "");
  }
  layoutBuddies();
  window.addEventListener("resize", () => {
    clearTimeout(window.__bl);
    window.__bl = setTimeout(layoutBuddies, 150);
  });
}

/* ---- edit profile ---- */
const modal = document.getElementById("editModal");
const form = document.getElementById("pmForm");
function openModal() {
  form.name.value = P.name;
  form.handle.value = P.handle;
  form.area.value = P.area;
  form.bio.value = P.bio;
  modal.hidden = false;
  setTimeout(() => form.name.focus(), 30);
}
function closeModal() {
  modal.hidden = true;
}
document.getElementById("editBtn").addEventListener("click", (e) => {
  e.preventDefault();
  openModal();
});
document.getElementById("pmClose").addEventListener("click", closeModal);
document.getElementById("pmCancel").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let handle = form.handle.value.trim();
  if (handle && handle[0] !== "@") handle = "@" + handle;
  P = {
    name: form.name.value.trim() || P.name,
    handle: handle || P.handle,
    area: form.area.value.trim() || P.area,
    bio: form.bio.value.trim() || P.bio,
  };
  try {
    localStorage.setItem(PKEY, JSON.stringify(P));
  } catch (_) {}
  renderHero();
  closeModal();
});
