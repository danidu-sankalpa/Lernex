/* ============================================================
   Lernex site settings (edit these)
   ============================================================ */
const DOWNLOAD_URL = "https://example.com/lernex.apk"; // fake link for now, replace with the real one
const SCREEN_COUNT = 12;                                // files: assets/screens/screen-01.jpg ... screen-12.jpg
const EXAM_DATE = "2027-08-10T00:00:00+05:30";          // countdown target (G.C.E. A/L 2027)
/* ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Download buttons */
$$(".js-download").forEach(a => { a.href = DOWNLOAD_URL; a.setAttribute("rel", "noopener"); });

/* Toast for placeholder links */
const toast = $("#toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
$$("[data-placeholder]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); showToast("Link coming soon"); }));

/* Mobile menu */
const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
});
$$("a", navLinks).forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.querySelector("use").setAttribute("href", "#i-menu");
}));

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

/* Live countdown */
const target = new Date(EXAM_DATE).getTime();
const pad = n => String(n).padStart(2, "0");
function tick() {
  let d = Math.max(0, target - Date.now());
  const days = Math.floor(d / 864e5); d -= days * 864e5;
  const h = Math.floor(d / 36e5); d -= h * 36e5;
  const m = Math.floor(d / 6e4); d -= m * 6e4;
  const s = Math.floor(d / 1e3);
  $("#cdD").textContent = days;
  $("#cdH").textContent = pad(h);
  $("#cdM").textContent = pad(m);
  $("#cdS").textContent = pad(s);
}
tick(); setInterval(tick, 1000);

/* Year */
$("#yr").textContent = new Date().getFullYear();

/* ============================================================
   Screenshot carousel
   ============================================================ */
const stage = $("#stage"), dotsEl = $("#dots"), prev = $("#prev"), next = $("#next");
const slides = [];
let index = 0;

for (let i = 1; i <= SCREEN_COUNT; i++) {
  const n = String(i).padStart(2, "0");
  const el = document.createElement("div");
  el.className = "slide";
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", `Screenshot ${i} of ${SCREEN_COUNT}`);
  el.innerHTML = `<div class="phone"><div class="screen"><img src="assets/screens/screen-${n}.jpg" alt="Lernex app screen ${i}" draggable="false"></div></div>`;
  const img = el.querySelector("img");
  img.addEventListener("error", () => {
    img.remove();
    el.querySelector(".screen").insertAdjacentHTML("beforeend",
      `<div class="ph"><img src="assets/logo.jpg" alt=""><b>Screen ${n}</b><span>Add screen-${n}.jpg</span></div>`);
  }, { once: true });
  el.addEventListener("click", () => { if (!moved && slides.indexOf(el) !== index) go(slides.indexOf(el)); });
  stage.appendChild(el);
  slides.push(el);

  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Go to screenshot ${i}`);
  dot.addEventListener("click", () => go(i - 1));
  dotsEl.appendChild(dot);
}

function layout() {
  const narrow = innerWidth < 520;
  const step = narrow ? 0.5 : 0.62;
  slides.forEach((el, i) => {
    const d = i - index, a = Math.abs(d);
    const pw = el.offsetWidth || 240;
    if (a > 3) { el.style.opacity = 0; el.style.pointerEvents = "none"; el.style.transform = `translateX(${d * pw * step}px) scale(.6)`; return; }
    el.style.opacity = a === 0 ? 1 : Math.max(.25, 1 - a * .3);
    el.style.filter = a === 0 ? "none" : `brightness(${1 - a * .18})`;
    el.style.zIndex = 10 - a;
    el.style.pointerEvents = "auto";
    el.style.transform = `translateX(${d * pw * step}px) translateZ(${-a * 90}px) rotateY(${-d * 16}deg) scale(${1 - a * .07})`;
    el.setAttribute("aria-hidden", a === 0 ? "false" : "true");
  });
  $$("button", dotsEl).forEach((b, i) => b.classList.toggle("on", i === index));
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}
function go(i) { index = Math.min(slides.length - 1, Math.max(0, i)); layout(); }

prev.addEventListener("click", () => go(index - 1));
next.addEventListener("click", () => go(index + 1));
addEventListener("resize", layout);
document.addEventListener("keydown", e => {
  const r = stage.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  if (e.key === "ArrowLeft") go(index - 1);
  if (e.key === "ArrowRight") go(index + 1);
});

/* Drag / swipe */
let startX = 0, startY = 0, dragging = false, moved = false;
stage.addEventListener("pointerdown", e => {
  dragging = true; moved = false; startX = e.clientX; startY = e.clientY;
  stage.classList.add("drag");
});
stage.addEventListener("pointermove", e => {
  if (!dragging) return;
  if (Math.abs(e.clientX - startX) > 8) moved = true;
});
function endDrag(e) {
  if (!dragging) return;
  dragging = false; stage.classList.remove("drag");
  const dx = e.clientX - startX, dy = e.clientY - startY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
  setTimeout(() => (moved = false), 0);
}
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", () => { dragging = false; stage.classList.remove("drag"); });
stage.addEventListener("pointerleave", e => { if (dragging && e.pointerType === "mouse") endDrag(e); });

/* Initial layout once fonts/CSS ready */
layout();
requestAnimationFrame(layout);
