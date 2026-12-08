/* Velo.party — glossary of riding + community terms, plus a lightweight
   hover/focus tooltip engine that auto-wires any chip whose text matches
   a term. Keeps the playful vocabulary but makes every word one hover from
   a plain-language explanation. Loads after ui.js (extends window.Velo). */

(function () {
  const GLOSSARY = {
    // — Surfaces —
    Paved: {
      cat: "Surfaces",
      def: "A smooth sealed road or path. Any bike is happy on it.",
    },
    "Bike path": {
      cat: "Surfaces",
      def: "A paved path just for bikes and walkers — no cars.",
    },
    Gravel: {
      cat: "Surfaces",
      def: "An unpaved road of small loose stones. Wider tyres help, but the gentle ones suit most bikes.",
    },
    Dirt: {
      cat: "Surfaces",
      def: "Packed earth tracks that can get muddy when wet.",
    },
    Trail: {
      cat: "Surfaces",
      def: "A narrow off-road path through woods or hills. Bumpier and slower than a road.",
    },
    // — How a ride feels —
    Spiciness: {
      cat: "How it feels",
      def: "How fast and hard the pace is, from very easy to fast. Higher means quicker riding.",
    },
    Rowdiness: {
      cat: "How it feels",
      def: "How technical and bumpy the route is, from smooth roads to rough trails. Higher means trickier ground.",
    },
    "No-drop": {
      cat: "How it feels",
      def: "Nobody is left behind — the group waits and regroups so everyone finishes together.",
    },
    Regroup: {
      cat: "How it feels",
      def: "Pausing to let everyone catch up before carrying on as a group.",
    },
    "Party pace": {
      cat: "How it feels",
      def: "Relaxed, social and fun — more chatting than racing.",
    },
    Tempo: {
      cat: "How it feels",
      def: "A steady, slightly quicker pace — brisk, but not a sprint.",
    },
    Conversational: {
      cat: "How it feels",
      def: "Easy enough that you can chat the whole way.",
    },
    Meander: {
      cat: "How it feels",
      def: "A slow, wandering ride with no rush at all.",
    },
    Adventure: {
      cat: "How it feels",
      def: "A longer, less predictable ride — expect a bit of everything.",
    },
    // — Things we do on rides —
    Coffeeneuring: {
      cat: "Ride culture",
      def: "A ride built around stopping for coffee — bonus points for visiting cafés.",
    },
    "Coffee outside": {
      cat: "Ride culture",
      def: "Bringing a stove or flask to brew coffee partway through the ride.",
    },
    "Dawn patrol": {
      cat: "Ride culture",
      def: "An early-morning ride that sets off around sunrise.",
    },
    "Hike-a-bike": {
      cat: "Ride culture",
      def: "A stretch too steep or rough to ride, so you push the bike a short way.",
    },
    Forage: {
      cat: "Ride culture",
      def: "Stopping to gather wild food like berries or mushrooms along the way.",
    },
    "Borrow-a-bike": {
      cat: "Ride culture",
      def: "A loaner bike you can use for the ride if you don't have one.",
    },
    "Night ride": {
      cat: "Ride culture",
      def: "A ride that happens after dark. Bring lights and a warm layer.",
    },
    "Beginner-friendly": {
      cat: "Ride culture",
      def: "Welcoming to first-timers — easy pace and a relaxed, no-pressure vibe.",
    },
    "Big day": {
      cat: "Ride culture",
      def: "A long, full-value ride — pack snacks and give yourself the day.",
    },
    "Epic climb": {
      cat: "Ride culture",
      def: "A long, sustained hill. Take it at your own pace; there's no rush.",
    },
    "Bakery stop": {
      cat: "Ride culture",
      def: "A planned pause at a bakery for pastries and a breather.",
    },
    "Snack-heavy": {
      cat: "Ride culture",
      def: "A ride built around frequent food stops — come hungry.",
    },
    "Quiet roads": {
      cat: "Ride culture",
      def: "A route that favours low-traffic lanes and back roads.",
    },
    Disco: {
      cat: "Ride culture",
      def: "A party ride with music, lights and a celebratory mood.",
    },
    Costume: {
      cat: "Ride culture",
      def: "Dress-up encouraged — wear something fun.",
    },
    "Soft-serve": {
      cat: "Ride culture",
      def: "A ride that detours or finishes for soft-serve ice cream.",
    },
    // — Gear —
    Lights: {
      cat: "Gear",
      def: "Front and rear bike lights, needed for any ride after dark.",
    },
    Panniers: {
      cat: "Gear",
      def: "Bags that clip onto a rack over your wheel to carry things.",
    },
    // — velo.party —
    Crew: {
      cat: "velo.party",
      def: "A local group that hosts rides regularly. Join the ones near you.",
    },
    Route: {
      cat: "velo.party",
      def: "A saved map of a ride you can preview, follow, or reuse.",
    },
    Host: {
      cat: "velo.party",
      def: "The person who organises a ride and looks after the group.",
    },
    RSVP: {
      cat: "velo.party",
      def: "Letting the host know you're coming so they can plan for you.",
    },
  };

  const ALIASES = {
    tarmac: "Paved",
    road: "Paved",
    sealed: "Paved",
    singletrack: "Trail",
    "nobody gets dropped": "No-drop",
    "nobody left behind": "No-drop",
    "no drop": "No-drop",
    "café hopping": "Coffeeneuring",
    "cafe hopping": "Coffeeneuring",
    "coffee ride": "Coffeeneuring",
    café: "Coffeeneuring",
    cafe: "Coffeeneuring",
    "panniers welcome": "Panniers",
    "all-day": "Big day",
    "all day": "Big day",
    beginner: "Beginner-friendly",
    spicy: "Spiciness",
    rowdy: "Rowdiness",
  };

  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  // lowercase index: term + alias -> canonical key
  const INDEX = {};
  Object.keys(GLOSSARY).forEach((k) => (INDEX[k.toLowerCase()] = k));
  Object.keys(ALIASES).forEach((a) => (INDEX[a] = ALIASES[a]));
  function resolve(text) {
    if (!text) return null;
    return INDEX[String(text).trim().toLowerCase()] || null;
  }

  /* ---------- tooltip singleton ---------- */
  let tip;
  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.className = "velo-tip";
    tip.id = "velo-tip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
    return tip;
  }
  function showTip(el) {
    const key = el.dataset.term;
    const entry = GLOSSARY[key];
    if (!entry) return;
    const t = ensureTip();
    t.innerHTML =
      `<span class="velo-tip__term">${key}</span>` +
      `<span class="velo-tip__cat">${entry.cat}</span>` +
      `<span class="velo-tip__def">${entry.def}</span>` +
      `<a class="velo-tip__more" href="glossary.html#${slug(key)}">Open glossary →</a>`;
    t.style.visibility = "hidden";
    t.classList.add("show");
    const r = el.getBoundingClientRect();
    const tw = t.offsetWidth,
      th = t.offsetHeight,
      gap = 10,
      pad = 8;
    let top = r.top - th - gap;
    let placeBelow = false;
    if (top < pad) {
      top = r.bottom + gap;
      placeBelow = true;
    }
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - tw - pad));
    t.style.top = Math.round(top + window.scrollY) + "px";
    t.style.left = Math.round(left + window.scrollX) + "px";
    t.dataset.place = placeBelow ? "below" : "above";
    t.style.visibility = "visible";
  }
  function hideTip() {
    if (tip) tip.classList.remove("show");
  }

  /* ---------- wiring ---------- */
  function tagEl(el) {
    if (el.dataset.gloss) return;
    const key = resolve(el.dataset.term || el.textContent);
    if (!key) return;
    el.dataset.gloss = "1";
    el.dataset.term = key;
    el.classList.add("gloss");
    if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
    el.setAttribute("aria-label", key + ": " + GLOSSARY[key].def);
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll(".chip, [data-term]").forEach(tagEl);
    // also tag a candidate root itself
    if (root.matches && (root.matches(".chip") || root.matches("[data-term]")))
      tagEl(root);
  }
  function initGlossary(root) {
    ensureTip();
    scan(root || document);
    // delegated hover/focus
    if (!initGlossary._bound) {
      initGlossary._bound = true;
      document.addEventListener("mouseover", (e) => {
        const el = e.target.closest && e.target.closest("[data-gloss]");
        if (el) showTip(el);
      });
      document.addEventListener("mouseout", (e) => {
        const el = e.target.closest && e.target.closest("[data-gloss]");
        if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) hideTip();
      });
      document.addEventListener("focusin", (e) => {
        const el = e.target.closest && e.target.closest("[data-gloss]");
        if (el) showTip(el);
      });
      document.addEventListener("focusout", hideTip);
      window.addEventListener("scroll", hideTip, true);
      window.addEventListener("resize", hideTip);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") hideTip();
      });
      // auto-wire dynamically added chips
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          for (const n of m.addedNodes) {
            if (n.nodeType === 1 && n.id !== "velo-tip") scan(n);
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  Object.assign(window.Velo || (window.Velo = {}), {
    GLOSSARY,
    glossarySlug: slug,
  });
  document.addEventListener("DOMContentLoaded", () => initGlossary());
})();
