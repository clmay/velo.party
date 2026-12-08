/* velo.party hash router — real, shareable URLs for a single-page app that also works from file://.
   Routes:
     #/                 home (dashboard when logged in)
     #/rides  #/routes  #/crews   each takes an optional quick view: #/rides/going+hosting, #/routes/favs+uploaded, #/crews/joined+managed+owned
     #/ride/:id  #/route/:id  #/crew/:id  #/rider/:name  #/profile (you; #/profile/as-anyone|as-crewmate|as-ridden previews it as another rider)
     crew pages (and #/dashboard/rides) take extra segments, in any order:
       rides | routes        which embedded browser is showing (rides is the default)
       past | all            the rides browser's date scope (upcoming is the default)
       hosting               only rides they host
       anything else         a section to jump to (members, map, ridden; on profiles: upcoming, log, routes, crews)
     ride and route pages take a section segment too: #/route/:id/ridden
     #/new/:kind  #/edit/:kind/:id        editor (kind: ride | route | crew)
     #/dashboard/:tab (old links: the app redirects them to the matching quick view)  #/settings(/section)  #/activity(/rides|routes|crews|notifications(/category))  #/plans  #/glossary  #/login
   Classic script: exposes window.VeloRouter. */
(function () {
  const DETAIL = { ride: "ride", route: "route", crew: "crew", rider: "profile" };
  const SIMPLE = { "": "home", rides: "rides", routes: "routes", crews: "crews", settings: "settings", plans: "plan", glossary: "glossary", login: "auth", profile: "profile" };
  const enc = encodeURIComponent, dec = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  function extras(out, rest, scoped) {
    rest.forEach((t) => {
      if (scoped && (t === "rides" || t === "routes")) out.pageTab = t;
      else if (scoped && (t === "past" || t === "all")) out.when = t;
      else if (scoped && t === "hosting") out.role = "hosting";
      else if (/^as-(anyone|crewmate|ridden)$/.test(t)) out.viewAs = t.slice(3);
      else if (/^[a-z]+$/.test(t)) out.at = t;
    });
    return out;
  }
  function parse(hash) {
    const parts = String(hash || "").replace(/^#\/?/, "").split("/").filter(Boolean);
    const [a = "", b, c] = parts;
    if (DETAIL[a] && b) return extras({ view: DETAIL[a], sel: dec(b) }, parts.slice(2), a === "crew" || a === "rider");
    if (a === "settings") return extras({ view: "settings" }, parts.slice(1), false);
    if (a === "profile") return extras({ view: "profile" }, parts.slice(1), true);
    if (a === "new" && b) return { view: "editor", kind: b, editId: null };
    if (a === "edit" && b && c) return { view: "editor", kind: b, editId: dec(c) };
    if (a === "dashboard") return extras({ view: "manage", tab: !b || b === "overview" || b === "invites" ? "rides" : b }, parts.slice(2), !b || b === "rides" || b === "routes");
    if ((a === "rides" || a === "routes" || a === "crews") && b) return { view: a, quick: b.split("+").filter(Boolean) };
    if (a === "activity") return { view: "activity", actFilter: ["rides", "routes", "crews", "notifications"].includes(b) ? b : null, actSub: b && c && /^[a-z0-9-]+$/.test(c) ? c : null };
    if (a in SIMPLE) return { view: SIMPLE[a] };
    return { view: "home", notFound: true };
  }
  function tail(s, scoped) {
    const t = [];
    if (scoped) {
      if (s.pageTab === "routes") t.push("routes");
      else if ((s.when && s.when !== "upcoming") || s.role) { t.push("rides"); if (s.when && s.when !== "upcoming") t.push(s.when); if (s.role) t.push("hosting"); }
    }
    if (s.viewAs) t.push("as-" + s.viewAs);
    if (s.at) t.push(s.at);
    return t.length ? "/" + t.join("/") : "";
  }
  function build(s) {
    const v = s.view;
    if (v === "ride" || v === "route" || v === "crew") return "#/" + v + "/" + enc(s.sel || "") + tail(s, v === "crew");
    if (v === "profile") return (s.sel && s.sel !== "me" ? "#/rider/" + enc(s.sel) : "#/profile") + tail(s, false);
    if (v === "editor") return s.editId ? "#/edit/" + s.kind + "/" + enc(s.editId) : "#/new/" + (s.kind || "ride");
    if (v === "home") return "#/";
    if (v === "settings") return "#/settings" + tail(s, false);
    if (v === "activity") return "#/activity" + (s.actFilter ? "/" + s.actFilter + (s.actSub ? "/" + s.actSub : "") : "");
    if (v === "manage") { const tb = !s.tab || s.tab === "overview" || s.tab === "invites" ? "rides" : s.tab, t = tail(Object.assign({}, s, { pageTab: null }), tb === "rides"); return tb === "rides" && !t ? "#/" : "#/dashboard/" + tb + t; }
    if ((v === "rides" || v === "routes" || v === "crews") && s.quick && s.quick.length) return "#/" + v + "/" + s.quick.join("+");
    const back = { rides: "rides", routes: "routes", crews: "crews", settings: "settings", plan: "plans", glossary: "glossary", auth: "login" };
    return "#/" + (back[v] || "");
  }
  window.VeloRouter = { parse, build };
})();
