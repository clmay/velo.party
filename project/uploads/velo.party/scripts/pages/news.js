document.getElementById("nav").innerHTML = Velo.nav("news");
document.getElementById("footer").innerHTML = Velo.footer();

const KIND_COLOR = {
  Notice: "var(--amber-500)",
  Report: "var(--sky-500)",
  Chatter: "var(--moss-500)",
};
const crewName = (p) => {
  const c = VeloData.crewById(p.crew);
  return c ? c.name : "";
};
function agoHours(s) {
  const m = String(s).match(/(\d+)\s*([hd])/);
  if (!m) return 0;
  return m[2] === "d" ? +m[1] * 24 : +m[1];
}

const kinds = ["Notice", "Report", "Chatter"];
const crewIds = [...new Set(VELO_NEWS.map((p) => p.crew))];
const bar = Velo.resourceBar({
  search: {
    placeholder: "Search posts",
    text: (p) => `${p.title} ${p.author} ${crewName(p)}`,
  },
  filters: [
    {
      key: "mine",
      label: "Quick views",
      type: "multi",
      inline: true,
      span: "full",
      options: [
        { value: "mine", label: "My posts" },
        { value: "crews", label: "My crews' posts" },
      ],
      get: (p) => {
        const t = [];
        if (p.author === VELO_USER.name) t.push("mine");
        if ((VELO_USER.crews || []).includes(p.crew)) t.push("crews");
        return t;
      },
    },
    {
      group: "The post",
      key: "kind",
      label: "Type",
      type: "multi",
      options: kinds.map((k) => ({ value: k, label: k, dot: KIND_COLOR[k] })),
      get: (p) => p.kind,
    },
    {
      group: "The post",
      key: "crew",
      label: "Crew",
      type: "multi",
      dropdown: true,
      options: crewIds.map((id) => {
        const c = VeloData.crewById(id);
        return { value: id, label: c ? c.name : id };
      }),
      get: (p) => p.crew,
    },
  ],
  sort: {
    default: "newest",
    options: [
      { value: "newest", label: "Newest" },
      { value: "replies", label: "Most replies" },
      { value: "oldest", label: "Oldest" },
    ],
  },
  add: { label: "Add a post", href: "new-post.html" },
  countNoun: ["post", "posts"],
  onChange: render,
});
document.getElementById("bar").appendChild(bar.el);

const postCard = Velo.cards.post;

let lastList = [];
function render() {
  let list = VELO_NEWS.filter(bar.passes);
  const sort = bar.sortValue();
  if (sort === "replies")
    list = list.slice().sort((a, b) => b.replies - a.replies);
  else if (sort === "oldest")
    list = list.slice().sort((a, b) => agoHours(b.ago) - agoHours(a.ago));
  else list = list.slice().sort((a, b) => agoHours(a.ago) - agoHours(b.ago));
  lastList = list;
  layoutFeed();
  bar.setCount(list.length, VELO_NEWS.length);
}
// fixed-width columns, cards flow left-to-right (locale-aware via document direction),
// free heights so rows don't align horizontally
function layoutFeed() {
  const feed = document.getElementById("feed");
  if (!lastList.length) {
    feed.className = "feed-empty";
    feed.innerHTML = `<p class="filter-empty">No updates match your filters.</p>`;
    return;
  }
  feed.className = "feed-masonry";
  const W = feed.clientWidth || feed.parentElement.clientWidth || 1000;
  const target = 360,
    gap = 20;
  const N = Math.max(1, Math.min(3, Math.floor((W + gap) / (target + gap))));
  const cols = Array.from({ length: N }, () => {
    const d = document.createElement("div");
    d.className = "mascol";
    return d;
  });
  lastList.forEach((p, i) => {
    const wrap = document.createElement("div");
    wrap.innerHTML = postCard(p);
    cols[i % N].appendChild(wrap.firstElementChild);
  });
  feed.innerHTML = "";
  cols.forEach((c) => feed.appendChild(c));
}
render();
let _rt;
window.addEventListener("resize", () => {
  clearTimeout(_rt);
  _rt = setTimeout(layoutFeed, 150);
});
