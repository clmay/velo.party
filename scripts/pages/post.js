document.getElementById("nav").innerHTML = Velo.nav("news");
document.getElementById("footer").innerHTML = Velo.footer();
document.getElementById("backIco").innerHTML =
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>`;

const KIND_COLOR = {
  Notice: "var(--amber-500)",
  Report: "var(--sky-500)",
  Chatter: "var(--moss-500)",
};
const params = new URLSearchParams(location.search);
const id = params.get("id") || "n1";
const p = VELO_NEWS.find((x) => x.id === id) || VELO_NEWS[0];
const crew = VeloData.crewById(p.crew);
document.title = p.title + " — velo.party";

const kc = KIND_COLOR[p.kind] || "var(--ink)";
const kindEl = document.getElementById("kind");
kindEl.textContent = p.kind;
kindEl.style.background = kc;
if (p.kind === "Notice") kindEl.style.color = "var(--ink)";
document.getElementById("crew").textContent = crew ? crew.name : "";
document.getElementById("time").textContent = `${p.ago} ago`;
document.getElementById("title").textContent = p.title;
document.getElementById("authorAv").innerHTML = VeloData.avatar(p.author, 40);
document.getElementById("authorNm").innerHTML = VeloData.userLink(p.author);
// author meta: clarify the crew (crews have no area) and link to it
document.getElementById("authorMeta").innerHTML = crew
  ? `in <a class="vlink" href="crew.html?id=${crew.id}">${crew.name}</a>`
  : "";

// featured image: shown only when the post actually has one (uploading lives on the edit page)
if (p.image) {
  document.getElementById("imgWrap").innerHTML =
    `<img class="post-img" src="${p.image}" alt="${p.title}">`;
}

// if this is your post, surface an edit link
const minePost = (VELO_USER.posts || []).includes(p.id);
if (minePost) {
  const a = document.createElement("a");
  a.className = "post-edit btn btn--edit btn--sm";
  a.href = `edit-post.html?id=${p.id}`;
  a.textContent = "Edit post";
  document.querySelector(".post-author").appendChild(a);
}

const paras = [VeloData.L.lg, VeloData.L.md, VeloData.L.sm].filter(Boolean);
document.getElementById("prose").innerHTML = paras
  .map((t) => `<p>${t}</p>`)
  .join("");

// ---- replies: editable & deletable, with timestamped edit history ----
const repliers = VeloData.attendeesOf(p.id, Math.min(p.replies, 6));
const AGOS = ["1h", "3h", "5h", "8h", "1d", "2d"];
const SNIP = [
  VeloData.L.sm,
  VeloData.L.xs,
  VeloData.L.md,
  VeloData.L.xs,
  VeloData.L.sm,
  VeloData.L.xs,
];
const replies = repliers.map((nm, i) => ({
  id: "r" + i,
  name: nm,
  text: SNIP[i % SNIP.length],
  ago: AGOS[i % AGOS.length],
  history:
    i === 0
      ? [
          { text: VeloData.L.xs, at: "Jun 6, 9:14 AM" },
          { text: VeloData.L.sm, at: "Jun 6, 9:21 AM" },
        ]
      : [],
  deleted: false,
}));
const extraCount = Math.max(0, p.replies - repliers.length);
const listEl = document.getElementById("replyList");
const esc = (s) =>
  String(s).replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
const fmtNow = () =>
  new Date().toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
const liveReplies = () => replies.filter((r) => !r.deleted);

function renderReplies() {
  const live = liveReplies();
  const total = live.length + extraCount;
  document.getElementById("replyCount").textContent =
    `${total} ${total === 1 ? "reply" : "replies"}`;
  listEl.innerHTML =
    live
      .map(
        (r) => `
      <div class="reply" data-id="${r.id}">
        <span class="reply__av">${VeloData.avatar(r.name, 36)}</span>
        <div class="reply__bd">
          <div class="reply__top">
            <span class="reply__nm">${VeloData.userLink(r.name)}</span>
            <span class="reply__ago">${r.ago} ago</span>
            ${r.history.length ? `<span class="reply__edited">· edited <button class="reply__hist" data-act="history">history</button></span>` : ""}
            <span class="reply__actions">
              <button class="reply__act" data-act="edit">Edit</button>
              <button class="reply__act" data-act="delete">Delete</button>
            </span>
          </div>
          <p class="reply__tx">${r.text}</p>
        </div>
      </div>`,
      )
      .join("") +
    (extraCount
      ? `<div class="reply-more">+ ${extraCount} more replies</div>`
      : "");
}
renderReplies();

// deep-link: scroll to + flash a specific reply when arriving with #r<id>
(function () {
  const h = decodeURIComponent((location.hash || "").replace("#", ""));
  if (!h) return;
  const find = () => listEl.querySelector(`.reply[data-id="${h}"]`);
  function jump() {
    const e = find();
    if (!e) return;
    const y = e.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: "auto" });
  }
  function run() {
    jump();
    // re-jump after late layout shifts (images finishing) settle
    setTimeout(jump, 200);
    setTimeout(jump, 600);
    const e = find();
    if (e) {
      e.classList.add("reply--flash");
      setTimeout(() => e.classList.remove("reply--flash"), 2600);
    }
  }
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run);
})();

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const row = e.target.closest(".reply");
  const r = row && replies.find((x) => x.id === row.dataset.id);
  if (!r) return;
  if (btn.dataset.act === "delete") {
    r.deleted = true;
    renderReplies();
  } else if (btn.dataset.act === "edit") {
    openEdit(row, r);
  } else if (btn.dataset.act === "history") {
    toggleHistory(row, r);
  }
});
function openEdit(row, r) {
  const bd = row.querySelector(".reply__bd");
  if (bd.querySelector(".reply__edit")) return;
  const tx = bd.querySelector(".reply__tx");
  tx.style.display = "none";
  const ed = document.createElement("div");
  ed.className = "reply__edit";
  ed.innerHTML = `<textarea>${esc(r.text)}</textarea><div class="reply__editbtns"><button class="btn btn--edit btn--sm" data-save>Save</button><button class="btn btn--sm" data-cancel>Cancel</button></div>`;
  bd.appendChild(ed);
  const ta = ed.querySelector("textarea");
  ta.focus();
  ed.querySelector("[data-cancel]").addEventListener("click", () => {
    ed.remove();
    tx.style.display = "";
  });
  ed.querySelector("[data-save]").addEventListener("click", () => {
    const nv = ta.value.trim();
    if (nv && nv !== r.text) {
      r.history.push({ text: r.text, at: fmtNow() });
      r.text = nv;
    }
    renderReplies();
  });
}
function toggleHistory(row, r) {
  const bd = row.querySelector(".reply__bd");
  const existing = bd.querySelector(".reply__hpanel");
  if (existing) {
    existing.remove();
    return;
  }
  const panel = document.createElement("div");
  panel.className = "reply__hpanel";
  panel.innerHTML =
    `<h4>Edit history</h4>` +
    [...r.history]
      .reverse()
      .map(
        (v) =>
          `<div class="reply__hver"><div class="reply__hwhen">edited ${v.at}</div><p class="reply__htext">${esc(v.text)}</p></div>`,
      )
      .join("");
  bd.appendChild(panel);
}

// composer posts your own reply (also editable & deletable)
const composerEl = document.querySelector(".composer");
const composerTa = composerEl.querySelector("textarea");
composerEl.querySelector("button").addEventListener("click", () => {
  const v = composerTa.value.trim();
  if (!v) return;
  replies.push({
    id: "r" + Date.now(),
    name: VELO_USER.name,
    text: esc(v),
    ago: "just now",
    history: [],
    deleted: false,
  });
  composerTa.value = "";
  renderReplies();
});

document.getElementById("meAv").innerHTML = VeloData.avatar(
  VELO_USER.name,
  36,
  { link: false },
);
