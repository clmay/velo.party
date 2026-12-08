document.getElementById("nav").innerHTML = Velo.nav("routes");
document.getElementById("footer").innerHTML = Velo.footer();

const providers = ["Strava", "Komoot", "RideWithGPS"];
document.getElementById("provider").innerHTML = providers
  .map((p) => `<option value="${p}">${p}</option>`)
  .join("");
document.getElementById("crew").innerHTML =
  `<option value="">No crew</option>` +
  VELO_CREWS.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

document.getElementById("save").addEventListener("click", () => {
  location.href = "routes.html";
});
