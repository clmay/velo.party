document.getElementById("nav").innerHTML = Velo.nav("routes");
document.getElementById("footer").innerHTML = Velo.footer();

const SURF_ORDER = ["Road", "Shared path", "Gravel", "Dirt", "Trail"];
const presentSurf = SURF_ORDER.filter((s) =>
  VELO_ROUTES.some((r) => r.surfaces.includes(s)),
);
const dists = VELO_ROUTES.map((r) => r.distance),
  climbs = VELO_ROUTES.map((r) => r.elevationGain);
const distMin = Math.floor(Math.min(...dists) / 5) * 5,
  distMax = Math.ceil(Math.max(...dists) / 5) * 5;
const climbMax = Math.ceil(Math.max(...climbs) / 100) * 100;
const rtSurfaces = (r) =>
  r.surfaces
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const crewName = (r) => {
  const c = VeloData.crewById(r.crew);
  return c ? c.name : "";
};
const SURF_COLOR = {
  tarmac: "var(--sky-500)",
  path: "var(--fern-200)",
  gravel: "var(--amber-500)",
  dirt: "var(--coral-500)",
  single: "var(--moss-600)",
};

const bar = Velo.resourceBar({
  search: {
    placeholder: "Search routes",
    text: (r) => `${r.name} ${r.area} ${crewName(r)}`,
  },
  filters: [
    {
      key: "mine",
      label: "Quick views",
      type: "multi",
      inline: true,
      span: "full",
      options: [{ value: "mine", label: "My routes" }],
      get: (r) =>
        (VELO_USER.savedRoutes || []).includes(r.id) ? ["mine"] : [],
    },
    {
      group: "The route",
      key: "provider",
      label: "Source",
      type: "multi",
      options: ["Strava", "Komoot", "RideWithGPS"].map((p) => ({
        value: p,
        label: VeloData.providerMeta(p).label,
        dot: VeloData.providerMeta(p).color,
      })),
      get: (r) => r.provider,
    },
    {
      group: "The route",
      key: "surface",
      label: "Surface",
      type: "multi",
      options: presentSurf.map((s) => ({
        value: s,
        label: s,
        dot: SURF_COLOR[Velo.surfaceClass(s)],
      })),
      get: (r) => rtSurfaces(r),
    },
    {
      group: "The route",
      key: "distance",
      label: "Distance",
      type: "range",
      min: distMin,
      max: distMax,
      step: 5,
      format: (v) => v + " km",
      get: (r) => r.distance,
    },
    {
      group: "The route",
      key: "climb",
      label: "Climb",
      type: "range",
      min: 0,
      max: climbMax,
      step: 50,
      format: (v) => v + " m",
      get: (r) => r.elevationGain,
    },
    {
      group: "The route",
      key: "rowdy",
      label: "Rowdiness",
      note: "Terrain",
      type: "range",
      klass: "rng--rowdy",
      min: 1,
      max: 5,
      step: 1,
      format: (v) =>
        `${v} <span class="word">${Velo.ROWDY_WORDS[v] || ""}</span>`,
      get: (r) => r.rowdiness,
    },
  ],
  sort: {
    default: "saved",
    options: [
      { value: "saved", label: "Most saved" },
      { value: "dist-desc", label: "Longest" },
      { value: "dist-asc", label: "Shortest" },
      { value: "climb", label: "Most climbing" },
      { value: "az", label: "A\u2013Z" },
    ],
  },
  add: { label: "Add a route", href: "new-route.html" },
  countNoun: ["route", "routes"],
  onChange: render,
});
document.getElementById("bar").appendChild(bar.el);

const routeCard = Velo.cards.route;

function render() {
  let list = VELO_ROUTES.filter(bar.passes);
  const sort = bar.sortValue();
  if (sort === "saved") list = list.slice().sort((a, b) => b.saves - a.saves);
  else if (sort === "dist-desc")
    list = list.slice().sort((a, b) => b.distance - a.distance);
  else if (sort === "dist-asc")
    list = list.slice().sort((a, b) => a.distance - b.distance);
  else if (sort === "climb")
    list = list.slice().sort((a, b) => b.elevationGain - a.elevationGain);
  else list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  document.getElementById("grid").innerHTML = list.length
    ? list.map(routeCard).join("")
    : `<p class="filter-empty">No routes match your filters.</p>`;
  bar.setCount(list.length, VELO_ROUTES.length);
}
render();
