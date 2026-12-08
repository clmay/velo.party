document.getElementById("nav").innerHTML = Velo.nav("home");
document.getElementById("footer").innerHTML = Velo.footer();

// soonest rides
const soon = [...VELO_RIDES].sort(Velo.byDate).slice(0, 5);
document.getElementById("soonList").innerHTML = soon
  .map((r) => {
    const d = Velo.part(r.rideDate);
    const tp = Velo.fmtTimeParts(r.startTime);
    return `<a class="soonrow" href="ride.html?id=${r.id}">
      <span class="sdate">
        <span class="sdate__dow">${Velo.DOW[d.getDay()]}</span>
        <b>${d.getDate()}</b>
        <span class="sdate__mon">${Velo.MONTHS[d.getMonth()]}</span>
      </span>
      <span class="stime"><b>${tp.time}</b>${tp.ap ? `<span class="stime__ap">${tp.ap}</span>` : ""}</span>
      <span class="sbody">
        <span class="sname">${r.rideName}</span>
        <span class="stags">${Velo.tagChips(r)}<span class="stags__more chip chip--tag" style="display:none"></span></span>
      </span>
      <span class="sstats">
        <span class="srow"><span class="srow__k">Distance</span><span class="srow__v">${Velo.units.distance(r.distance, { unit: false })} <small>${Velo.units.distanceUnit()}</small></span></span>
        <span class="srow"><span class="srow__k">Climb</span><span class="srow__v">${Velo.units.elevation(r.elevationGain, { unit: false })} <small>${Velo.units.elevationUnit()}</small></span></span>
      </span>
    </a>`;
  })
  .join("");

// fit tags to a single line, collapsing the overflow into a "+N" chip
function fitTags(el) {
  const more = el.querySelector(".stags__more");
  const chips = [...el.querySelectorAll(".chip")].filter((c) => c !== more);
  if (!chips.length) {
    if (more) more.style.display = "none";
    return;
  }
  const gap = parseFloat(getComputedStyle(el).gap) || 5;
  const avail = el.clientWidth;
  chips.forEach((c) => (c.style.display = ""));
  if (more) more.style.display = "none";
  let used = 0,
    fit = 0;
  for (let i = 0; i < chips.length; i++) {
    const add = (i ? gap : 0) + chips[i].offsetWidth;
    if (used + add <= avail) {
      used += add;
      fit++;
    } else break;
  }
  if (fit < chips.length && more) {
    more.style.display = "";
    more.textContent = `+${chips.length - fit}`;
    const moreW = more.offsetWidth;
    used = 0;
    fit = 0;
    for (let i = 0; i < chips.length; i++) {
      const add = (i ? gap : 0) + chips[i].offsetWidth;
      if (used + add + gap + moreW <= avail) {
        used += add;
        fit++;
      } else break;
    }
    chips.forEach((c, i) => (c.style.display = i < fit ? "" : "none"));
    more.textContent = `+${chips.length - fit}`;
  }
}
function fitAllTags() {
  document.querySelectorAll("#soonList .stags").forEach(fitTags);
}
requestAnimationFrame(fitAllTags);
let _ft;
window.addEventListener("resize", () => {
  clearTimeout(_ft);
  _ft = setTimeout(fitAllTags, 120);
});
const hub = [
  {
    name: "Rides",
    href: "rides.html",
    count: `${VELO_RIDES.length} upcoming`,
    bar: "var(--coral-500)",
  },
  {
    name: "Routes",
    href: "routes.html",
    count: `${VELO_ROUTES.length} saved routes`,
    bar: "var(--sky-500)",
  },
  {
    name: "Crews",
    href: "crews.html",
    count: `${VELO_CREWS.length} crews near you`,
    bar: "var(--moss-500)",
  },
  {
    name: "Posts",
    href: "news.html",
    count: `${VELO_NEWS.length} new posts`,
    bar: "var(--amber-500)",
  },
];
document.getElementById("hub").innerHTML = hub
  .map(
    (h) => `
    <a class="hubcard" href="${h.href}">
      <span class="hubcard__bar" style="background:${h.bar}"></span>
      <span class="hubcard__body">
        <span class="hubcard__name">${h.name}</span>
        <span class="hubcard__count">${h.count}</span>
        <span class="hubcard__go">Open ${Velo.icon("arrow")}</span>
      </span>
    </a>`,
  )
  .join("");
