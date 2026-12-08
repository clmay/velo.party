document.getElementById("nav").innerHTML = Velo.nav("news");
document.getElementById("footer").innerHTML = Velo.footer();

const KIND_COLOR = {
  Notice: "var(--amber-500)",
  Report: "var(--sky-500)",
  Chatter: "var(--moss-500)",
};
const params = new URLSearchParams(location.search);
const id = params.get("id") || "n3";
const p = VELO_NEWS.find((x) => x.id === id) || VELO_NEWS[0];

const back = document.getElementById("back");
back.href = `post.html?id=${p.id}`;
back.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg> Back to post`;
document.getElementById("cancel").href = `post.html?id=${p.id}`;

// prefill
document.getElementById("fTitle").value = p.title;
document.getElementById("fBody").value = [VeloData.L.lg, VeloData.L.md].join(
  "\n\n",
);

const kinds = ["Notice", "Report", "Chatter"];
document.getElementById("fKind").innerHTML = kinds
  .map(
    (k) =>
      `<option value="${k}"${k === p.kind ? " selected" : ""}>${k}</option>`,
  )
  .join("");
const crews = VELO_CREWS;
document.getElementById("fCrew").innerHTML = crews
  .map(
    (c) =>
      `<option value="${c.id}"${c.id === p.crew ? " selected" : ""}>${c.name}</option>`,
  )
  .join("");

const kindBadge = document.getElementById("kindBadge");
function paintKind() {
  const k = document.getElementById("fKind").value;
  kindBadge.textContent = k;
  kindBadge.style.background = KIND_COLOR[k] || "var(--ink)";
  kindBadge.style.color = k === "Notice" ? "var(--ink)" : "#fff";
}
paintKind();
document.getElementById("fKind").addEventListener("change", paintKind);

// image hint / remove
const hint = document.getElementById("imgHint");
const removeBtn = document.getElementById("removeImg");
hint.textContent = p.image
  ? "This post has a featured image. Drag a new one to replace it."
  : "No image yet — drag one here to add one.";
if (p.image) removeBtn.style.display = "";
removeBtn.addEventListener("click", () => {
  const slot = document.getElementById("epImg");
  if (slot && slot.clear) slot.clear();
  hint.textContent = "Image removed. Drag one here to add a new one.";
  removeBtn.style.display = "none";
});

// save / delete (prototype — returns to the post)
document.getElementById("save").addEventListener("click", () => {
  location.href = `post.html?id=${p.id}`;
});
document.getElementById("deletePost").addEventListener("click", () => {
  if (confirm("Delete this post? This cannot be undone."))
    location.href = "news.html";
});
