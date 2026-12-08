const params = new URLSearchParams(location.search);
const id = params.get("id") || "2";
const r = VELO_RIDES.find((x) => x.id === id) || VELO_RIDES[0];
const d = Velo.part(r.rideDate);
document.title = r.rideName + " — velo.party";

document.getElementById("nav").innerHTML = Velo.nav("rides");
document.getElementById("footer").innerHTML = Velo.footer();

document.getElementById("flags").innerHTML =
  `<span class="chip chip--tag">${r.pace}</span> ${Velo.tagChips(r)}`;
document.getElementById("title").textContent = r.rideName;
const hostNames = VeloData.rideHosts(r);
const hostCrews = VeloData.rideCrews(r);
const peopleHtml = hostNames
  .map(
    (n) =>
      `<a class="rh__hostlink" href="profile.html?u=${encodeURIComponent(n)}">${VeloData.avatar(n, 24, { link: false })}<span>${n}</span></a>`,
  )
  .join('<span class="rh__amp">&amp;</span>');
const crewHtml = hostCrews
  .map(
    (c) => `<a class="rh__crewlink" href="crew.html?id=${c.id}">${c.name}</a>`,
  )
  .join('<span class="rh__amp">&amp;</span>');
document.getElementById("host").innerHTML =
  `${Velo.icon("user")} <span class="rh__lead">Hosted by</span> ${peopleHtml}` +
  (crewHtml ? ` <span class="rh__with">with</span> ${crewHtml}` : "");

const _loc = r.startLocation || "";
const _ci = _loc.indexOf(",");
const _placeName = _ci > 0 ? _loc.slice(0, _ci).trim() : _loc;
const _placeAddr = _ci > 0 ? _loc.slice(_ci + 1).trim() : "";
document.getElementById("factbar").innerHTML = `
    <div class="fact"><div class="k">${Velo.icon("cal")} Date</div><div class="v">${Velo.MON_LONG[d.getMonth()].slice(0, 3)} ${d.getDate()}<small>${Velo.DOW_LONG[d.getDay()]}</small></div></div>
    <div class="fact"><div class="k">${Velo.icon("clock")} Roll-out</div><div class="v">${Velo.fmtTime(r.startTime)}<small>back by ${Velo.fmtTime(r.endTime)}</small></div></div>
    <div class="fact"><div class="k">${Velo.icon("pin")} Meet at</div><div class="v" style="font-size:17px">${_placeName}${_placeAddr ? `<small>${_placeAddr}</small>` : ""}<a class="factmap" href="${Velo.mapUrl(_loc)}" target="_blank" rel="noopener">${Velo.icon("external")} Open in Maps</a></div></div>`;

document.getElementById("desc").textContent = r.rideDescription;

document.getElementById("surfaces").innerHTML = Velo.surfaceChips(
  r.routeSurfaces,
);

// route preview placeholder (rich embed comes later)
document.getElementById("mapcanvas").innerHTML =
  `<div class="ph">Map preview<br>${r.distance} km · ${r.elevationGain} m climbing</div>`;
document.getElementById("routelink").innerHTML = r.routeUrl
  ? `<a href="${r.routeUrl}" style="color:var(--fern-200); font-family:var(--font-mono); font-size:11px; letter-spacing:.08em; text-transform:uppercase; text-decoration:none; display:inline-flex; align-items:center; gap:6px">View route ${Velo.icon("external")}</a>`
  : "";

// stat panel
document.getElementById("distbig").innerHTML =
  `${r.distance}<small>KM TOTAL</small>`;
document.getElementById("climbbig").innerHTML =
  `${r.elevationGain}<small>M OF CLIMBING</small>`;

function meter(m, val) {
  let segs = "";
  for (let i = 1; i <= 5; i++)
    segs += `<span class="seg ${i <= val ? "on-" + m.kind : ""}"></span>`;
  return `<div class="meter2">
      <div class="meter2__top"><span class="meter2__lab meter2__lab--${m.kind}">${Velo.icon(m.icon)} <span>${m.label} <em>· ${m.sub}</em></span></span><span class="meter2__word">${m.words[val]} · ${val}/5</span></div>
      <div class="meter2__track">${segs}</div></div>`;
}
document.getElementById("meters").innerHTML =
  meter(Velo.METRIC.spice, r.spiciness) + meter(Velo.METRIC.rowdy, r.rowdiness);

