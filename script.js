/* ============================================================
   CONFIG — isi bagian ini dulu, semuanya cukup di sini.
   ============================================================ */
const CONFIG = {
  nama: "Tiara Maya Lestari",            // contoh: "Tiara Maya Lestari"
  nim: "254311037",             // contoh: "244311xxx"
  kelas: "TRPL 3B",           // contoh: "2A TRPL"

  // Link Figma. Boleh tempel link biasa (figma.com/design/... atau figma.com/proto/...),
  // nanti otomatis diubah jadi link embed. Kosongkan kalau belum ada.
  figmaUrl: "https://www.figma.com/design/u4HnQTJGO3nIgWyAiR17Ut/Design-Thinking?m=auto&t=BD1zD4FZ2q6Na0TS-6",        // file desain utama
  prototypeUrl: "https://www.figma.com/proto/tq3aNAleXJAUnswcVU2DSq/PROTOTYPE-LOKALAMA?node-id=103-148&p=f&t=9rngUbidPsq7jS8F-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=103%3A148",    // link prototype interaktif (Share > Copy link, mode prototype)
  portfolioUrl: "",    // link portofolio ini kalau sudah di-deploy

  // Link tiap artefak (file Figma/FigJam). Tiap key cocok dengan data-embed di index.html.
  embeds: {
    prototype: "https://www.figma.com/proto/tq3aNAleXJAUnswcVU2DSq/PROTOTYPE-LOKALAMA?node-id=103-148&p=f&t=9rngUbidPsq7jS8F-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=103%3A148",
    empathize: "https://www.figma.com/design/Qbyzyl7TkqaFQmP6zVwwXj/UI-UX-Project?node-id=34-2&t=2YshpN8DIVm9M9VA-1",
    ukit: "https://www.figma.com/design/vG03VMp8O4e37UDew9CM2F/UI-Kit-Lokalama?node-id=0-1&p=f&t=UnloQCThtQprhdaD-0",
    persona: "",
    journey: "",
    competitor: "",
    brainstorm: "https://www.figma.com/design/VNkKpVNGmdZTonYwhFJcD0/Brainstorming?node-id=0-1&t=9ro3LOZ5LgeNosk5-1",
    sketsa: "",
    dotvoting: "",
    userflow: "https://www.figma.com/design/3MpseLw0TQwKTqsczPQo3B/Flowchart--wireframe--wireflow?node-id=0-1&t=xsnQQ35gn7eLTWrH-1",
    wireframe: "https://www.figma.com/design/3MpseLw0TQwKTqsczPQo3B/Flowchart--wireframe--wireflow?node-id=0-1&t=xsnQQ35gn7eLTWrH-1",
    ia: "https://www.figma.com/design/WfTMKqWHYGCwysdNkdHEnY/INFORMATION-ARCHITECTURE?node-id=0-1&t=kse7saVk6bUxDIcx-1",
    before: "",
    after: "",
  },

  // Skor SUS rata-rata (0–100). Biarkan null kalau belum ada.
  sus: null,
};

/* ============================================================ */

// Nama / NIM / kelas
document.querySelectorAll("[data-bind]").forEach((el) => {
  const v = CONFIG[el.dataset.bind];
  if (v) { el.textContent = v; el.classList.remove("todo"); }
});
document.getElementById("year").textContent = new Date().getFullYear();

// Link tombol
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = CONFIG[a.dataset.link];
  if (url) a.href = url;
  else { a.removeAttribute("target"); a.addEventListener("click", (e) => e.preventDefault()); a.style.opacity = ".55"; a.title = "Isi link di CONFIG (script.js)"; }
});

// Ubah link Figma biasa jadi link embed
function toEmbed(url) {
  if (!url) return "";
  if (url.includes("embed.figma.com")) return url;
  let u = url.replace("://www.figma.com/", "://embed.figma.com/").replace("://figma.com/", "://embed.figma.com/");
  u = u.replace("/file/", "/design/");
  return u + (u.includes("?") ? "&" : "?") + "embed-host=share";
}

// Isi kotak artefak: iframe Figma, gambar, atau placeholder
document.querySelectorAll("[data-embed]").forEach((fig) => {
  const key = fig.dataset.embed;
  const frame = fig.querySelector(".artifact-frame");
  const url = CONFIG.embeds[key];
  if (url) {
    if (/\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(url)) {
      const img = document.createElement("img");
      img.src = url; img.alt = key; img.loading = "lazy"; img.dataset.zoom = "";
      frame.appendChild(img);
    } else {
      const f = document.createElement("iframe");
      f.src = toEmbed(url); f.loading = "lazy"; f.allowFullscreen = true; f.title = key;
      frame.appendChild(f);
    }
  } else {
    frame.innerHTML = '<div class="placeholder"><strong>Artefak belum diisi</strong><span>Tempel link Figma di <code>CONFIG.embeds.' + key + '</code> (script.js)</span></div>';
  }
});

// Daftar tautan sesuai urutan fase
const links = [
  ["Portofolio (halaman ini)", CONFIG.portfolioUrl],
  ["Prototype interaktif", CONFIG.prototypeUrl],
  ["File desain Figma", CONFIG.figmaUrl],
];
const phaseLinks = [
  ["Empathize", "empathize"], ["Define — Affinity Mapping", "affinity"], ["Define — Persona", "persona"],
  ["Define — Journey Map", "journey"], ["Define — Kompetitor", "competitor"], ["Ideate — Brainstorming", "brainstorm"],
  ["Prototype — User Flow", "userflow"], ["Prototype — Wireframe", "wireframe"], ["Prototype — Information Architecture", "ia"],
];
phaseLinks.forEach(([t, k]) => links.push([t, CONFIG.embeds[k]]));
document.getElementById("linkList").innerHTML = links.map(([t, u], i) =>
  `<a class="${u ? "" : "empty"}" href="${u || "#"}" target="_blank" rel="noopener"><span class="no">${i + 1}</span><span class="t">${t}</span><span class="u">${u ? u.replace(/^https?:\/\//, "") : "belum diisi"}</span></a>`
).join("");

// SUS
(function () {
  const s = CONFIG.sus;
  if (typeof s !== "number") return;
  document.getElementById("susValue").textContent = s;
  const m = document.getElementById("susMarker");
  m.style.left = Math.max(0, Math.min(100, s)) + "%"; m.classList.add("on");
  document.getElementById("susLabel").textContent =
    s >= 80 ? "Sangat baik" : s >= 68 ? "Baik (di atas rata-rata)" : s >= 51 ? "Cukup (perlu perbaikan)" : "Kurang";
})();

// Navbar: scrolled, menu mobile, link aktif
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

const navAnchors = [...document.querySelectorAll("#navLinks a:not(.nav-cta)")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// Animasi masuk
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Lightbox gambar
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
document.addEventListener("click", (e) => {
  const img = e.target.closest("img[data-zoom]");
  if (img) { lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add("on"); }
  else if (lb.classList.contains("on")) lb.classList.remove("on");
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("on"); });
