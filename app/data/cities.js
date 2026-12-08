/* velo.party mock data — cities and their areas (points riders can pick). Distances are km / metres at rest.
   Classic script: registers on window.VeloSeed so it works from file:// and inlines when bundled.
   Assembled into window.VeloData by lib/api.js. */
(window.VeloSeed = window.VeloSeed || {}).cities = [
  {
    id: "eugene",
    name: "Eugene",
    region: "Oregon, United States",
    blurb: "Home base. River paths, south-hills climbs and farm gravel ten minutes from downtown.",
    lat: 44.05, lon: -123.09, elev: 130,
    /* Home base: every ride sits within ~17 mi. of downtown, and together they
       cover every value of every attribute (pace, surface, terrain, host mode,
       date bucket, time of day, crew size, crew schedule, route shape). */
    areas: [
      { name:"Downtown Eugene",  lat:44.0505, lon:-123.0930 },
      { name:"Whiteaker",        lat:44.0585, lon:-123.1060 },
      { name:"Alton Baker Park", lat:44.0580, lon:-123.0700 },
      { name:"South Eugene",     lat:44.0280, lon:-123.0850 },
      { name:"Spencer Butte",    lat:43.9900, lon:-123.1020 },
      { name:"Springfield",      lat:44.0460, lon:-123.0220 },
      { name:"River Road",       lat:44.0900, lon:-123.1300 },
      { name:"Cottage Grove",    lat:43.7970, lon:-123.0590 },
      { name:"Coburg",           lat:44.1370, lon:-123.0660 },
      { name:"Fern Ridge",       lat:44.0900, lon:-123.2900 },
      { name:"Dexter",           lat:43.9120, lon:-122.8130 },
      { name:"Thurston",         lat:44.0420, lon:-122.9350 },
      { name:"Jasper",           lat:43.9850, lon:-122.9050 },
      { name:"University",       lat:44.0448, lon:-123.0741 },
      { name:"Crow",             lat:43.9800, lon:-123.3300 },
      { name:"Oakridge",         lat:43.7465, lon:-122.4617 }
    ]
  },
  {
    id: "cascadia-bay",
    name: "Portland",
    region: "Oregon, United States",
    blurb: "Forest Park gravel, the Springwater and a bike ride most nights of the week.",
    lat: 45.52, lon: -122.68, elev: 15,
    areas: [
      { name:"Lloyd District",  lat:45.530, lon:-122.665 },
      { name:"Forest Park",     lat:45.540, lon:-122.715 },
      { name:"Downtown Portland",       lat:45.522, lon:-122.684 },
      { name:"Alberta",       lat:45.559, lon:-122.645 },
      { name:"Sellwood",        lat:45.465, lon:-122.650 },
      { name:"Sauvie Island",   lat:45.625, lon:-122.810 },
      { name:"Powell Butte",  lat:45.488, lon:-122.505 }
    ]
  },
  {
    id: "alta-mesa",
    name: "Phoenix",
    region: "Arizona, United States",
    blurb: "Canal paths at dawn and desert singletrack. Nobody rides at noon.",
    lat: 33.45, lon: -112.07, elev: 340,
    areas: [
      { name:"Downtown Phoenix", lat:33.455, lon:-112.060 },
      { name:"South Mountain", lat:33.375, lon:-112.075 },
      { name:"Tempe",       lat:33.425, lon:-111.940 },
      { name:"Papago Park",   lat:33.460, lon:-111.945 },
      { name:"Glendale",    lat:33.560, lon:-112.180 }
    ]
  },
  {
    id: "lakeshore",
    name: "Chicago",
    region: "Illinois, United States",
    blurb: "Lakefront path, alley shortcuts and a very short, very good summer.",
    lat: 41.88, lon: -87.63, elev: 180,
    areas: [
      { name:"Lakeshore East",    lat:41.885, lon:-87.615 },
      { name:"Bucktown",  lat:41.914, lon:-87.668 },
      { name:"Streeterville",  lat:41.892, lon:-87.605 },
      { name:"North Branch", lat:42.000, lon:-87.765 },
      { name:"Palos", lat:41.690, lon:-87.860 },
      { name:"Hyde Park",   lat:41.790, lon:-87.580 }
    ]
  },
  {
    id: "harbor-hill",
    name: "Boston",
    region: "Massachusetts, United States",
    blurb: "Rail trails, river paths and short, punchy New England climbs.",
    lat: 42.36, lon: -71.06, elev: 10,
    areas: [
      { name:"Boston Common",    lat:42.355, lon:-71.065 },
      { name:"Cambridge",    lat:42.396, lon:-71.141 },
      { name:"Jamaica Plain",    lat:42.310, lon:-71.114 },
      { name:"Middlesex Fells",    lat:42.445, lon:-71.105 },
      { name:"Blue Hills",    lat:42.212, lon:-71.087 },
      { name:"Arlington", lat:42.415, lon:-71.156 }
    ]
  }
];
