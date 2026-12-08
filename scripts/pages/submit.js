document.getElementById("nav").innerHTML = Velo.nav("submit");
document.getElementById("footer").innerHTML = Velo.footer();

/* ---------- place search (mock autocomplete) ---------- */
(function () {
  const PLACES = [
    { name: "Sentinel Roasters", address: "112 Alder St, Riverside" },
    { name: "Greenway Pavilion", address: "East Lawn, Greenway Park" },
    { name: "Old Cannery Clock Tower", address: "Pier 2, Tideflats" },
    { name: "Cedarwood Bakehouse", address: "8 North Slip Rd" },
    { name: "Tideflats Boat Ramp", address: "Harbour Rd, Tideflats" },
    { name: "Forest Park Gate 4", address: "Ridgeline Trailhead" },
    { name: "Understory Café", address: "30 Fern Gully Ln" },
    { name: "Quarry Lookout", address: "Quarry & Ridge Rd" },
    { name: "Salmonberry Trailhead", address: "Forest Park, West End" },
    { name: "Bluff Inlet Carpark", address: "Inlet Rd, North Bluff" },
  ];
  const wrap = document.getElementById("placeSearch"),
    input = document.getElementById("placeInput"),
    menu = document.getElementById("placeMenu"),
    picked = document.getElementById("placePicked");
  let active = -1,
    results = [];
  function open(q) {
    const ql = (q || "").trim().toLowerCase();
    results = ql
      ? PLACES.filter((p) =>
          (p.name + " " + p.address).toLowerCase().includes(ql),
        )
      : PLACES.slice(0, 6);
    menu.innerHTML = results.length
      ? results
          .map(
            (p, i) =>
              `<button type="button" class="placesearch__opt" data-i="${i}"><span class="placesearch__nm">${p.name}</span><span class="placesearch__ad">${p.address}</span></button>`,
          )
          .join("")
      : `<div class="placesearch__empty">No matches — “${q}” will be saved as a custom spot.</div>`;
    menu.hidden = false;
    active = -1;
  }
  function close() {
    menu.hidden = true;
    active = -1;
  }
  function choose(p) {
    if (!p) return;
    input.value = p.name;
    close();
    picked.hidden = false;
    picked.innerHTML = `<span class="ic">${Velo.icon("pin")}</span><div style="min-width:0"><div class="placesearch__pnm">${p.name}</div><div class="placesearch__pad">${p.address}</div><a class="placesearch__pmap" href="${Velo.mapUrl(p.name + ", " + p.address)}" target="_blank" rel="noopener">${Velo.icon("external")} Open in Maps</a></div><button type="button" class="placesearch__pclear" aria-label="Clear selection">✕</button>`;
    picked
      .querySelector(".placesearch__pclear")
      .addEventListener("click", () => {
        picked.hidden = true;
        input.value = "";
        input.focus();
      });
  }
  input.addEventListener("input", () => open(input.value));
  input.addEventListener("focus", () => open(input.value));
  input.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    const opts = [...menu.querySelectorAll(".placesearch__opt")];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      active = Math.min(active + 1, opts.length - 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      active = Math.max(active - 1, 0);
    } else if (e.key === "Enter") {
      if (active >= 0) {
        e.preventDefault();
        choose(results[active]);
      }
      return;
    } else if (e.key === "Escape") {
      close();
      return;
    } else return;
    opts.forEach((o, i) => o.classList.toggle("is-active", i === active));
  });
  menu.addEventListener("click", (e) => {
    const b = e.target.closest(".placesearch__opt");
    if (b) choose(results[+b.dataset.i]);
  });
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) close();
  });
})();

/* ---------- route: pick a saved one or add new ---------- */
(function () {
  const sel = document.getElementById("routeSel"),
    neu = document.getElementById("routeNew");
  if (!sel) return;
  const routes = window.VELO_ROUTES || [];
  sel.innerHTML =
    `<option value="">— Select a saved route —</option>` +
    routes
      .map(
        (r) => `<option value="${r.id}">${r.name} · ${r.distance}km</option>`,
      )
      .join("") +
    `<option value="__new">＋ Add a new route…</option>`;
  sel.addEventListener("change", () => {
    neu.hidden = sel.value !== "__new";
  });
})();

