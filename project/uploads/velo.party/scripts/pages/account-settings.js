document.getElementById("nav").innerHTML = Velo.nav("account");
document.getElementById("footer").innerHTML = Velo.footer();

const ICN = {
  "ic-user": "user",
  "ic-bell": "star",
  "ic-eye": "pin",
  "ic-link": "external",
  "ic-ruler": "road",
  "ic-warn": "flame",
};
Object.keys(ICN).forEach((c) =>
  document
    .querySelectorAll("." + c)
    .forEach((e) => (e.innerHTML = Velo.icon(ICN[c]))),
);

// effective profile (shared with profile.html via the same localStorage key)
let P = {
  name: VELO_USER.name,
  handle: VELO_USER.handle,
  area: VELO_USER.area,
};
try {
  P = Object.assign(
    P,
    JSON.parse(localStorage.getItem("velo:profile") || "{}"),
  );
} catch (_) {}
document.getElementById("vName").textContent = P.name;
(function () {
  const firstInput = document.getElementById("firstInput"),
    lastInput = document.getElementById("lastInput"),
    nameEdit = document.getElementById("nameEdit"),
    nameEditBtn = document.getElementById("nameEditBtn"),
    vNameEl = document.getElementById("vName");
  nameEditBtn.addEventListener("click", () => {
    const editing = nameEdit.style.display !== "none";
    if (!editing) {
      const parts = (P.name || "").trim().split(/\s+/);
      firstInput.value = parts.slice(0, 1).join(" ");
      lastInput.value = parts.slice(1).join(" ");
      nameEdit.style.display = "inline-flex";
      vNameEl.style.display = "none";
      nameEditBtn.textContent = "Save";
      firstInput.focus();
    } else {
      const nm = [firstInput.value.trim(), lastInput.value.trim()]
        .filter(Boolean)
        .join(" ");
      if (nm) {
        P.name = nm;
        try {
          localStorage.setItem("velo:profile", JSON.stringify(P));
        } catch (_) {}
        vNameEl.textContent = P.name;
      }
      nameEdit.style.display = "none";
      vNameEl.style.display = "";
      nameEditBtn.textContent = "Edit";
    }
  });
})();
document.getElementById("vHandle").textContent = P.handle;
(function () {
  const hi = document.getElementById("handleInput"),
    hb = document.getElementById("handleEditBtn"),
    hv = document.getElementById("vHandle");
  hb.addEventListener("click", () => {
    const editing = hi.style.display !== "none";
    if (!editing) {
      hi.value = P.handle || "";
      hi.style.display = "";
      hv.style.display = "none";
      hb.textContent = "Save";
      hi.focus();
    } else {
      let v = hi.value.trim();
      if (v && v[0] !== "@") v = "@" + v;
      if (v) {
        P.handle = v;
        try {
          localStorage.setItem("velo:profile", JSON.stringify(P));
        } catch (_) {}
        hv.textContent = P.handle;
      }
      hi.style.display = "none";
      hv.style.display = "";
      hb.textContent = "Edit";
    }
  });
})();

/* ---- preferences persist to localStorage ---- */
const SKEY = "velo:settings";
let S = {};
try {
  S = JSON.parse(localStorage.getItem(SKEY) || "{}");
} catch (_) {}
function save() {
  try {
    localStorage.setItem(SKEY, JSON.stringify(S));
  } catch (_) {}
}

