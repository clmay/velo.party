/* velo.party mock API — assembles the seed files in data/ into one catalogue and answers
   location-first queries. Everything is local and synchronous under the hood; calls return
   Promises (with a short simulated latency) so screens are written like they talk to a server.
   Classic script: exposes window.VeloAPI and, once loaded, window.VeloData. */
(function () {
  const S = window.VeloSeed || {};
  const ROYGBIV = S.ROYGBIV;
  const LATENCY_MS = 120;
  const later = (v) => new Promise((ok) => setTimeout(() => ok(v), LATENCY_MS));
  const clone = (x) => JSON.parse(JSON.stringify(x));

  function assemble() {
    const CITIES = clone(S.cities || []).map((c) => Object.assign(c, {
      crews: clone((S.crews || {})[c.id] || {}),
      rides: clone((S.rides || {})[c.id] || []),
      routes: clone((S.routes || {})[c.id] || [])
    }));
    // Recurring rides: one source row expands into every occurrence up to the horizon.
    const REPEAT_HORIZON = "2026-09-30";
    (function expandRepeats() {
      const iso = (x) => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
      const parse = (s) => { const [y, m, dd] = s.split("-").map(Number); return new Date(y, m - 1, dd); };
      const nthDow = (y, m, nth, dow) => {
        if (nth === "last") { const x = new Date(y, m + 1, 0); while (x.getDay() !== dow) x.setDate(x.getDate() - 1); return x; }
        const x = new Date(y, m, 1); while (x.getDay() !== dow) x.setDate(x.getDate() + 1); x.setDate(x.getDate() + 7 * (nth - 1));
        return x.getMonth() === m ? x : null;
      };
      CITIES.forEach((city) => {
        const out = [];
        city.rides.forEach((r) => {
          const rep = r.repeat;
          if (!rep) { out.push(r); return; }
          const first = parse(r.date), end = parse(REPEAT_HORIZON), dates = [];
          if (rep.dates) rep.dates.forEach((s) => { if (s >= r.date && s <= REPEAT_HORIZON) dates.push(s); });
          else if (rep.weekly != null) { for (const x = new Date(first); x <= end; x.setDate(x.getDate() + 7)) dates.push(iso(x)); }
          else if (rep.nth != null) {
            for (let y = first.getFullYear(), m = first.getMonth(); new Date(y, m, 1) <= end; m++) {
              const x = nthDow(y, m, rep.nth, rep.dow); if (x && x >= first && x <= end) dates.push(iso(x));
            }
          } else dates.push(r.date);
          dates.forEach((s, i) => out.push(Object.assign({}, r, { id: i ? r.id + "@" + s : r.id, date: s, seriesId: r.id, repeatLabel: rep.label })));
        });
        city.rides = out;
      });
    })();
    /* Crew and route colours: assigned in rotation through ROYGBIV so neighbours never share a hue. */
    let hueIdx = 0, routeIdx = 0;
    CITIES.forEach((c) => Object.keys(c.crews).forEach((k) => { c.crews[k].color = ROYGBIV[hueIdx++ % ROYGBIV.length]; }));
    CITIES.forEach((c) => c.routes.forEach((r) => { r.color = ROYGBIV[routeIdx++ % ROYGBIV.length]; }));
    /* Every place is a point, never a whole city. Cities appear only as their downtown, and only when no area covers it. */
    const PLACES = CITIES.filter((c) => !c.areas.some((a) => /^Downtown/.test(a.name))).map((c) => ({
      label: "Downtown " + c.name, sub: c.name + ", " + c.region, lat: c.lat, lon: c.lon, kind: "city", cityId: c.id
    })).concat(
      CITIES.reduce((acc, c) => acc.concat(c.areas.map((a) => ({ label: a.name, sub: c.name + ", " + c.region, lat: a.lat, lon: a.lon, kind: "area", cityId: c.id }))), [])
    ).concat((S.OTHER_PLACES || []).map((p) => Object.assign({ kind: "place", cityId: null }, p)));
    return {
      SPICE_WORDS: S.SPICE_WORDS, ROWDY_WORDS: S.ROWDY_WORDS, SURFACES: S.SURFACES, SURF_DOT: S.SURF_DOT,
      RIDERS: S.riders, CITIES, STARTS: S.STARTS, MOCK_GEO: S.MOCK_GEO, PLACES, RADII: S.RADII, GLOSSARY: S.glossary
    };
  }

  const KM_PER_MI = 1.609344;
  function distanceMi(a, b) {
    const R = 6371, rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return (2 * R * Math.asin(Math.sqrt(h))) / KM_PER_MI;
  }
  const areaOf = (city, name) => city.areas.find((a) => a.name === name) || city;
  const pointOf = (city, item) => (item.loc && data.STARTS[item.loc]) || areaOf(city, item.area);
  const within = (near, radiusMi) => (p) => !near || distanceMi(near, p) <= radiusMi;
  const flat = (key) => data.CITIES.reduce((acc, c) => acc.concat(
    (key === "crews" ? Object.keys(c.crews).map((id) => Object.assign({ id }, c.crews[id])) : c[key]).map((x) => ({ item: x, city: c }))
  ), []);
  const withDist = (near) => (rec) => Object.assign({}, rec.item, { cityId: rec.city.id, awayMi: near ? distanceMi(near, pointOf(rec.city, rec.item)) : null });

  let data = null;
  function catalogue() { if (!data) { data = assemble(); window.VeloData = data; } return data; }

  window.VeloAPI = {
    /* The whole catalogue, as the app's first request. */
    load: () => later(catalogue()),
    getRides: ({ near, radius = 20, from, to } = {}) => { catalogue(); return later(flat("rides").filter((r) => within(near, radius)(pointOf(r.city, r.item)) && (!from || r.item.date >= from) && (!to || r.item.date <= to)).map(withDist(near)).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))); },
    getRoutes: ({ near, radius = 20 } = {}) => { catalogue(); return later(flat("routes").filter((r) => within(near, radius)(pointOf(r.city, r.item))).map(withDist(near))); },
    getCrews: ({ near, radius = 20 } = {}) => { catalogue(); return later(flat("crews").filter((r) => within(near, radius)(areaOf(r.city, r.item.area))).map(withDist(near))); },
    getRide: (id) => { catalogue(); const r = flat("rides").find((x) => x.item.id === id); return later(r ? withDist(null)(r) : null); },
    getRoute: (id) => { catalogue(); const r = flat("routes").find((x) => x.item.id === id); return later(r ? withDist(null)(r) : null); },
    getCrew: (id) => { catalogue(); const r = flat("crews").find((x) => x.item.id === id); return later(r ? withDist(null)(r) : null); },
    searchPlaces: (q) => { const t = String(q || "").trim().toLowerCase(); return later(catalogue().PLACES.filter((p) => t && (p.label + " " + p.sub).toLowerCase().includes(t)).slice(0, 8)); },
    getGlossary: () => later(catalogue().GLOSSARY),
    distanceMi
  };
})();
