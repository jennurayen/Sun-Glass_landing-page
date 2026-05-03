/* ──────────────────────────────────────────────
   CURSOR
────────────────────────────────────────────── */
const cur = document.getElementById("cursor"),
  ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + "px";
  cur.style.top = my + "px";
});
(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animRing);
})();
document
  .querySelectorAll(
    'a,button,[class*="btn"],[class*="prod-card"],[class*="tdot"],[class*="ham"],[class*="mob-close"],[class*="social-btn"]',
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cur.classList.add("hovered");
      ring.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
      cur.classList.remove("hovered");
      ring.classList.remove("hovered");
    });
  });
