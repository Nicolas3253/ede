/* ==========================================================
   ✏️ PERSONALIZACIÓN: cambia solo estos valores
   (la carta, las fotos y los mensajes se editan en index.html)
   ========================================================== */
const CONFIG = {
  name: "criatura como galletas",              // ✏️ Nombre de tu hermana
  age: 30,                        // ✏️ Edad que cumple
  music: "assets/audio/music.mp3" // ✏️ Música opcional (nunca se reproduce sola)
};

/* ===================== Código ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.title = `¡Feliz cumpleaños, ${CONFIG.name}!`;
$$("[data-name]").forEach(e => e.textContent = CONFIG.name);
$$("[data-age]").forEach(e => e.textContent = CONFIG.age);
$("#bgm").src = CONFIG.music;

// Corazones y destellos flotantes
function floaters(layer, n) {
  const sym = ["♥", "✦", "♥", "✿"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "fl";
    s.textContent = sym[i % sym.length];
    s.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 22}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s`;
    layer.appendChild(s);
  }
}
$$(".float-layer").forEach(l => floaters(l, 16));

// Confeti (canvas ligero)
const cv = $("#confetti"), cx = cv.getContext("2d");
let parts = [], raf = null;
function confetti(n = 120) {
  if (reduce) return;
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#F8C8DC", "#F4AFC5", "#E8DDF8", "#FFE08A", "#FFFCFA"];
  for (let i = 0; i < n; i++) parts.push({
    x: innerWidth / 2, y: innerHeight * .6, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4,
    r: Math.random() * 5 + 3, c: cols[i % 5], a: Math.random() * 6, va: (Math.random() - .5) * .3, l: 1
  });
  if (!raf) loop();
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => {
    p.vy += .3; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.va; p.l -= .008;
    cx.save(); cx.globalAlpha = Math.max(p.l, 0); cx.translate(p.x, p.y); cx.rotate(p.a);
    cx.fillStyle = p.c; cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore();
  });
  parts = parts.filter(p => p.l > 0);
  raf = parts.length ? requestAnimationFrame(loop) : (cx.clearRect(0, 0, cv.width, cv.height), null);
}

// Abrir la sorpresa
$("#openBtn").addEventListener("click", () => {
  confetti();
  $("#welcome").classList.add("hide");
  $("#main").hidden = false;
  document.body.classList.remove("locked");
  scrollTo(0, 0);
  setTimeout(() => $("#welcome").remove(), 1000);
});

// Aparición suave al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 });
$$(".reveal").forEach(e => io.observe(e));

// Tarjetas que se voltean
$$(".flip").forEach(b => b.addEventListener("click", () =>
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")));

// Pastel: 30 velitas
const candles = $("#candles");
for (let i = 0; i < 30; i++) candles.insertAdjacentHTML("beforeend", '<i><b class="flame"></b></i>');
$("#blowBtn").addEventListener("click", e => {
  e.currentTarget.disabled = true;
  $$(".flame").forEach((f, i) => setTimeout(() => f.classList.add("out"), i * 40));
  setTimeout(() => { $("#wish").hidden = false; confetti(180); }, 1300);
});

// Música opcional (solo con clic del usuario)
const bgm = $("#bgm"), mb = $("#musicBtn");
mb.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play().then(() => mb.setAttribute("aria-pressed", "true"))
      .catch(() => alert("Agrega un archivo en assets/audio/music.mp3 para activar la música 🎵"));
  } else { bgm.pause(); mb.setAttribute("aria-pressed", "false"); }
});
