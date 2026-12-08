/* velo.party mock data — rating words, surfaces, radii and the hue rotation.
   Classic script: registers on window.VeloSeed. */
(function (S) {
  S.SPICE_WORDS = ["", "Very easy", "Easy", "Moderate", "Brisk", "Very fast"];
  S.ROWDY_WORDS = ["", "Smooth", "A few bumps", "Bumpy", "Rough", "Very rough"];
  /* What the ride is on, in plain words. Roughness is rated separately (the Surface meter). */
  S.SURFACES = ["Road", "Bike path", "Gravel", "Easy trail", "Rough trail"];
  S.SURF_DOT = { "Road": "#3f4a9c", "Bike path": "#3a9cbf", "Gravel": "#d9772b", "Easy trail": "#2f7a52", "Rough trail": "#b4402a" };
  /* Suggested bike: a ride tag every ride and route carries. Derived from surfaces + roughness unless the host picks one. */
  S.BIKE_TAGS = ["Any bike", "Wider tires", "Mountain bike"];
  S.RADII = [5, 10, 25, 50, 100];
  /* One hue per crew/route — identity, not decoration. Tested at 4.5:1 for white or ink text. */
  S.ROYGBIV = ["#b4402a", "#d9772b", "#f0b429", "#2f7a52", "#3a9cbf", "#3f4a9c", "#7d5ba6"];
})(window.VeloSeed = window.VeloSeed || {});
