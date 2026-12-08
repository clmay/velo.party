document.getElementById("nav").innerHTML = Velo.nav("news");
document.getElementById("footer").innerHTML = Velo.footer();

const KIND_COLOR = {
  Notice: "var(--amber-500)",
  Report: "var(--sky-500)",
  Chatter: "var(--moss-500)",
};
const kinds = ["Notice", "Report", "Chatter"];
document.getElementById("fKind").innerHTML = kinds
  .map((k) => `<option value="${k}">${k}</option>`)
  .join("");
document.getElementById("fCrew").innerHTML =
  `<option value="">No crew</option>` +
  VELO_CREWS.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

const kindBadge = document.getElementById("kindBadge");
function paintKind() {
  const k = document.getElementById("fKind").value;
  kindBadge.textContent = k;
  kindBadge.style.background = KIND_COLOR[k] || "var(--ink)";
  kindBadge.style.color = k === "Notice" ? "var(--ink)" : "#fff";
}
paintKind();
document.getElementById("fKind").addEventListener("change", paintKind);

document.getElementById("publish").addEventListener("click", () => {
  location.href = "news.html";
});