document.querySelectorAll("input[data-pref]").forEach((inp) => {
  const k = inp.dataset.pref;
  if (k in S) inp.checked = !!S[k];
  inp.addEventListener("change", () => {
    S[k] = inp.checked;
    save();
  });
});
document.querySelectorAll("select[data-pref]").forEach((sel) => {
  const k = sel.dataset.pref;
  if (k in S) sel.value = S[k];
  sel.addEventListener("change", () => {
    S[k] = sel.value;
    save();
  });
});
// master enable/disable-all for notifications
const notifToggles = [
  ...document.querySelectorAll('input[data-pref^="notif"]'),
];
const notifAll = document.getElementById("notifAll");
function syncNotifAll() {
  notifAll.checked =
    notifToggles.length > 0 && notifToggles.every((t) => t.checked);
}
syncNotifAll();
notifAll.addEventListener("change", () => {
  notifToggles.forEach((t) => {
    t.checked = notifAll.checked;
    S[t.dataset.pref] = t.checked;
  });
  save();
});
notifToggles.forEach((t) => t.addEventListener("change", syncNotifAll));
const vEmail = document.getElementById("vEmail");
const emailInput = document.getElementById("emailInput");
const emailEdit = document.getElementById("emailEdit");
function paintEmail() {
  vEmail.textContent = S.email || "avery.madsen@gmail.com";
}
paintEmail();
emailEdit.addEventListener("click", () => {
  const editing = emailInput.style.display !== "none";
  if (!editing) {
    emailInput.value = S.email || "avery.madsen@gmail.com";
    emailInput.style.display = "";
    vEmail.style.display = "none";
    emailEdit.textContent = "Save";
    emailInput.focus();
  } else {
    S.email = emailInput.value.trim();
    save();
    paintEmail();
    emailInput.style.display = "none";
    vEmail.style.display = "";
    emailEdit.textContent = "Edit";
  }
});

// locale & formats — each "Auto" leaves the value unset so it falls back to the instance/locale default
function seg(id, getCur, setCur) {
  const el = document.getElementById(id);
  const paint = () => {
    const cur = getCur();
    el.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.v === cur),
    );
  };
  paint();
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    setCur(b.dataset.v);
    save();
    paint();
  });
}
seg(
  "unitSeg",
  () => S.units || "",
  (v) => {
    if (v) S.units = v;
    else delete S.units;
  },
);
seg(
  "timeSeg",
  () => S.timeFormat || "",
  (v) => {
    if (v) S.timeFormat = v;
    else delete S.timeFormat;
  },
);
seg(
  "weekSeg",
  () => (typeof S.weekMon === "boolean" ? (S.weekMon ? "mon" : "sun") : ""),
  (v) => {
    if (v === "") delete S.weekMon;
    else S.weekMon = v === "mon";
  },
);
const dateSel = document.getElementById("dateSel");
dateSel.value = S.dateFormat || "";
dateSel.addEventListener("change", () => {
  if (dateSel.value) S.dateFormat = dateSel.value;
  else delete S.dateFormat;
  save();
});

// connected apps
const APPS = [
  {
    id: "strava",
    name: "Strava",
    color: "var(--coral-500)",
    note: "Import rides &amp; routes automatically.",
  },
  {
    id: "komoot",
    name: "Komoot",
    color: "var(--moss-500)",
    note: "Sync planned routes.",
  },
  {
    id: "rwgps",
    name: "RideWithGPS",
    color: "var(--sky-500)",
    note: "Pull in saved maps.",
  },
];
S.conn = S.conn || { strava: true, komoot: false, rwgps: true };
function renderConn() {
  document.getElementById("connList").innerHTML = APPS.map((a) => {
    const on = !!S.conn[a.id];
    return `<div class="set-row">
        <span class="conn" style="background:${a.color}">${a.name[0]}</span>
        <div class="set-row__txt"><b>${a.name}</b><span>${on ? "Connected · " + a.note : a.note}</span></div>
        <button class="btn btn--sm ${on ? "btn--ghostdanger" : "btn--accent"}" data-app="${a.id}">${on ? "Disconnect" : "Connect"}</button>
      </div>`;
  }).join("");
}
renderConn();
document.getElementById("connList").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-app]");
  if (!b) return;
  S.conn[b.dataset.app] = !S.conn[b.dataset.app];
  save();
  renderConn();
});

document.getElementById("delBtn").addEventListener("click", () => {
  if (
    confirm(
      "This would permanently delete your account, rides and posts. This cannot be undone.",
    )
  )
    location.href = "auth.html";
});
