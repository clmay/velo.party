document.getElementById("nav").innerHTML = Velo.nav("crews");
document.getElementById("footer").innerHTML = Velo.footer();

const crewCard = Velo.cards.crew;
const crewTags = [...new Set(VELO_CREWS.flatMap((c) => c.tags))];
const memberCounts = VELO_CREWS.map((c) => c.members);
const memMin = Math.floor(Math.min(...memberCounts) / 10) * 10,
  memMax = Math.ceil(Math.max(...memberCounts) / 10) * 10;
const upcomingCount = (c) => VeloData.ridesForCrew(c.id).length;

const bar = Velo.resourceBar({
  search: {
    placeholder: "Search crews",
    text: (c) => `${c.name} ${c.blurb} ${c.tags.join(" ")}`,
  },
  filters: [
    {
      key: "mine",
      label: "Quick views",
      type: "multi",
      inline: true,
      span: "full",
      options: [{ value: "mine", label: "My crews" }],
      get: (c) => ((VELO_USER.crews || []).includes(c.id) ? ["mine"] : []),
    },
    {
      group: "The crew",
      key: "tags",
      label: "Vibes",
      type: "multi",
      tags: true,
      options: crewTags.map((t) => ({ value: t, label: t })),
      get: (c) => c.tags,
    },
    {
      group: "The crew",
      key: "members",
      label: "Crew size",
      type: "range",
      min: memMin,
      max: memMax,
      step: 10,
      format: (v) => v + "",
      get: (c) => c.members,
    },
  ],
  sort: {
    default: "members",
    options: [
      { value: "members", label: "Most members" },
      { value: "members-asc", label: "Fewest members" },
      { value: "active", label: "Most rides upcoming" },
      { value: "az", label: "A\u2013Z" },
    ],
  },
  add: { label: "Add a crew", href: "new-crew.html" },
  countNoun: ["crew", "crews"],
  onChange: render,
});
document.getElementById("bar").appendChild(bar.el);
function render() {
  let list = VELO_CREWS.filter(bar.passes);
  const sort = bar.sortValue();
  if (sort === "members")
    list = list.slice().sort((a, b) => b.members - a.members);
  else if (sort === "members-asc")
    list = list.slice().sort((a, b) => a.members - b.members);
  else if (sort === "active")
    list = list.slice().sort((a, b) => upcomingCount(b) - upcomingCount(a));
  else list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  document.getElementById("grid").innerHTML = list.length
    ? list.map(crewCard).join("")
    : `<p class="filter-empty">No crews match your filters.</p>`;
  bar.setCount(list.length, VELO_CREWS.length);
}
render();
