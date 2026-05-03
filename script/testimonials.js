/* ──────────────────────────────────────────────
   TESTIMONIALS ROTATOR
────────────────────────────────────────────── */
const testis = [
  {
    q: '"Rayén occupies a rare territory in luxury eyewear — where architecture meets sensuality. These are not sunglasses. They are sculpture for the face."',
    a: "Vogue Italia, Spring Issue",
  },
  {
    q: '"Perhaps the finest lightweight titanium frame we have encountered. The craftsmanship is indistinguishable from the great Milanese houses."',
    a: "GQ Europe, Best of 2024",
  },
  {
    q: '"Wearing Rayén is a quiet act of confidence. They are designed to be noticed by those who understand — and ignored by those who don\'t."',
    a: "Harper's Bazaar",
  },
];
let ti = 0;
const qEl = document.getElementById("testiQuote"),
  aEl = document.getElementById("testiAuthor");
document.querySelectorAll(".tdot").forEach((d) => {
  d.addEventListener("click", () => {
    ti = +d.dataset.i;
    qEl.style.opacity = 0;
    aEl.style.opacity = 0;
    setTimeout(() => {
      qEl.textContent = testis[ti].q;
      aEl.textContent = testis[ti].a;
      qEl.style.opacity = 1;
      aEl.style.opacity = 1;
    }, 300);
    document
      .querySelectorAll(".tdot")
      .forEach((x, i) => x.classList.toggle("active", i === ti));
  });
});
setInterval(() => {
  ti = (ti + 1) % testis.length;
  qEl.style.opacity = 0;
  aEl.style.opacity = 0;
  setTimeout(() => {
    qEl.textContent = testis[ti].q;
    aEl.textContent = testis[ti].a;
    qEl.style.opacity = 1;
    aEl.style.opacity = 1;
  }, 400);
  document
    .querySelectorAll(".tdot")
    .forEach((x, i) => x.classList.toggle("active", i === ti));
}, 5000);
