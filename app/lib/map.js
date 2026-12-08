/* VeloMap (lib/map.js) — Leaflet map for rides, routes and crews. Exposed as window.VeloMap (a React component).
   Props: items [{id, lat, lon, color, fg, label, sub, kind: "ride"|"route"|"crew", muted, line: [[lat,lon]], dashed, title}],
   center {lat, lon}, radiusMi, selected, onSelect(id|null), height */
(function () {
  const R = window.React, h = R.createElement;
  let loading = null;
  /* Base map: OpenTopoMap on every map, no zoom caps of our own (z17 is the tile server's max). */
  const OSM_ATTR = "Map data © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\">OpenStreetMap</a> contributors";
  const OTM = { url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", opts: { subdomains: "abc", maxZoom: 17, attribution: OSM_ATTR + ", SRTM · Style © <a href=\"https://opentopomap.org\" target=\"_blank\">OpenTopoMap</a> (CC-BY-SA)" } };
  const OSM = { url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", opts: { maxZoom: 17, attribution: "© OpenStreetMap contributors" } };

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      const css = document.createElement("link");
      css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);
      const st = document.createElement("style");
      st.textContent = /* tiles tuned toward the palette: warmer, softer greens, whites washed to cream (the container shows through) */
    ".velo-map .leaflet-container{background:var(--page,#f4f1e6)}" +
    ".velo-map .leaflet-tile-pane{filter:saturate(.72) sepia(.22) contrast(.96);opacity:.9}" +
    /* dark theme: invert the topo tiles, keep hues roughly in place, soften */
    "html[data-theme=\"dark\"] .velo-map .leaflet-tile-pane{filter:invert(.9) hue-rotate(180deg) saturate(.45) brightness(.95) contrast(.9);opacity:1}" +
   
        ".velo-map .leaflet-control-scale-line{border:2px solid #16241d;border-top:0;background:rgba(255,255,255,.92);color:#16241d;font:600 10px/1.6 'IBM Plex Mono',monospace;letter-spacing:.06em;padding:0 6px}" +
        ".velo-map.leaflet-container{font-family:'Hanken Grotesk',system-ui,sans-serif;background:#ece6d6}" +
        ".velo-map .leaflet-control-zoom a{border-radius:0!important;color:#16241d;font-weight:600}" +
        ".velo-map .leaflet-bar{border:2px solid #16241d!important;border-radius:0!important;box-shadow:none!important}" +
        ".velo-map .leaflet-control-attribution{font-size:10px;background:rgba(244,241,230,.85)}" +
        ".velo-pin{transition:transform .12s ease}.velo-pin:hover{transform:translateY(-2px)}" +
    /* card previews: static, pointer passes through to the card; attribution kept but tiny */
    ".velo-map-still{cursor:inherit!important}.velo-map-still .leaflet-control-attribution{font-size:8px;line-height:1.4;padding:0 4px;background:rgba(244,241,230,.8)}";
      document.head.appendChild(st);
      const js = function (src) { return new Promise(function (ok, bad) { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); };
      // Leaflet with OpenTopoMap raster tiles
      js("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js").then(function () { res(window.L); }, rej);
    });
    return loading;
  }
  /* Route geometry: bike-routed through the route's waypoints (cached), or the uploaded track itself.
     If routing is unavailable, a smoothed line through the waypoints stands in, drawn dashed. */
  const ROUTER = "https://routing.openstreetmap.de/routed-bike/route/v1/driving/";
  const GEO = {}, PENDING = {};
  try { Object.assign(GEO, JSON.parse(localStorage.getItem("velo.geom") || "{}")); } catch (e) {}
  function saveGeo() { try { const k = Object.keys(GEO); if (k.length > 80) k.slice(0, k.length - 80).forEach(function (x) { delete GEO[x]; }); localStorage.setItem("velo.geom", JSON.stringify(GEO)); } catch (e) {} }
  function thin(line, max) { if (line.length <= max) return line; const out = [], step = line.length / max; for (let i = 0; i < max; i++) out.push(line[Math.floor(i * step)]); out.push(line[line.length - 1]); return out; }
  function smooth(pts) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < 12; k++) { const u = k / 12, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map(function (j) { return 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3); })); }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  let lastHit = 0, chain = Promise.resolve();
  function throttle(fn) {
    const run = chain.then(function () { const wait = Math.max(0, lastHit + 1100 - Date.now()); return new Promise(function (ok) { setTimeout(ok, wait); }); })
      .then(function () { lastHit = Date.now(); return fn(); });
    chain = run.catch(function () {});
    return run;
  }
  function getPath(geo) {
    if (!geo) return Promise.resolve(null);
    if (geo.line) return Promise.resolve({ line: geo.line, exact: true });
    if (GEO[geo.key]) return Promise.resolve(GEO[geo.key]);
    if (PENDING[geo.key]) return PENDING[geo.key];
    const coords = geo.pts.map(function (p) { return p[1].toFixed(5) + "," + p[0].toFixed(5); }).join(";");
    const fallback = function () { let l = smooth(geo.pts); if (geo.back) l = l.concat(l.slice().reverse()); return { line: l, exact: false }; };
    // FOSSGIS public demo router: fair use, 1 req/s, not for production. Swap ROUTER for a self-hosted BRouter/OSRM/GraphHopper.
    PENDING[geo.key] = throttle(function () { return fetch(ROUTER + coords + "?overview=full&geometries=geojson"); })
      .then(function (r) { if (!r.ok) throw new Error("route"); return r.json(); })
      .then(function (j) {
        let l = thin(j.routes[0].geometry.coordinates.map(function (c) { return [+c[1].toFixed(5), +c[0].toFixed(5)]; }), 350);
        if (geo.back) l = l.concat(l.slice().reverse());
        const v = { line: l, exact: true }; GEO[geo.key] = v; saveGeo(); return v;
      })
      .catch(fallback)
      .then(function (v) { delete PENDING[geo.key]; return v; });
    return PENDING[geo.key];
  }
  window.VeloGeom = { get: getPath };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function iconFor(L, it, on) {
    const shadow = on ? "4px 4px 0 #16241d" : "2px 2px 0 rgba(22,36,29,.35)";
    const op = it.muted && !on ? "opacity:.62;" : "";
    let html, w, hgt, ax, ay;
    if (it.kind === "ride") {
      w = 38; hgt = 46; ax = 19; ay = 46;
      html = '<div class="velo-pin" style="' + op + 'width:38px;display:flex;flex-direction:column;align-items:center">' +
        '<div style="width:38px;background:#fff;border:2px solid #16241d;box-sizing:border-box;text-align:center;box-shadow:' + shadow + (on ? ";outline:3px solid #f0b429" : "") + '">' +
        '<div style="background:' + it.color + ";color:" + (it.fg || "#fff") + ';font:600 9px/1 IBM Plex Mono,monospace;letter-spacing:.08em;padding:3px 0 2px">' + esc(it.label) + "</div>" +
        '<div style="font:600 15px/1.1 Newsreader,Georgia,serif;color:#16241d;padding:2px 0 3px">' + esc(it.sub) + "</div></div>" +
        '<div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid #16241d;margin-top:-1px"></div></div>';
    } else if (it.kind === "crew") {
      w = 34; hgt = 34; ax = 17; ay = 17;
      html = '<div class="velo-pin" style="' + op + "width:34px;height:34px;box-sizing:border-box;background:" + it.color + ";color:" + (it.fg || "#fff") + ";border:2px solid #16241d;display:grid;place-items:center;font:600 11px/1 IBM Plex Mono,monospace;box-shadow:" + shadow + (on ? ";outline:3px solid #f0b429" : "") + '">' + esc(it.label) + "</div>";
    } else {
      /* route: a map-pin teardrop, tip on the start point */
      w = 28; hgt = 32; ax = 14; ay = 29;
      html = '<div class="velo-pin" style="' + op + 'position:relative;width:28px;height:32px">' +
        '<span style="position:absolute;left:3px;top:1px;width:22px;height:22px;box-sizing:border-box;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:' + it.color + ";border:3px solid #16241d;box-shadow:0 0 0 " + (on ? "3px #f0b429" : "2px #fff") + '"></span>' +
        '<span style="position:absolute;left:10px;top:8px;width:8px;height:8px;border-radius:50%;background:#fff;border:2px solid #16241d;box-sizing:border-box"></span></div>';
    }
    return L.divIcon({ className: "", html: html, iconSize: [w, hgt], iconAnchor: [ax, ay] });
  }
  /* Props (besides the above): geo on items {key, pts, back} or {line}; hovered; onHover(id|null); pathAll (always draw every item's path); fitPath. */
  function VeloMap(props) {
    const el = R.useRef(null), st = R.useRef({}), pr = R.useRef(props);
    pr.current = props;
    const [ready, setReady] = R.useState(!!window.L);
    const [failed, setFailed] = R.useState(false);
    /* previews start only when scrolled near the viewport, so a page of cards doesn't spin up every map at once */
    const [visible, setVisible] = R.useState(!props.preview);
    R.useEffect(function () {
      if (visible) return;
      /* plain rect checks on scroll/resize (IntersectionObserver is unreliable in embedded previews) */
      const near = function () {
        const n = el.current; if (!n) return false;
        const r = n.getBoundingClientRect(), vh = window.innerHeight || 800;
        return r.bottom > -400 && r.top < vh + 400 && r.width > 0;
      };
      const check = function () { if (near()) { setVisible(true); off(); } };
      const off = function () { window.removeEventListener("scroll", check, true); window.removeEventListener("resize", check); clearInterval(poll); };
      window.addEventListener("scroll", check, { passive: true, capture: true });
      window.addEventListener("resize", check);
      const poll = setInterval(check, 700);
      check();
      return off;
    }, [visible]);
    R.useEffect(function () {
      let alive = true;
      loadLeaflet().then(function () { if (alive) setReady(true); }, function () { if (alive) setFailed(true); });
      return function () { alive = false; };
    }, []);
    R.useEffect(function () {
      if (!ready || !el.current || st.current.map || !visible) return;
      const L = window.L, still = !!props.preview;
      const map = L.map(el.current, still
        ? { zoomControl: false, dragging: false, touchZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, scrollWheelZoom: false, tap: false, attributionControl: true, zoomSnap: 0.25 }
        : { zoomControl: false, scrollWheelZoom: false, worldCopyJump: true });
      el.current.classList.add("velo-map");
      if (still) { el.current.classList.add("velo-map-still"); map.attributionControl.setPrefix(false); }
      else {
        L.control.zoom({ position: "topright" }).addTo(map);
        L.control.scale({ position: "bottomright", imperial: true, metric: false, maxWidth: 120 }).addTo(map);
      }
      const topo = L.tileLayer(OTM.url, OTM.opts);
      topo.addTo(map);
      if (!still) {
        map.on("zoomend", function () { if (st.current.recluster) st.current.recluster(); });
        map.on("click", function () { if (pr.current.onSelect) pr.current.onSelect(null); });
        map.on("focus", function () { map.scrollWheelZoom.enable(); });
        map.on("blur", function () { map.scrollWheelZoom.disable(); });
      }
      st.current = { map: map, layer: L.layerGroup().addTo(map), markers: {} };
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(function () { map.invalidateSize(); }) : null;
      if (ro) ro.observe(el.current);
      return function () { if (ro) ro.disconnect(); map.remove(); st.current = {}; };
    }, [ready, visible]);
    const items = props.items || [];
    const sig = items.map(function (i) { return i.id + (i.muted ? "m" : ""); }).join("|") + "|" + (props.center ? props.center.lat + "," + props.center.lon : "") + "|" + props.radiusMi;
    R.useEffect(function () {
      const S = st.current, L = window.L;
      if (!S.map) return;
      S.layer.clearLayers(); S.markers = {};
      const c = props.center, pts = [];
      let circle = null;
      if (c) {
        if (props.radiusMi && props.radiusMi < 2000) circle = L.circle([c.lat, c.lon], { radius: props.radiusMi * 1609.34, color: "#16241d", weight: 1.5, dashArray: "5 7", fillColor: "#2f7a52", fillOpacity: 0.035, interactive: false }).addTo(S.layer);
        /* label the ring where it crosses north, so the limit reads on the map itself */
        if (circle) {
          const lab = (props.radiusMi >= 1000 ? props.radiusMi.toLocaleString("en-US") : props.radiusMi) + " mi.";
          L.marker([c.lat + (props.radiusMi * 1609.34) / 111320, c.lon], { interactive: false, keyboard: false, zIndexOffset: -400, icon: L.divIcon({ className: "", iconSize: [80, 20], iconAnchor: [40, 10], html: '<div style="display:flex;justify-content:center"><span style="background:#16241d;color:#f4f1e6;font:600 10px/1 IBM Plex Mono,monospace;letter-spacing:.1em;text-transform:uppercase;padding:4px 7px;white-space:nowrap">' + lab + "</span></div>" }) }).addTo(S.layer);
        }
        L.marker([c.lat, c.lon], { interactive: false, keyboard: false, zIndexOffset: -500, icon: L.divIcon({ className: "", iconSize: [18, 18], iconAnchor: [9, 9], html: '<div style="width:18px;height:18px;box-sizing:border-box;border-radius:50%;background:#f0b429;border:3px solid #16241d;box-shadow:0 0 0 7px rgba(240,180,41,.28)"></div>' }) }).addTo(S.layer);
      }
      items.forEach(function (it) {
        if (it.line && it.line.length > 1) L.polyline(it.line, { color: it.color, weight: it.dashed ? 3 : 4, opacity: it.muted ? 0.45 : 0.9, dashArray: it.dashed ? "1 8" : null, lineCap: "round", interactive: false }).addTo(S.layer);
        pts.push([it.lat, it.lon]);
      });
      S.paths = L.layerGroup().addTo(S.layer);
      S.pins = L.layerGroup().addTo(S.layer);
      S.fitted = false;
      S.fit = function (b, o) {
        const m = S.map; if (!m || !m._container || !m._container.isConnected) return;
        try { m.fitBounds(b, o); } catch (e) { if (!m._loaded) m.setView(c ? [c.lat, c.lon] : [39.5, -98.35], c ? 11 : 4); }
      };
      S.drawPaths = function () {
        const P = pr.current, list = P.items || [];
        const want = P.pathAll ? list : list.filter(function (x) { return x.id === (S.hov || P.hovered || P.selected); });
        const token = (S.tok = (S.tok || 0) + 1);
        if (!want.length) { S.paths.clearLayers(); return; }
        Promise.all(want.map(function (it) { return getPath(it.geo).then(function (p) { return { it: it, p: p }; }); })).then(function (res) {
          if (token !== S.tok || !S.map) return;
          S.paths.clearLayers();
          const all = [];
          res.forEach(function (x) {
            if (!x.p || !x.p.line || x.p.line.length < 2) return;
            const line = x.p.line, col = x.it.color || "#2f7a52";
            L.polyline(line, { color: "#fff", weight: 10, opacity: 0.95, lineCap: "round", lineJoin: "round", interactive: false }).addTo(S.paths);
            L.polyline(line, { color: "#16241d", weight: 7, opacity: 0.9, lineCap: "round", lineJoin: "round", interactive: false }).addTo(S.paths);
            L.polyline(line, { color: col, weight: 4.5, opacity: 1, dashArray: x.p.exact ? null : "8 7", lineCap: "round", lineJoin: "round", interactive: false }).addTo(S.paths);
            const a = line[0], b = line[line.length - 1], far = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 0.0015;
            L.circleMarker(a, { radius: 6, color: "#16241d", weight: 2.5, fillColor: "#fff", fillOpacity: 1, interactive: false }).addTo(S.paths);
            if (far) L.marker(b, { interactive: false, keyboard: false, icon: L.divIcon({ className: "", iconSize: [14, 14], iconAnchor: [7, 7], html: '<div style="width:14px;height:14px;box-sizing:border-box;border:2px solid #16241d;background:conic-gradient(#16241d 0 25%,#fff 0 50%,#16241d 0 75%,#fff 0)"></div>' }) }).addTo(S.paths);
            all.push.apply(all, line);
          });
          const exact = res.every(function (x) { return !x.p || x.p.exact; });
          if (P.fitPath && !S.fitted && all.length) { S.fitted = exact; S.fit(all, { padding: P.preview ? [18, 18] : [28, 28] }); }
        });
      };
      S.recluster = function () {
        if (pr.current.preview || !S.map || !S.map._loaded) return;
        const map = S.map, sel = pr.current.selected;
        S.pins.clearLayers(); S.markers = {};
        const groups = [];
        items.forEach(function (it) {
          const p = map.latLngToLayerPoint([it.lat, it.lon]);
          if (it.id === sel) { groups.push({ p: p, list: [it], solo: true }); return; }
          let g = null;
          for (let i = 0; i < groups.length; i++) { const q = groups[i]; if (!q.solo && Math.abs(q.p.x - p.x) < 38 && Math.abs(q.p.y - p.y) < 38) { g = q; break; } }
          if (g) g.list.push(it); else groups.push({ p: p, list: [it] });
        });
        groups.forEach(function (g) {
          if (g.list.length === 1) {
            const it = g.list[0], on = it.id === sel;
            const m = L.marker([it.lat, it.lon], { icon: iconFor(L, it, on), title: it.title || "", riseOnHover: true, zIndexOffset: on ? 1000 : 0 }).addTo(S.pins);
            m.on("click", function (e) { L.DomEvent.stopPropagation(e); if (pr.current.onSelect) pr.current.onSelect(it.id); });
            m.on("mouseover", function () { S.hov = it.id; S.drawPaths(); if (pr.current.onHover) pr.current.onHover(it.id); });
            m.on("mouseout", function () { if (S.hov === it.id) { S.hov = null; S.drawPaths(); if (pr.current.onHover) pr.current.onHover(null); } });
            S.markers[it.id] = { m: m, it: it };
            return;
          }
          let la = 0, lo = 0; g.list.forEach(function (it) { la += it.lat; lo += it.lon; });
          const n = g.list.length, kind = g.list[0].kind || "ride";
          const noun = (kind === "route" ? "route" : kind === "crew" ? "crew" : "ride") + (n === 1 ? "" : "s");
          const allMuted = g.list.every(function (it) { return it.muted; });
          /* a group reads as a plain bubble: the count, what it counts, and a + that says "zoom in" */
          const d = Math.round(Math.min(64, 44 + Math.log10(n) * 12));
          const html = '<div class="velo-pin" style="' + (allMuted ? "opacity:.7;" : "") + "position:relative;width:" + d + "px;height:" + d + 'px;box-sizing:border-box;border-radius:50%;background:#16241d;color:#f4f1e6;border:3px solid #fff;box-shadow:0 0 0 2px #16241d,3px 3px 0 2px rgba(22,36,29,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:zoom-in">' +
            '<span style="font:600 ' + (n >= 100 ? 15 : 17) + 'px/1 Newsreader,Georgia,serif">' + n + "</span>" +
            '<span style="font:600 8px/1 IBM Plex Mono,monospace;letter-spacing:.1em;text-transform:uppercase;margin-top:2px;color:#b6ccbb">' + noun + "</span>" +
            '<span aria-hidden="true" style="position:absolute;right:-5px;top:-5px;width:18px;height:18px;box-sizing:border-box;border-radius:50%;background:#f0b429;color:#16241d;border:2px solid #16241d;display:grid;place-items:center;font:700 12px/1 IBM Plex Mono,monospace">+</span></div>';
          const m = L.marker([la / n, lo / n], { icon: L.divIcon({ className: "", html: html, iconSize: [d, d], iconAnchor: [d / 2, d / 2] }), title: n + " " + noun + " close together. Click to zoom in.", riseOnHover: true }).addTo(S.pins);
          m.on("click", function (e) {
            L.DomEvent.stopPropagation(e);
            const bounds = L.latLngBounds(g.list.map(function (it) { return [it.lat, it.lon]; }));
            if (bounds.getNorthEast().equals(bounds.getSouthWest()) || S.map.getZoom() >= 16) { if (pr.current.onSelect) pr.current.onSelect(g.list[0].id); S.map.setView(bounds.getCenter(), Math.max(S.map.getZoom(), 15)); }
            else S.fit(bounds, { padding: [60, 60] });
          });
        });
      };
      /* previews frame the route's waypoints straight away, then refit when the routed line lands */
      const way = props.preview ? [].concat.apply([], items.map(function (it) { return (it.geo && (it.geo.line || it.geo.pts)) || []; })) : [];
      if (way.length > 1) S.fit(way, { padding: [18, 18] });
      else if (pts.length) { if (c) pts.push([c.lat, c.lon]); S.fit(pts, { padding: [48, 48] }); }
      else if (circle) S.fit(circle.getBounds(), { padding: [24, 24] });
      else if (c) S.map.setView([c.lat, c.lon], 11);
      else S.map.setView([39.5, -98.35], 4);
      if (!S.map._loaded) S.map.setView(c ? [c.lat, c.lon] : [39.5, -98.35], c ? 11 : 4);
      S.recluster();
      S.drawPaths();
    }, [ready, visible, sig]);
    R.useEffect(function () {
      const S = st.current;
      if (!S.map || !S.recluster) return;
      S.recluster();
      const it = (props.items || []).find(function (x) { return x.id === props.selected; });
      if (it && S.map._loaded && !S.map.getBounds().pad(-0.15).contains([it.lat, it.lon])) S.map.panTo([it.lat, it.lon], { animate: true });
    }, [ready, visible, sig, props.selected]);
    R.useEffect(function () { const S = st.current; if (S.drawPaths) S.drawPaths(); }, [ready, visible, sig, props.selected, props.hovered]);
    return h("div", { style: { position: "relative", isolation: "isolate", width: "100%", height: props.height || 600 } },
      h("div", { ref: el, style: { position: "absolute", inset: 0, background: "#ece6d6", pointerEvents: props.preview ? "none" : null } }),
      !ready ? h("div", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: "IBM Plex Mono, monospace", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5a655a", background: "repeating-linear-gradient(135deg,#f7f4ec 0 9px,#eee8da 9px 18px)" } }, failed ? "Map couldn't load" : "Loading map…") : null);
  }
  window.VeloMap = VeloMap;
  if (typeof module !== "undefined") module.exports = { VeloMap: VeloMap };
})();
