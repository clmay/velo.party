/* ---------- chrome ---------- */
document.getElementById("nav").innerHTML = Velo.nav("rides");
document.getElementById("footer").innerHTML = Velo.footer();

const PREV_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>`;
const NEXT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`;
document.querySelector(".ico-prev").innerHTML = PREV_ICON;
document.querySelector(".ico-next").innerHTML = NEXT_ICON;
const LIST_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>`;

const palette = {
  "chip--moss": "moss",
  "chip--coral": "coral",
  "chip--amber": "amber",
  "chip--sky": "sky",
  "chip--fox": "fox",
};
const DAY = 86400000;
const dayIdx = (iso) => Math.round(Velo.part(iso).getTime() / DAY);

/* ---------- filters via the unified resource bar ---------- */
const rides = VELO_RIDES;
const dists = rides.map((r) => r.distance),
  climbs = rides.map((r) => r.elevationGain);
const dayIdxs = rides.map((r) => dayIdx(r.rideDate));
const distMin = Math.floor(Math.min(...dists) / 5) * 5,
  distMax = Math.ceil(Math.max(...dists) / 5) * 5;
const climbMin = 0,
  climbMax = Math.ceil(Math.max(...climbs) / 100) * 100;
const dMin = Math.min(...dayIdxs),
  dMax = Math.max(...dayIdxs);

const fmtDay = (v) => {
  const d = new Date(v * DAY);
  return `${Velo.MON_LONG[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
};
const fmtHour = (v) => {
  v = v % 24;
  const ap = v >= 12 ? "pm" : "am";
  let h = v % 12;
  if (h === 0) h = 12;
  return h + ap;
};
const spiceWordSmall = (v) =>
  `<span class="word">${Velo.SPICE_WORDS[v] || ""}</span>`;
const rowdyWordSmall = (v) =>
  `<span class="word">${Velo.ROWDY_WORDS[v] || ""}</span>`;
const SURF_COLOR = {
  tarmac: "var(--sky-500)",
  path: "var(--fern-200)",
  gravel: "var(--amber-500)",
  dirt: "var(--coral-500)",
  single: "var(--moss-600)",
};

// view toggle lives in the bar's lead slot
const vtoggle = document.createElement("div");
vtoggle.className = "viewtoggle";
vtoggle.id = "viewtoggle";
vtoggle.setAttribute("role", "tablist");
vtoggle.setAttribute("aria-label", "View");
vtoggle.innerHTML =
  `<button data-view="agenda" aria-pressed="true" role="tab">${LIST_ICON} Agenda</button>` +
  `<button data-view="calendar" aria-pressed="false" role="tab">${Velo.icon("cal")} Calendar</button>`;

const bar = Velo.resourceBar({
  search: {
    placeholder: "Search rides",
    text: (r) =>
      `${r.rideName} ${r.hostedBy} ${r.startLocation} ${r.rideDescription} ${(r.tags || []).join(" ")}`,
  },
  filters: [
    {
      key: "mine",
      label: "Quick views",
      type: "multi",
      inline: true,
      span: "full",
      options: [
        { value: "mine", label: "My rides" },
        { value: "crews", label: "My crews' rides" },
      ],
      get: (r) => {
        const t = [];
        if (
          (VELO_USER.rsvps || []).includes(r.id) ||
          (VELO_USER.hosting || []).includes(r.id)
        )
          t.push("mine");
        if (
          VeloData.rideCrews(r).some((c) =>
            (VELO_USER.crews || []).includes(c.id),
          )
        )
          t.push("crews");
        return t;
      },
    },
    {
      group: "The ride",
      key: "tags",
      label: "Vibes",
      icon: Velo.icon("tag"),
      type: "multi",
      tags: true,
      options: Velo.allTags(rides).map((t) => ({ value: t, label: t })),
      get: (r) => r.tags || [],
    },
    {
      group: "The ride",
      key: "date",
      label: "Date",
      icon: Velo.icon("cal"),
      type: "range",
      min: dMin,
      max: dMax,
      step: 1,
      format: fmtDay,
      get: (r) => dayIdx(r.rideDate),
    },
    {
      group: "The ride",
      key: "time",
      label: "Time of day",
      icon: Velo.icon("clock"),
      type: "range",
      min: 5,
      max: 23,
      step: 1,
      format: fmtHour,
      get: (r) => Number((r.startTime || "").split(":")[0]) || 0,
    },
    {
      group: "The ride",
      key: "spice",
      label: "Spiciness",
      note: "Pace",
      icon: Velo.icon("flame"),
      type: "range",
      klass: "rng--spice",
      min: 1,
      max: 5,
      step: 1,
      format: (v) => `${v} ${spiceWordSmall(v)}`,
      get: (r) => r.spiciness,
    },
    {
      group: "The route",
      key: "surface",
      label: "Surface type",
      type: "multi",
      options: Velo.allSurfaces(rides).map((s) => ({
        value: s,
        label: s,
        dot: SURF_COLOR[Velo.surfaceClass(s)],
      })),
      get: (r) => Velo.rideSurfaces(r),
    },
    {
      group: "The route",
      key: "dist",
      label: "Distance",
      icon: Velo.icon("road"),
      type: "range",
      min: distMin,
      max: distMax,
      step: 5,
      format: (v) => v + " km",
      get: (r) => r.distance,
    },
    {
      group: "The route",
      key: "climb",
      label: "Climb",
      icon: Velo.icon("mountain"),
      type: "range",
      min: climbMin,
      max: climbMax,
      step: 50,
      format: (v) => v + " m",
      get: (r) => r.elevationGain,
    },
    {
      group: "The route",
      key: "rowdy",
      label: "Rowdiness",
      note: "Terrain",
      icon: Velo.icon("rough"),
      type: "range",
      klass: "rng--rowdy",
      min: 1,
      max: 5,
      step: 1,
      format: (v) => `${v} ${rowdyWordSmall(v)}`,
      get: (r) => r.rowdiness,
    },
  ],
  sort: {
    default: "soonest",
    options: [
      { value: "soonest", label: "Soonest" },
      { value: "dist-asc", label: "Shortest" },
      { value: "dist-desc", label: "Longest" },
      { value: "climb", label: "Most climbing" },
      { value: "spicy", label: "Spiciest" },
      { value: "rowdy", label: "Rowdiest" },
    ],
  },
  add: { label: "Add a ride", href: "submit.html" },
  countNoun: ["ride", "rides"],
  onChange: render,
});
document.getElementById("bar").appendChild(bar.el);
(function () {
  const vrow = document.createElement("div");
  vrow.style.cssText = "margin-top:14px; display:flex;";
  vrow.appendChild(vtoggle);
  document.getElementById("bar").parentNode.appendChild(vrow);
})();

/* ---------- agenda ---------- */
const rideCard = Velo.cards.ride;
function sortList(list) {
  const a = list.slice();
  switch (bar.sortValue()) {
    case "dist-asc":
      return a.sort((x, y) => x.distance - y.distance || Velo.byDate(x, y));
    case "dist-desc":
      return a.sort((x, y) => y.distance - x.distance || Velo.byDate(x, y));
    case "climb":
      return a.sort(
        (x, y) => y.elevationGain - x.elevationGain || Velo.byDate(x, y),
      );
    case "spicy":
      return a.sort((x, y) => y.spiciness - x.spiciness || Velo.byDate(x, y));
    case "rowdy":
      return a.sort((x, y) => y.rowdiness - x.rowdiness || Velo.byDate(x, y));
    default:
      return a.sort(Velo.byDate);
  }
}
function renderAgenda(list) {
  const el = document.getElementById("agendaView");
  if (!list.length) {
    el.innerHTML = `<div class="empty">No rides match these filters — loosen one, or <a href="submit.html">post one</a>.</div>`;
    agendaGroups = [];
    return;
  }
  // group chronologically by date
  const groups = [];
  const idx = {};
  list
    .slice()
    .sort(Velo.byDate)
    .forEach((r) => {
      if (idx[r.rideDate] == null) {
        idx[r.rideDate] = groups.length;
        groups.push({ date: r.rideDate, rides: [] });
      }
      groups[idx[r.rideDate]].rides.push(r);
    });
  agendaGroups = groups;
  el.innerHTML = groups
    .map((g, gi) => {
      const d = Velo.part(g.date);
      return `<div class="daygroup">
        <div class="dayrail"><div>
          <div class="dayrail__mon">${Velo.MON_LONG[d.getMonth()]}</div>
          <div class="dayrail__big">${d.getDate()}</div>
          <div class="dayrail__dow">${Velo.DOW_LONG[d.getDay()]}</div>
          <div class="dayrail__rule"></div>
          <div class="dayrail__count">${g.rides.length} ride${g.rides.length !== 1 ? "s" : ""}</div>
        </div></div>
        <div class="daycol" data-gi="${gi}"></div>
      </div>`;
    })
    .join("");
  groups.forEach((_g, gi) => renderDay(gi, false));
}

/* ---- expand / collapse a single day ---- */
const SHOWN = 3;
let agendaGroups = [];
function renderDay(gi, expanded) {
  const g = agendaGroups[gi];
  const col = document.querySelector(`.daycol[data-gi="${gi}"]`);
  if (!g || !col) return;
  const all = sortList(g.rides);
  if (all.length <= SHOWN) {
    col.innerHTML = `<div class="daytrack collapsed">${all.map(rideCard).join("")}</div>`;
    return;
  }
  if (expanded) {
    col.innerHTML =
      `<div class="daytrack is-scroll">${all.map(rideCard).join("")}</div>` +
      `<button class="daycollapse" type="button" data-gi="${gi}">${Velo.icon("arrow")} Collapse day</button>`;
    return;
  }
  const head = all.slice(0, SHOWN).map(rideCard).join("");
  const rest = all.length - SHOWN;
  col.innerHTML =
    `<div class="daytrack collapsed">` +
    head +
    `<div class="daypile" role="button" tabindex="0" data-gi="${gi}" aria-label="Show ${rest} more ride${rest !== 1 ? "s" : ""}, expand day">` +
    `<span class="daypile__front">` +
    `<span class="daypile__bar"></span>` +
    `<span class="daypile__inner">` +
    `<span class="daypile__n">+${rest}</span>` +
    `<span class="daypile__lab">more</span>` +
    `<span class="daypile__cta">Expand ${Velo.icon("arrow")}</span>` +
    `</span>` +
    `</span>` +
    `</div>` +
    `</div>`;
}
(function bindAgenda() {
  const av = document.getElementById("agendaView");
  av.addEventListener("click", (e) => {
    const pile = e.target.closest(".daypile");
    if (pile) {
      e.preventDefault();
      renderDay(+pile.dataset.gi, true);
      return;
    }
    const cb = e.target.closest(".daycollapse");
    if (cb) {
      e.preventDefault();
      renderDay(+cb.dataset.gi, false);
      return;
    }
  });
  av.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const pile = e.target.closest(".daypile");
    if (pile) {
      e.preventDefault();
      renderDay(+pile.dataset.gi, true);
    }
  });
})();

