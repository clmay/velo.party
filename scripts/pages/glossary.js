document.getElementById("nav").innerHTML = Velo.nav("");
document.getElementById("footer").innerHTML = Velo.footer();

const G = Velo.GLOSSARY;
const ORDER = [
  "Surfaces",
  "How it feels",
  "Ride culture",
  "Gear",
  "velo.party",
];
const slug = Velo.glossarySlug;
const keys = Object.keys(G);

function render(q) {
  q = (q || "").trim().toLowerCase();
  const groupsEl = document.getElementById("groups");
  let html = "",
    any = false;
  for (const cat of ORDER) {
    const items = keys
      .filter(
        (k) =>
          G[k].cat === cat &&
          (!q ||
            k.toLowerCase().includes(q) ||
            G[k].def.toLowerCase().includes(q)),
      )
      .sort((a, b) => a.localeCompare(b));
    if (!items.length) continue;
    any = true;
    html +=
      `<div class="gloss-group"><h2 class="gloss-group__title">${cat}</h2><div class="terms">` +
      items
        .map(
          (k) =>
            `<div class="term" id="${slug(k)}"><h3>${k}</h3><p>${G[k].def}</p></div>`,
        )
        .join("") +
      `</div></div>`;
  }
  groupsEl.innerHTML = html;
  document.getElementById("empty").style.display = any ? "none" : "block";
  // jump to hash term on first load
  if (location.hash) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView({ block: "center" });
  }
}
document
  .getElementById("search")
  .addEventListener("input", (e) => render(e.target.value));
render("");
