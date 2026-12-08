/* velo.party mock data — exact start points, the mocked geolocation fix, and extra pickable places.
   Classic script: registers on window.VeloSeed. */
(function (S) {
  /* Exact start points, so "right here" means the actual meeting spot, not the area centre. */
  S.STARTS = {
  "Kesey Square": { lat:44.0506, lon:-123.0925 },
  "Skinner Butte Park, rose garden": { lat:44.0600, lon:-123.0990 },
  "Blair Blvd, the mural wall": { lat:44.0570, lon:-123.1100 },
  "5th St & Blair corner": { lat:44.0555, lon:-123.1085 },
  "Alton Baker Park, canoe canal footbridge": { lat:44.0560, lon:-123.0770 },
  "Amazon Park, south lot": { lat:44.0280, lon:-123.0870 },
  "Springfield Depot, bike corral": { lat:44.0460, lon:-123.0220 },
  "Spencer Butte trailhead, Willamette St": { lat:43.9930, lon:-123.0960 },
  "Coburg town hall, bike rack": { lat:44.1370, lon:-123.0640 },
  "Coburg town hall": { lat:44.1370, lon:-123.0640 },
  "Alton Baker Park, river beach": { lat:44.0585, lon:-123.0815 },
  "Fox Hollow Rd, bottom of the climb": { lat:44.0170, lon:-123.1010 },
  "Tacovore, Blair Blvd": { lat:44.0582, lon:-123.1082 },
  "Downtown Riverfront Park": { lat:44.0555, lon:-123.0860 },
  "Hutch's, Charnelton St": { lat:44.0468, lon:-123.0960 },
  "Thurston Hills trailhead": { lat:44.0330, lon:-122.9330 },
  "Erb Memorial Union, bike racks": { lat:44.0448, lon:-123.0741 },
  "Jasper State Recreation Site": { lat:43.9990, lon:-122.9060 },
  "Crow, Wolf Creek Rd": { lat:43.9800, lon:-123.3300 },
  "Oakridge, Greenwaters Park": { lat:43.7490, lon:-122.4560 },
  "Arriving by Bike, Willamette St": { lat:44.0325, lon:-123.0920 },
  "South Eugene Meadows trailhead": { lat:44.0010, lon:-123.0880 },
  "Paul's Bicycle Way of Life, shop front": { lat:44.0520, lon:-123.0935 },
  "Martin St trailhead": { lat:44.0128, lon:-123.0843 },
  "Mosby Creek Trailhead": { lat:43.7780, lon:-123.0050 }
};
  /* Mocked geolocation result. */
  S.MOCK_GEO = { label:"Kesey Square", sub:"Eugene, Oregon, United States", lat:44.0506, lon:-123.0925 };
  /* Places a rider can choose even with nothing nearby — that's what the empty state is for. */
  S.OTHER_PLACES = [
  { label:"Kesey Square", sub:"Eugene, Oregon, United States", lat:44.0506, lon:-123.0925 },
  { label:"Downtown Corpus Christi", sub:"Corpus Christi, Texas, United States",      lat:27.80,  lon:-97.40 },
  { label:"Central London", sub:"London, England, United Kingdom",    lat:51.51,  lon:-0.13 },
  { label:"Kiruna town centre", sub:"Kiruna, Norrbotten, Sweden",         lat:67.85,  lon:20.22 },
  { label:"Ōkawa town centre", sub:"Ōkawa, Fukuoka, Japan",           lat:33.20,  lon:130.37 },
  { label:"Downtown Needles", sub:"Needles, California, United States",lat:34.85,  lon:-114.60 },
  { label:"Downtown Waukesha", sub:"Waukesha, Wisconsin, United States",     lat:43.02,  lon:-88.24 }
];
})(window.VeloSeed = window.VeloSeed || {});
