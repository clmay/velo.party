/* Velo.party — unified resource bar.
   One component, identical UX across Rides · Routes · Crews · Posts.
   Only the labels, filter fields, sort options, search target and the
   "add" button differ per page — everything else is shared here.

   Usage:
     const bar = Velo.resourceBar({
       lead: someEl,                          // optional element shown first (e.g. view toggle)
       search: { placeholder:'Search routes', text:r => r.name+' '+r.area },
       filters: [
         { key:'provider', label:'Source', type:'multi',
           options:[{value:'Strava',label:'Strava',dot:'var(--coral-500)'}, …],
           get:r => r.provider, span:2 },
         { key:'distance', label:'Distance', type:'range',
           min:10, max:90, step:5, format:v=>v+' km', get:r => r.distance },
       ],
       sort: { default:'saved', options:[{value:'saved',label:'Most saved'}, …] },
       add: { label:'Save a route', href:'#' },
       countNoun: ['route','routes'],
       onChange: render,
     });
     mountEl.appendChild(bar.el);
     // in render(): list.filter(bar.passes); sort by bar.sortValue(); bar.setCount(n, total);
*/
(function () {
  const SEARCH_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`;
  const FILTER_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></svg>`;
  const RESET_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5v5h5"/><path d="M4 10a8 8 0 1 1 1.6 5.4"/></svg>`;
  const PLUS_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px"><path d="M12 5v14M5 12h14"/></svg>`;

  /* ---------- dual-range slider factory ---------- */
  function makeRange(opts) {
    const { min, max, step = 1, format = (v) => v, klass = "" } = opts;
    let lo = min,
      hi = max;
    const wrap = document.createElement("div");
    wrap.className = "rng " + klass;
    wrap.innerHTML = `<div class="rng__head"><span data-lo></span><span data-hi></span></div>
       <div class="rng__track"><div class="rng__fill"></div>
         <button type="button" class="rng__thumb" data-t="lo" aria-label="minimum"></button>
         <button type="button" class="rng__thumb" data-t="hi" aria-label="maximum"></button>
       </div>`;
    const track = wrap.querySelector(".rng__track");
    const fill = wrap.querySelector(".rng__fill");
    const tLo = wrap.querySelector('[data-t="lo"]');
    const tHi = wrap.querySelector('[data-t="hi"]');
    const loLab = wrap.querySelector("[data-lo]");
    const hiLab = wrap.querySelector("[data-hi]");
    const pct = (v) => ((v - min) / (max - min)) * 100;
    function paint() {
      tLo.style.left = pct(lo) + "%";
      tHi.style.left = pct(hi) + "%";
      fill.style.left = pct(lo) + "%";
      fill.style.right = 100 - pct(hi) + "%";
      loLab.innerHTML = format(lo);
      hiLab.innerHTML = format(hi);
    }
    function valFromX(x) {
      const rect = track.getBoundingClientRect();
      const r = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
      return Math.max(
        min,
        Math.min(max, Math.round((min + r * (max - min)) / step) * step),
      );
    }
    function bind(thumb, which) {
      thumb.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        thumb.setPointerCapture(e.pointerId);
        const move = (ev) => {
          const v = valFromX(ev.clientX);
          if (which === "lo") lo = Math.min(v, hi);
          else hi = Math.max(v, lo);
          paint();
          opts.onChange && opts.onChange();
        };
        const up = () => {
          thumb.removeEventListener("pointermove", move);
          thumb.removeEventListener("pointerup", up);
        };
        thumb.addEventListener("pointermove", move);
        thumb.addEventListener("pointerup", up);
      });
    }
    bind(tLo, "lo");
    bind(tHi, "hi");
    track.addEventListener("pointerdown", (e) => {
      if (e.target.classList.contains("rng__thumb")) return;
      const v = valFromX(e.clientX);
      if (Math.abs(v - lo) <= Math.abs(v - hi)) lo = Math.min(v, hi);
      else hi = Math.max(v, lo);
      paint();
      opts.onChange && opts.onChange();
    });
    paint();
    return {
      el: wrap,
      get: () => [lo, hi],
      reset() {
        lo = min;
        hi = max;
        paint();
      },
      isFull: () => lo === min && hi === max,
    };
  }

  /* ---------- the bar ---------- */
  function resourceBar(cfg) {
    cfg = cfg || {};
    const onChange = () => cfg.onChange && cfg.onChange();
    const state = {
      q: "",
      sort: cfg.sort
        ? cfg.sort.default != null
          ? cfg.sort.default
          : cfg.sort.options[0].value
        : null,
    };
    const fields = []; // { f, ctrl, kind }

    const root = document.createElement("div");
    root.className = "rbar";
    const main = document.createElement("div");
    main.className = "rbar__main";
    root.appendChild(main);

    // lead slot (e.g. a view toggle)
    if (cfg.lead) main.appendChild(cfg.lead);

    // search
    if (cfg.search) {
      const s = document.createElement("div");
      s.className = "rbar__search";
      s.innerHTML = `${SEARCH_ICON}<input type="search" autocomplete="off" spellcheck="false" placeholder="${cfg.search.placeholder || "Search"}">`;
      const input = s.querySelector("input");
      input.addEventListener("input", () => {
        state.q = input.value.trim().toLowerCase();
        onChange();
      });
      main.appendChild(s);
    }

    // filters button + panel
    let badgeEl = null,
      hintEl = null,
      fbtn = null;
    if (cfg.filters && cfg.filters.length) {
      fbtn = document.createElement("button");
      fbtn.type = "button";
      fbtn.className = "tbtn rbar__filter";
      fbtn.setAttribute("aria-expanded", "false");
      fbtn.innerHTML = `${FILTER_ICON}<span>Filters</span><span class="rbar__badge" hidden>0</span>`;
      badgeEl = fbtn.querySelector(".rbar__badge");
      main.appendChild(fbtn);

      const panel = document.createElement("div");
      panel.className = "rbar__panel";
      const grid = document.createElement("div");
      grid.className = "rbar__grid";
      panel.appendChild(grid);
      let lastGroup = null;

      cfg.filters.forEach((f) => {
        if (f.group && f.group !== lastGroup) {
          lastGroup = f.group;
          const head = document.createElement("div");
          head.className = "rfield rfield--head";
          head.textContent = f.group;
          grid.appendChild(head);
        }
        const cell = document.createElement("div");
        cell.className =
          "rfield" +
          (f.span === 2 ? " rfield--span2" : "") +
          (f.span === "full" ? " rfield--span4" : "");
        const lab = document.createElement("div");
        lab.className = "rfield__lab";
        lab.innerHTML = `${f.icon || ""}<span>${f.label}</span>${f.note ? `<span class="muted">· ${f.note}</span>` : ""}`;
        cell.appendChild(lab);

        if (f.type === "range") {
          const ctrl = makeRange({
            min: f.min,
            max: f.max,
            step: f.step || 1,
            klass: f.klass || "",
            format: f.format || ((v) => v),
            onChange,
          });
          cell.appendChild(ctrl.el);
          fields.push({ f, ctrl, kind: "range" });
        } else if (!f.tags && !f.dropdown) {
          // inline toggle pills — Quick Views + plain multiselects (Crew, Surface, Source)
          const sel = new Set();
          const m = document.createElement("div");
          m.className = "msel" + (f.tags ? " msel--tags" : "");
          m.innerHTML = f.options
            .map(
              (o) =>
                `<button type="button" data-v="${o.value}" aria-pressed="false">${o.dot ? `<span class="msel-dot" style="background:${o.dot}"></span>` : ""}${o.label}</button>`,
            )
            .join("");
          m.addEventListener("click", (e) => {
            const b = e.target.closest("button");
            if (!b) return;
            const v = b.dataset.v,
              on = !sel.has(v);
            on ? sel.add(v) : sel.delete(v);
            b.setAttribute("aria-pressed", on);
            onChange();
          });
          cell.appendChild(m);
          fields.push({ f, ctrl: { el: m, set: sel }, kind: "multi" });
        } else {
          // 'multi' — searchable dropdown, with add for tag fields
          const sel = new Set();
          const opts = f.options.slice();
          const wrap = document.createElement("div");
          wrap.style.cssText = "position:relative;";
          const trigger = document.createElement("button");
          trigger.type = "button";
          trigger.style.cssText =
            "width:100%; display:flex; align-items:center; gap:5px; flex-wrap:wrap; min-height:38px; padding:6px 11px; border:var(--bw) solid var(--ink); border-radius:var(--radius-md); background:var(--surface-card); cursor:pointer; box-shadow:var(--shadow-xs);";
          const pop = document.createElement("div");
          pop.style.cssText =
            "position:absolute; top:calc(100% + 6px); left:0; right:0; z-index:60; background:var(--surface-card); border:var(--bw-thick) solid var(--ink); border-radius:var(--radius-md); box-shadow:var(--shadow-lg); padding:8px; display:none;";
          const srch = document.createElement("input");
          srch.type = "text";
          srch.placeholder = f.tags ? "Search or add…" : "Search…";
          srch.style.cssText =
            "width:100%; margin-bottom:8px; font-family:var(--font-sans); font-size:13px; padding:7px 11px; border:var(--bw) solid var(--ink); border-radius:var(--radius-pill); background:var(--surface-2); color:var(--ink);";
          const list = document.createElement("div");
          list.className = "msel" + (f.tags ? " msel--tags" : "");
          list.style.cssText = "max-height:188px; overflow:auto;";
          const addRow = document.createElement("button");
          addRow.type = "button";
          addRow.style.cssText =
            "display:none; width:100%; text-align:left; margin-top:6px; padding:8px 11px; border:var(--bw) dashed var(--ink); border-radius:var(--radius-md); background:var(--lichen-50); cursor:pointer; font-family:var(--font-sans); font-weight:700; font-size:13px; color:var(--ink);";
          const btnHTML = (o) =>
            `<button type="button" data-v="${o.value}" aria-pressed="${sel.has(o.value)}">${o.dot ? `<span class="msel-dot" style="background:${o.dot}"></span>` : ""}${o.label}</button>`;
          function paintList() {
            const q = srch.value.trim().toLowerCase();
            const vis = opts.filter((o) => o.label.toLowerCase().includes(q));
            list.innerHTML = vis.length
              ? vis.map(btnHTML).join("")
              : f.tags
                ? ""
                : '<div style="padding:8px 11px; color:var(--ink-4); font-family:var(--font-mono); font-size:12px">No matches</div>';
            const exact = opts.some((o) => o.label.toLowerCase() === q);
            if (f.tags && q && !exact) {
              addRow.style.display = "";
              addRow.innerHTML = `${PLUS_ICON} Add “${srch.value.trim()}”`;
            } else addRow.style.display = "none";
          }
          function paintTrigger() {
            if (sel.size === 0) {
              trigger.innerHTML = `<span style="font-family:var(--font-mono); font-size:12px; text-transform:uppercase; letter-spacing:.04em; color:var(--ink-4)">Any</span>`;
              return;
            }
            trigger.innerHTML = [...sel]
              .map((v) => {
                const o = opts.find((x) => x.value === v);
                return `<span class="chip chip--solid" style="text-transform:none; pointer-events:none">${o ? o.label : v}</span>`;
              })
              .join("");
          }
          function addTag() {
            const val = srch.value.trim();
            if (!val) return;
            let found = opts.find(
              (o) => o.label.toLowerCase() === val.toLowerCase(),
            );
            if (!found) {
              found = { value: val, label: val };
              opts.push(found);
            }
            sel.add(found.value);
            srch.value = "";
            paintList();
            paintTrigger();
            onChange();
          }
          paintList();
          paintTrigger();
          trigger.addEventListener("click", () => {
            const open = pop.style.display === "none";
            pop.style.display = open ? "block" : "none";
            if (open) {
              srch.focus();
            }
          });
          srch.addEventListener("input", paintList);
          addRow.addEventListener("click", addTag);
          if (f.tags)
            srch.addEventListener("keydown", (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                const q = srch.value.trim().toLowerCase();
                if (q && !opts.some((o) => o.label.toLowerCase() === q))
                  addTag();
              }
            });
          list.addEventListener("click", (e) => {
            const b = e.target.closest("button[data-v]");
            if (!b) return;
            const v = b.dataset.v,
              on = !sel.has(v);
            on ? sel.add(v) : sel.delete(v);
            b.setAttribute("aria-pressed", on);
            paintTrigger();
            onChange();
          });
          document.addEventListener("click", (e) => {
            if (!wrap.contains(e.target)) pop.style.display = "none";
          });
          pop.appendChild(srch);
          pop.appendChild(list);
          pop.appendChild(addRow);
          wrap.appendChild(trigger);
          wrap.appendChild(pop);
          cell.appendChild(wrap);
          fields.push({
            f,
            ctrl: {
              el: list,
              set: sel,
              repaint: () => {
                paintList();
                paintTrigger();
              },
            },
            kind: "multi",
          });
        }
        grid.appendChild(cell);
      });

      const foot = document.createElement("div");
      foot.className = "rbar__foot";
      hintEl = document.createElement("span");
      hintEl.className = "rbar__hint";
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "rbar__reset";
      reset.innerHTML = `${RESET_ICON} Reset`;
      reset.addEventListener("click", () => {
        resetAll();
        onChange();
      });
      const collapse = document.createElement("button");
      collapse.type = "button";
      collapse.className = "rbar__reset";
      collapse.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px"><path d="M6 15l6-6 6 6"/></svg> Collapse';
      collapse.addEventListener("click", () => {
        root.classList.remove("is-open");
        if (fbtn) fbtn.setAttribute("aria-expanded", "false");
      });
      hintEl.style.marginRight = "auto";
      foot.appendChild(hintEl);
      foot.appendChild(collapse);
      foot.appendChild(reset);
      panel.appendChild(foot);
      root.appendChild(panel);

      fbtn.addEventListener("click", () => {
        const open = root.classList.toggle("is-open");
        fbtn.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", (e) => {
        if (root.classList.contains("is-open") && !root.contains(e.target)) {
          root.classList.remove("is-open");
          fbtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // sort
    if (cfg.sort) {
      const sortCtrl = Velo.pillSelect({
        label: "Sort",
        icon: Velo.SORT_ICON,
        defaultValue: state.sort,
        options: cfg.sort.options,
        onChange: (v) => {
          state.sort = v;
          onChange();
        },
      });
      main.appendChild(sortCtrl.el);
    }

    // count sits in the left control cluster, right after Sort
    const countEl = document.createElement("span");
    countEl.className = "rbar__count";
    main.appendChild(countEl);

    // spacer pushes the add button to the right
    const spacer = document.createElement("div");
    spacer.className = "rbar__spacer";
    main.appendChild(spacer);

    if (cfg.add) {
      const a = document.createElement("a");
      a.className = "btn btn--accent btn--sm rbar__add";
      a.href = cfg.add.href || "#";
      a.innerHTML = `${PLUS_ICON}${cfg.add.label}`;
      main.appendChild(a);
    }

    /* ---- logic ---- */
    function activeCount() {
      let n = 0;
      fields.forEach(({ ctrl, kind }) => {
        if (kind === "range") {
          if (!ctrl.isFull()) n++;
        } else if (ctrl.set.size) n++;
      });
      return n;
    }
    function resetAll() {
      fields.forEach(({ ctrl, kind }) => {
        if (kind === "range") ctrl.reset();
        else {
          ctrl.set.clear();
          ctrl.el
            .querySelectorAll("button")
            .forEach((b) => b.setAttribute("aria-pressed", "false"));
          ctrl.repaint && ctrl.repaint();
        }
      });
    }
    function passes(item) {
      if (state.q && cfg.search && cfg.search.text) {
        if (!String(cfg.search.text(item)).toLowerCase().includes(state.q))
          return false;
      }
      for (const { f, ctrl, kind } of fields) {
        if (kind === "range") {
          const [lo, hi] = ctrl.get();
          const v = +f.get(item);
          if (v < lo || v > hi) return false;
        } else if (ctrl.set.size) {
          const v = f.get(item);
          const arr = Array.isArray(v) ? v : [v];
          if (!arr.some((x) => ctrl.set.has(x))) return false;
        }
      }
      return true;
    }
    function isFiltered() {
      return activeCount() > 0 || !!(state.q && state.q.length);
    }
    function setCount(n, total) {
      const noun = cfg.countNoun
        ? n === 1
          ? cfg.countNoun[0]
          : cfg.countNoun[1]
        : "";
      if (cfg.countText) {
        countEl.textContent = cfg.countText(n, total, isFiltered());
      } else {
        countEl.textContent = `${n} ${noun} ${isFiltered() ? "matching" : "total"}`;
      }
      if (badgeEl) {
        const ac = activeCount();
        badgeEl.textContent = ac;
        badgeEl.hidden = ac === 0;
      }
      if (hintEl) {
        const ac = activeCount();
        hintEl.textContent = ac
          ? `${n} ${n === 1 ? (cfg.countNoun ? cfg.countNoun[0] : "result") : cfg.countNoun ? cfg.countNoun[1] : "results"} · ${ac} filter${ac !== 1 ? "s" : ""} active`
          : `Showing all${total != null ? " " + total : ""} ${cfg.countNoun ? cfg.countNoun[1] : "results"}`;
      }
    }

    return {
      el: root,
      passes,
      setCount,
      sortValue: () => state.sort,
      query: () => state.q,
      reset: resetAll,
      open() {
        root.classList.add("is-open");
        if (fbtn) fbtn.setAttribute("aria-expanded", "true");
      },
    };
  }

  window.Velo = window.Velo || {};
  Velo.resourceBar = resourceBar;
  Velo.makeRange = makeRange;
})();