document.getElementById("joinmeta").innerHTML = `
    <div>${Velo.icon("cal")} ${Velo.DOW_LONG[d.getDay()]} ${Velo.MON_LONG[d.getMonth()]} ${d.getDate()}</div>
    <div>${Velo.icon("clock")} Roll out ${Velo.fmtTime(r.startTime)} sharp</div>
    <div>${Velo.icon("pin")} ${r.startLocation}</div>`;

// ---- RSVP ----
const RKEY = "velo:rsvp:" + r.id;
function seedAttendees(id, n) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 23 + id.charCodeAt(i)) >>> 0;
  const P = VeloData.PEOPLE;
  const out = [];
  for (let i = 0; i < n; i++) out.push(P[(h + i * 5) % P.length]);
  return out;
}
const baseAtt = seedAttendees(r.id, 5 + (Number(r.id) % 4));
let going = false;
try {
  going = localStorage.getItem(RKEY) === "1";
} catch (_) {}
function renderRsvp() {
  const faces = (going ? [VELO_USER.name] : []).concat(baseAtt).slice(0, 6);
  const total = baseAtt.length + (going ? 1 : 0);
  document.getElementById("rsvp").innerHTML =
    `<div class="rsvp__row"><span class="rsvp__faces">${faces.map((n) => VeloData.avatar(n, 32)).join("")}</span>` +
    `<span class="rsvp__count"><b>${total}</b> going${going ? " · incl. you" : ""}</span></div>`;
  const btn = document.getElementById("rsvpBtn");
  btn.textContent = going ? "You're going ✓" : "I'm coming";
  btn.classList.toggle("btn--accent", !going);
  btn.classList.toggle("btn--amber", going);
}
document.getElementById("headerRsvp").addEventListener("click", (e) => {
  e.preventDefault();
  const t = document.getElementById("rsvpBtn");
  const y = t.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top: y, behavior: "smooth" });
  t.classList.add("rsvp-flash");
  setTimeout(() => t.classList.remove("rsvp-flash"), 1300);
});
document.getElementById("rsvpBtn").addEventListener("click", () => {
  going = !going;
  try {
    localStorage.setItem(RKEY, going ? "1" : "0");
  } catch (_) {}
  renderRsvp();
});
renderRsvp();

// similar rides — scored by shared tags, surface overlap, and closeness of effort & distance
function simScore(a, b) {
  let s = 0;
  const at = new Set(a.tags || []);
  (b.tags || []).forEach((t) => {
    if (at.has(t)) s += 3;
  });
  const as = new Set(Velo.rideSurfaces(a));
  Velo.rideSurfaces(b).forEach((x) => {
    if (as.has(x)) s += 2;
  });
  s += Math.max(0, 3 - Math.abs(a.spiciness - b.spiciness));
  s += Math.max(0, 3 - Math.abs(a.rowdiness - b.rowdiness));
  s += Math.max(0, 2 - Math.abs(a.distance - b.distance) / 15);
  return s;
}
const pool = VELO_RIDES.filter((x) => x.id !== r.id)
  .map((x) => ({ x, s: simScore(r, x) }))
  .sort((p, q) => q.s - p.s || Velo.byDate(p.x, q.x))
  .slice(0, 3)
  .map((p) => p.x);
document.getElementById("more").innerHTML = pool
  .map((x) => {
    const dx = Velo.part(x.rideDate);
    const vx = Velo.vibeOf(x);
    return `<a class="minicard" href="ride.html?id=${x.id}">
      <div class="top">
        <div class="d">${dx.getDate()}<small>${Velo.MONTHS[dx.getMonth()]}</small></div>
        <span class="chip ${vx.cls}" style="margin-left:auto">${vx.label}</span>
      </div>
      <div class="nm"><b>${x.rideName}</b><span>${Velo.fmtTime(x.startTime)} · ${x.distance}km · ${x.elevationGain}m</span></div>
    </a>`;
  })
  .join("");
