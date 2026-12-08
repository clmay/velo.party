document.getElementById("nav").innerHTML = Velo.nav("routes");
document.getElementById("footer").innerHTML = Velo.footer();

const params = new URLSearchParams(location.search);
const id = params.get("id");
const rt = VeloData.routeById(id) || VELO_ROUTES[0];
document.title = `${rt.name} — velo.party`;

const pm = VeloData.providerMeta(rt.provider);
const crew = VeloData.crewById(rt.crew);

document.getElementById("eyebrow").innerHTML =
  `<span class="dot" style="background:${pm.color}"></span><span style="color:${pm.color}">${pm.label}</span><span class="saves">· used in ${rt.saves} rides</span>`;
document.getElementById("title").textContent = rt.name;
document.getElementById("meta").innerHTML = `${Velo.icon("pin")} ${rt.area}`;

document.getElementById("factbar").innerHTML = `
    <div class="fact"><div class="k">${Velo.icon("road")} Distance</div><div class="v">${Velo.units.distance(rt.distance, { unit: false })}<small>${Velo.units.distanceUnit()}</small></div></div>
    <div class="fact"><div class="k">${Velo.icon("mountain")} Climb</div><div class="v">${Velo.units.elevation(rt.elevationGain, { unit: false })}<small>${Velo.units.elevationUnit()}</small></div></div>
    <div class="fact"><div class="k">${Velo.icon("rough")} Surfaces</div><div class="v">${rt.surfaces.split(",").filter(Boolean).length}<small>types</small></div></div>`;

document.getElementById("provLink").innerHTML =
  `<a href="${Velo.mapUrl(rt.name + " " + rt.area)}" target="_blank" rel="noopener">Open in ${pm.label} ${Velo.icon("external")}</a>`;
document.getElementById("mapNote").textContent =
  `${rt.name} · ${rt.distance}km · ${rt.elevationGain}m`;
document.getElementById("surfaces").innerHTML = Velo.surfaceChips(rt.surfaces);

// save toggle
const SKEY = "velo:savedRoute:" + rt.id;
let saved = (VELO_USER.savedRoutes || []).includes(rt.id);
try {
  const s = localStorage.getItem(SKEY);
  if (s !== null) saved = s === "1";
} catch (_) {}
const saveBtn = document.getElementById("saveBtn");
const saveNote = document.getElementById("saveNote");
function paintSave() {
  saveBtn.textContent = saved ? "Saved ✓" : "Save to my routes";
  saveBtn.classList.toggle("btn--mint", !saved);
  saveNote.textContent = saved
    ? "It's in your saved routes."
    : `Saved by ${rt.saves} riders.`;
}
paintSave();
saveBtn.addEventListener("click", () => {
  saved = !saved;
  try {
    localStorage.setItem(SKEY, saved ? "1" : "0");
  } catch (_) {}
  paintSave();
});

// rides that have used this route's crew
const rides = crew
  ? VeloData.ridesForCrew(crew.id).sort(Velo.byDate).slice(0, 4)
  : [];
const rr = document.getElementById("rrides");
rr.innerHTML = rides.length
  ? rides
      .map((r) => {
        const d = Velo.part(r.rideDate);
        return `<a class="riderow" href="ride.html?id=${r.id}">
      <span class="riderow__date"><b>${d.getDate()}</b><span>${Velo.MONTHS[d.getMonth()]}</span></span>
      <span><span class="riderow__nm">${r.rideName}</span><span class="riderow__meta">${Velo.DOW[d.getDay()]} · ${Velo.fmtTime(r.startTime)}</span></span>
      <span class="riderow__go">${Velo.icon("arrow")}</span>
    </a>`;
      })
      .join("")
  : `<p class="empty">No upcoming rides on this route yet.</p>`;
