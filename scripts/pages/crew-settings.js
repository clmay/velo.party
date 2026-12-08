document.getElementById("nav").innerHTML = Velo.nav("crews");
document.getElementById("footer").innerHTML = Velo.footer();

const ICN = { "ic-edit": "bulb", "ic-users": "user", "ic-warn": "flame" };
Object.keys(ICN).forEach((c) =>
  document
    .querySelectorAll("." + c)
    .forEach((e) => (e.innerHTML = Velo.icon(ICN[c]))),
);

const params = new URLSearchParams(location.search);
const id = params.get("id") || (VELO_CREWS[0] && VELO_CREWS[0].id);
const c = VeloData.crewById(id) || VELO_CREWS[0];
document.title = `${c.name} settings — velo.party`;

const back = document.getElementById("back");
back.href = `crew.html?id=${c.id}`;
back.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg> Back to crew`;
document.getElementById("viewCrew").href = `crew.html?id=${c.id}`;

document.getElementById("crewName").textContent = c.name;
document.getElementById("fName").value = c.name;
document.getElementById("fAbout").value = VeloData.L.md;

// members — first is organiser, a couple are admins, rest members
const names = VeloData.membersOf(c.id, Math.min(8, c.members));
let members = names.map((n, i) => ({
  name: n,
  role: i < 2 ? "admin" : "member",
}));
const selected = new Set();
const listEl = document.getElementById("memList");
function render() {
  listEl.innerHTML = members
    .map((m, i) => {
      const isPending = m.role === "pending";
      const roleLabel =
        m.role === "admin"
          ? "Admin"
          : isPending
            ? "Invited · pending"
            : "Member";
      const canPromote = m.role === "member";
      const canDemote = m.role === "admin";
      const canRemove = !isPending;
      return `<div class="mrow" data-i="${i}">
        <input type="checkbox" class="msel" data-name="${m.name}" ${selected.has(m.name) ? "checked" : ""} ${isPending ? "disabled" : ""} aria-label="Select ${m.name}">
        ${VeloData.avatar(m.name, 34)}
        <span class="mrow__nm">${VeloData.userLink(m.name)}</span>
        <span class="mrow__role ${isPending ? "is-pending" : m.role !== "member" ? "is-admin" : ""}">${roleLabel}</span>
        <span class="mrow__sp"></span>
        <span class="mrow__act">
          ${canPromote ? `<button class="btn btn--sm" data-act="promote">Make admin</button>` : ""}
          ${canDemote ? `<button class="btn btn--sm" data-act="demote">Remove admin</button>` : ""}
          ${canRemove ? `<button class="btn btn--sm btn--ghostdanger" data-act="remove">Remove</button>` : ""}
          ${isPending ? `<button class="btn btn--sm btn--ghostdanger" data-act="cancel">Cancel invite</button>` : ""}
        </span>
      </div>`;
    })
    .join("");
  updateBulk();
}
function updateBulk() {
  const n = selected.size;
  document.getElementById("selCount").textContent = n ? `${n} selected` : "";
  document.getElementById("bulkRemove").disabled = n === 0;
  const removable = members.filter((m) => m.role !== "pending").length;
  document.getElementById("selAll").checked = removable > 0 && n === removable;
}
render();
listEl.addEventListener("change", (e) => {
  const cb = e.target.closest(".msel");
  if (!cb) return;
  if (cb.checked) selected.add(cb.dataset.name);
  else selected.delete(cb.dataset.name);
  updateBulk();
});
document.getElementById("selAll").addEventListener("change", (e) => {
  selected.clear();
  if (e.target.checked)
    members.forEach((m) => {
      if (m.role !== "pending") selected.add(m.name);
    });
  render();
});
document.getElementById("bulkRemove").addEventListener("click", () => {
  if (!selected.size) return;
  if (
    confirm(
      `Remove ${selected.size} member${selected.size !== 1 ? "s" : ""} from ${c.name}?`,
    )
  ) {
    members = members.filter((m) => !selected.has(m.name));
    selected.clear();
    render();
  }
});
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const row = e.target.closest(".mrow");
  const i = +row.dataset.i;
  const m = members[i];
  if (btn.dataset.act === "promote") m.role = "admin";
  else if (btn.dataset.act === "demote") m.role = "member";
  else if (btn.dataset.act === "remove") {
    if (confirm(`Remove ${m.name} from ${c.name}?`)) members.splice(i, 1);
  } else if (btn.dataset.act === "cancel") {
    if (confirm(`Cancel the invite to ${m.name}?`)) members.splice(i, 1);
  }
  render();
});

const inviteInput = document.getElementById("inviteInput");
const inviteBtn = document.getElementById("inviteBtn");
const sugEl = document.getElementById("inviteSug");
const personHandle = (n) => "@" + n.toLowerCase().replace(/[^a-z0-9]+/g, "");
function hideSug() {
  sugEl.style.display = "none";
  sugEl.innerHTML = "";
}
function inviteMember(name) {
  name = (name || "").trim();
  if (!name) return;
  if (members.some((m) => m.name.toLowerCase() === name.toLowerCase())) {
    inviteInput.value = "";
    hideSug();
    return;
  }
  members.push({ name, role: "pending" });
  inviteInput.value = "";
  hideSug();
  inviteBtn.textContent = "Invite sent ✓";
  inviteBtn.disabled = true;
  setTimeout(() => {
    inviteBtn.textContent = "Send invite";
    inviteBtn.disabled = false;
  }, 1400);
  render();
}
function renderSug() {
  const q = inviteInput.value.trim().toLowerCase();
  if (!q) {
    hideSug();
    return;
  }
  const taken = new Set(members.map((m) => m.name.toLowerCase()));
  const pool = (VeloData.PEOPLE || []).filter(
    (n) => !taken.has(n.toLowerCase()),
  );
  const byHandle = q[0] === "@";
  let matches = byHandle
    ? pool.filter((n) => personHandle(n).startsWith(q))
    : pool.filter((n) => n.toLowerCase().includes(q));
  matches = matches.slice(0, 6);
  if (!matches.length) {
    sugEl.innerHTML = `<div class="invite-sug__empty">No match — press Enter to invite “${inviteInput.value.trim()}”</div>`;
    sugEl.style.display = "block";
    return;
  }
  sugEl.innerHTML = matches
    .map(
      (n) =>
        `<button type="button" class="invite-sug__item" data-name="${n}">${VeloData.avatar(n, 26, { link: false })}<span class="invite-sug__nm">${n}</span><span class="invite-sug__hd">${personHandle(n)}</span></button>`,
    )
    .join("");
  sugEl.style.display = "block";
}
function submitInvite() {
  const raw = inviteInput.value.trim();
  if (!raw) return;
  const name = raw.replace(/^@/, "");
  const match = (VeloData.PEOPLE || []).find(
    (n) =>
      n.toLowerCase() === name.toLowerCase() ||
      personHandle(n) === raw.toLowerCase(),
  );
  inviteMember(match || name);
}
inviteInput.addEventListener("input", renderSug);
sugEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-name]");
  if (b) inviteMember(b.dataset.name);
});
inviteBtn.addEventListener("click", submitInvite);
inviteInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    submitInvite();
  } else if (e.key === "Escape") {
    hideSug();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".invite")) hideSug();
});

document.getElementById("delBtn").addEventListener("click", () => {
  if (confirm(`Delete ${c.name}? This can't be undone.`))
    location.href = "crews.html";
});
