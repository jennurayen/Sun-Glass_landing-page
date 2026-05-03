/* ──────────────────────────────────────────────
   CARD CANVASES — smaller stylised glasses
────────────────────────────────────────────── */
function heroCurserGlassAnimation() {
  const container = document.getElementById("hero-image");
  const image = container.querySelector("img");

  window.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();

    // cursor position (global)
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // container center
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // distance from center
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;

    // normalize (control intensity)
    const rotateY = (deltaX / window.innerWidth) * 20;
    const rotateX = -(deltaY / window.innerHeight) * 20;

    image.style.transform = `
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.03)
  `;
  });
}
heroCurserGlassAnimation();
