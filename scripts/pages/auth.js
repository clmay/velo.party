document.getElementById("nav").innerHTML = Velo.nav("");
document.getElementById("footer").innerHTML = Velo.footer();

let mode = "in";
function paint() {
  document
    .querySelectorAll(".auth-tab")
    .forEach((t) => t.setAttribute("aria-selected", t.dataset.mode === mode));
  const up = mode === "up";
  document.getElementById("nameField").style.display = up ? "block" : "none";
  document.getElementById("headline").textContent = up
    ? "Join the ride — it only takes a minute."
    : "Welcome back — let\u2019s get rolling.";
  document.getElementById("submitBtn").textContent = up
    ? "Create account"
    : "Sign in";
}
document.querySelector(".auth-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  mode = b.dataset.mode;
  paint();
});
paint();