/* ---------- tag combobox: fuzzy-search existing tags, or coin a new one ---------- */
(function () {
  const COUNT = {};
  VELO_RIDES.forEach((r) =>
    (r.tags || []).forEach((t) => (COUNT[t] = (COUNT[t] || 0) + 1)),
  );
  const ALL = Velo.allTags(VELO_RIDES).sort(
    (a, b) => COUNT[b] - COUNT[a] || a.localeCompare(b),
  );

  const box = document.getElementById("tagbox");
  const control = document.getElementById("tagControl");
  const tokensEl = document.getElementById("tagTokens");
  const input = document.getElementById("tagInput");
  const menu = document.getElementById("tagMenu");
  const grid = document.getElementById("tagGrid");
  const headTtl = document.getElementById("tagMenuTitle");
  const headMeta = document.getElementById("tagMenuMeta");
  const selected = [];
  let opts = [],
    active = -1;

  const norm = (s) => s.trim().toLowerCase();
  const esc = (s) =>
    s.replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );

  // contiguous substring scores highest; falls back to subsequence ("fuzzy") match
  function match(q, t) {
    q = norm(q);
    if (!q) return { score: 0, html: esc(t) };
    const tl = t.toLowerCase(),
      idx = tl.indexOf(q);
    if (idx >= 0) {
      const html =
        esc(t.slice(0, idx)) +
        "<b>" +
        esc(t.slice(idx, idx + q.length)) +
        "</b>" +
        esc(t.slice(idx + q.length));
      return { score: 2000 - idx, html };
    }
    let qi = 0,
      html = "";
    for (let i = 0; i < t.length; i++) {
      if (qi < q.length && tl[i] === q[qi]) {
        html += "<b>" + esc(t[i]) + "</b>";
        qi++;
      } else html += esc(t[i]);
    }
    return qi === q.length ? { score: 1000 - t.length, html } : null;
  }

  function renderTokens() {
    tokensEl.innerHTML = selected
      .map(
        (t) =>
          `<span class="tag-token">${esc(t)}<button type="button" data-rm="${esc(t)}" aria-label="Remove ${esc(t)}">&times;</button></span>`,
      )
      .join("");
  }
  function addTag(t) {
    t = t.trim();
    if (!t) return;
    if (!selected.some((x) => norm(x) === norm(t))) selected.push(t);
    input.value = "";
    renderTokens();
    buildMenu();
  }
  function removeTag(t) {
    const i = selected.indexOf(t);
    if (i >= 0) selected.splice(i, 1);
    renderTokens();
    buildMenu();
  }

  function buildMenu() {
    const q = input.value,
      ql = norm(q),
      taken = new Set(selected.map(norm));
    const existing = ALL.filter((t) => !taken.has(norm(t)))
      .map((t) => {
        const m = match(q, t);
        return (
          m && {
            type: "existing",
            value: t,
            html: m.html,
            count: COUNT[t],
            score: m.score,
          }
        );
      })
      .filter(Boolean);
    // no query -> alphabetical; querying -> best matches first, then alphabetical
    existing.sort((a, b) =>
      ql
        ? b.score - a.score || a.value.localeCompare(b.value)
        : a.value.localeCompare(b.value),
    );
    opts = existing;
    if (ql && !ALL.some((t) => norm(t) === ql) && !taken.has(ql))
      opts.push({ type: "new", value: q.trim() });
    active = ql && opts.length ? 0 : -1;
    paintMenu();
  }
  function paintMenu() {
    headTtl.textContent = input.value.trim() ? "Matches" : "Tap to add";
    const nExisting = opts.filter((o) => o.type === "existing").length;
    headMeta.textContent = nExisting
      ? nExisting + (nExisting === 1 ? " tag" : " tags")
      : "";
    if (!opts.length) {
      grid.innerHTML = `<span class="tag-empty">${
        input.value.trim()
          ? "Press Enter to add &ldquo;" + esc(input.value.trim()) + "&rdquo;"
          : "All tags added — type to invent a new one."
      }</span>`;
      return;
    }
    grid.innerHTML = opts
      .map((o, i) =>
        o.type === "new"
          ? `<button type="button" class="tag-pill tag-pill--new${i === active ? " is-active" : ""}" role="option" data-i="${i}" aria-selected="${i === active}"><span class="tag-pill__plus">+</span><span class="tag-pill__lbl">Add &ldquo;${esc(o.value)}&rdquo;</span></button>`
          : `<button type="button" class="tag-pill${i === active ? " is-active" : ""}" role="option" data-i="${i}" aria-selected="${i === active}"><span class="tag-pill__lbl">${o.html}</span><span class="tag-pill__count">${o.count}</span></button>`,
      )
      .join("");
  }
  function ensureVisible() {
    const el = grid.querySelector(`[data-i="${active}"]`);
    if (!el) return;
    const top = el.offsetTop,
      bottom = top + el.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top - 11;
    else if (bottom > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = bottom - menu.clientHeight + 11;
  }
  function openMenu() {
    buildMenu();
    menu.classList.add("open");
    input.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    menu.classList.remove("open");
    input.setAttribute("aria-expanded", "false");
  }
  function choose(i) {
    const o = opts[i];
    if (o) {
      addTag(o.value);
      openMenu();
    }
  }

  control.addEventListener("mousedown", (e) => {
    if (e.target === control || e.target === tokensEl) {
      e.preventDefault();
      input.focus();
    }
  });
  tokensEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]");
    if (b) removeTag(b.dataset.rm);
  });
  input.addEventListener("focus", () => {
    control.classList.add("is-focus");
    openMenu();
  });
  input.addEventListener("input", openMenu);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (opts.length) {
        active = (active + 1) % opts.length;
        paintMenu();
        ensureVisible();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (opts.length) {
        active = (active - 1 + opts.length) % opts.length;
        paintMenu();
        ensureVisible();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && opts[active]) choose(active);
      else if (input.value.trim()) addTag(input.value);
    } else if (e.key === "Backspace" && !input.value && selected.length) {
      removeTag(selected[selected.length - 1]);
    } else if (e.key === "Escape") {
      closeMenu();
      input.blur();
    }
  });
  menu.addEventListener("mousedown", (e) => {
    const el = e.target.closest(".tag-pill");
    if (el) {
      e.preventDefault();
      choose(+el.dataset.i);
    }
  });
  menu.addEventListener("mousemove", (e) => {
    const el = e.target.closest(".tag-pill");
    if (el) {
      const i = +el.dataset.i;
      if (i !== active) {
        active = i;
        paintMenu();
      }
    }
  });
  document.addEventListener("click", (e) => {
    if (!box.contains(e.target)) {
      control.classList.remove("is-focus");
      closeMenu();
    }
  });

  renderTokens();
})();
