const id = new URLSearchParams(location.search).get("id") || VELO_CREWS[0].id;
const c = VeloData.crewById(id) || VELO_CREWS[0];
document.title = c.name + " — velo.party";

document.getElementById("nav").innerHTML = Velo.nav("crews");
document.getElementById("footer").innerHTML = Velo.footer();

document.getElementById("name").textContent = c.name;
document.getElementById("crewSettingsLink").href =
  `crew-settings.html?id=${c.id}`;
document.getElementById("manageMembersLink").href =
  `crew-settings.html?id=${c.id}#members`;
document.getElementById("meta").innerHTML =
  `${Velo.icon("cal")} ${c.cadence} · ${c.members} members`;
document.getElementById("about").textContent = VeloData.L.lg;

// posts by this crew's members (or attributed to the crew)
const memberSet = new Set(VeloData.membersOf(c.id, 200));
const crewPosts = VELO_NEWS.filter(
  (p) => p.crew === c.id || memberSet.has(p.author),
);
document.getElementById("crewPosts").innerHTML = crewPosts.length
  ? crewPosts.map(Velo.cards.post).join("")
  : `<p class="prose" style="color:var(--ink-3)">No posts from this crew yet.</p>`;
// crew vibe tags — aggregated from every ride this crew has hosted, one line + circular "+N"
const crewRides = VeloData.ridesForCrew(c.id);
const crewTags = [...new Set(crewRides.flatMap((r) => r.tags || []))];
const tagsEl = document.getElementById("tags");
tagsEl.innerHTML =
  crewTags.map((t) => `<span class="chip chip--tag">${t}</span>`).join("") +
  `<span class="tagmore" style="display:none"></span>`;
function fitTagRow(el) {
  const more = el.querySelector(".tagmore");
  const chips = [...el.querySelectorAll(".chip")];
  if (!chips.length) {
    more.style.display = "none";
    return;
  }
  const gap = parseFloat(getComputedStyle(el).gap) || 8;
  const avail = el.clientWidth;
  chips.forEach((c) => (c.style.display = ""));
  more.style.display = "none";
  let used = 0,
    fit = 0;
  for (let i = 0; i < chips.length; i++) {
    const add = (i ? gap : 0) + chips[i].offsetWidth;
    if (used + add <= avail) {
      used += add;
      fit++;
    } else break;
  }
  if (fit < chips.length) {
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
requestAnimationFrame(() => fitTagRow(tagsEl));
let _ct;
window.addEventListener("resize", () => {
  clearTimeout(_ct);
  _ct = setTimeout(() => fitTagRow(tagsEl), 120);
});

// members
const mem = VeloData.membersOf(c.id, Math.min(10, c.members));
document.getElementById("memCount").textContent = c.members;
document.getElementById("members").innerHTML = mem
  .map(
    (n, i) => `
    <div class="mem">${VeloData.avatar(n, 34)}<span class="mem__nm">${VeloData.userLink(n)}</span>${i === 0 ? '<span class="mem__role">Admin</span>' : ""}</div>`,
  )
  .join("");

// upcoming rides
const rides = VeloData.ridesForCrew(c.id).sort(Velo.byDate);
const wrap = document.getElementById("rides");
if (!rides.length) {
  wrap.innerHTML = `<p class="prose" style="color:var(--ink-3)">No upcoming rides posted yet — check back soon.</p>`;
} else
  wrap.innerHTML = rides
    .map((r) => {
      const d = Velo.part(r.rideDate);
      return `<a class="riderow" href="ride.html?id=${r.id}">
      <span class="riderow__date"><b>${d.getDate()}</b><span>${Velo.MONTHS[d.getMonth()]}</span></span>
      <span class="riderow__body"><span class="riderow__nm">${r.rideName}</span><span class="riderow__meta">${Velo.DOW[d.getDay()]} · ${Velo.fmtTime(r.startTime)} · ${Velo.units.distance(r.distance)} · <span data-term="${r.pace}">${r.pace}</span></span></span>
      <span class="riderow__go">${Velo.icon("arrow")}</span>
    </a>`;
    })
    .join("");

// join toggle
const JKEY = "velo:crew:" + c.id;
let joined = VELO_USER.crews.includes(c.id);
try {
  const s = localStorage.getItem(JKEY);
  if (s !== null) joined = s === "1";
} catch (_) {}
function paintJoin() {
  const b = document.getElementById("joinBtn");
  b.textContent = joined ? "Joined ✓" : "Join crew";
  b.classList.toggle("btn--accent", !joined);
  b.classList.toggle("btn--amber", joined);
}
document.getElementById("joinBtn").addEventListener("click", () => {
  joined = !joined;
  try {
    localStorage.setItem(JKEY, joined ? "1" : "0");
  } catch (_) {}
  paintJoin();
});
paintJoin();
