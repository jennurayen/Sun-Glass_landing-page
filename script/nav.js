/* ──────────────────────────────────────────────
   NAV
────────────────────────────────────────────── */
const nav = document.getElementById("nav");
window.addEventListener(
  "scroll",
  () => nav.classList.toggle("dark", scrollY > 60),
  { passive: true },
);
document
  .getElementById("ham")
  .addEventListener("click", () =>
    document.getElementById("mobMenu").classList.add("open"),
  );
document
  .getElementById("mobClose")
  .addEventListener("click", () =>
    document.getElementById("mobMenu").classList.remove("open"),
  );
document
  .querySelectorAll(".mm")
  .forEach((a) =>
    a.addEventListener("click", () =>
      document.getElementById("mobMenu").classList.remove("open"),
    ),
  );