/* ---------- calendar ---------- */
let calY = 2026,
  calM = 5; // June 2026
const TODAY = { y: 2026, m: 5, d: 20 };
function uMeter(kind, val) {
  const iconName = kind === "spice" ? "flame" : "rough";
  const tip =
    kind === "spice"
      ? `Spiciness (speed) ${val}/5`
      : `Rowdiness (roughness) ${val}/5`;
  return `<span class="umeter ${kind}" title="${tip}">${Velo.icon(iconName)}${val}</span>`;
}
function evCard(r) {
  const v = Velo.vibeOf(r);
  const surf = Velo.rideSurfaces(r)
    .map(
      (s) =>
        `<span class="surf-dot surf-dot--${Velo.surfaceClass(s)}" title="${s}"></span>`,
    )
    .join("");
  return `<a class="ev ${palette[v.cls]}" href="ride.html?id=${r.id}">
      <span class="ev__nm">${r.rideName}</span>
      <span class="ev__t">${Velo.fmtTime(r.startTime)}–${Velo.fmtTime(r.endTime)}</span>
      <span class="ev__meta">
        <span class="ev__surf">${surf}</span>
        ${uMeter("spice", r.spiciness)}
        ${uMeter("rowdy", r.rowdiness)}
      </span>
    </a>`;
}
function isoOf(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function syncMonthYear() {
  const ms = document.getElementById("monthSel"),
    ys = document.getElementById("yearSel");
  if (ms) ms.value = String(calM);
  if (ys) ys.value = String(calY);
}
function renderCalendar(list) {
  const monMon = Velo.weekStartsMonday();
  const order = monMon ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];
  document.querySelector("#calendarView .dow").innerHTML = order
    .map((i) => `<span>${Velo.DOW[i]}</span>`)
    .join("");

  // index every ride by ISO date so leading/trailing days from neighbouring months show their events too
  const byIso = {};
  list.forEach((r) => {
    (byIso[r.rideDate] ||= []).push(r);
  });

  const first = new Date(calY, calM, 1);
  const startOffset = monMon ? (first.getDay() + 6) % 7 : first.getDay();
  const daysInMonth = new Date(calY, calM + 1, 0).getDate();
  const startDate = new Date(calY, calM, 1 - startOffset);
  const total = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const todayIso = isoOf(TODAY.y, TODAY.m, TODAY.d);
  let todayRow = -1,
    todayCol = -1;
  for (let i = 0; i < total; i++) {
    const dt = new Date(startDate);
    dt.setDate(startDate.getDate() + i);
    if (isoOf(dt.getFullYear(), dt.getMonth(), dt.getDate()) === todayIso) {
      todayRow = Math.floor(i / 7);
      todayCol = i % 7;
    }
  }
  let cells = "";
  for (let i = 0; i < total; i++) {
    const dt = new Date(startDate);
    dt.setDate(startDate.getDate() + i);
    const y = dt.getFullYear(),
      m = dt.getMonth(),
      d = dt.getDate();
    const iso = isoOf(y, m, d);
    const other = m !== calM || y !== calY;
    const isToday = iso === todayIso;
    const wk = todayRow >= 0 && Math.floor(i / 7) === todayRow ? " wk" : "";
    const evs = (byIso[iso] || [])
      .slice()
      .sort(Velo.byDate)
      .map(evCard)
      .join("");
    const tag =
      d === 1 ? `<span class="cell__mon">${Velo.MONTHS[m]}</span>` : "";
    cells += `<div class="cell${other ? " dim" : ""}${isToday ? " today" : ""}${wk}"><span class="num">${d}</span>${tag}${evs}</div>`;
  }
  document.getElementById("weeks").innerHTML = cells;
  document
    .querySelectorAll("#calendarView .dow span")
    .forEach((s, i) => s.classList.toggle("dow--today", i === todayCol));
  syncMonthYear();
}
(function setupCalSelects() {
  const ms = document.getElementById("monthSel"),
    ys = document.getElementById("yearSel");
  if (!ms || !ys) return;
  ms.innerHTML = Velo.MON_LONG.map(
    (m, i) => `<option value="${i}">${m}</option>`,
  ).join("");
  let yrs = "";
  for (let y = 2024; y <= 2029; y++)
    yrs += `<option value="${y}">${y}</option>`;
  ys.innerHTML = yrs;
  ms.addEventListener("change", () => {
    calM = +ms.value;
    render();
  });
  ys.addEventListener("change", () => {
    calY = +ys.value;
    render();
  });
})();

/* ---------- master render ---------- */
const VIEW_KEY = "velo:ridesView";
let view = "agenda";
try {
  if (localStorage.getItem(VIEW_KEY) === "calendar") view = "calendar";
} catch (_) {}
function applyView() {
  document
    .querySelectorAll("#viewtoggle button")
    .forEach((x) => x.setAttribute("aria-pressed", x.dataset.view === view));
  document
    .getElementById("agendaView")
    .classList.toggle("hidden", view !== "agenda");
  document
    .getElementById("calendarView")
    .classList.toggle("hidden", view !== "calendar");
}
function render() {
  const list = rides.filter(bar.passes);
  if (view === "agenda") renderAgenda(list);
  else renderCalendar(list);
  bar.setCount(list.length, rides.length);
}

/* ---------- wiring ---------- */
document.getElementById("viewtoggle").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  view = b.dataset.view;
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch (_) {}
  applyView();
  render();
});
document.getElementById("prevMonth").addEventListener("click", () => {
  calM--;
  if (calM < 0) {
    calM = 11;
    calY--;
  }
  render();
});
document.getElementById("nextMonth").addEventListener("click", () => {
  calM++;
  if (calM > 11) {
    calM = 0;
    calY++;
  }
  render();
});

applyView();
render();
