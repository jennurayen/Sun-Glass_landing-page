/* ──────────────────────────────────────────────
   CTA
────────────────────────────────────────────── */
function ctaSubmit() {
  const inp = document.getElementById("ctaEmail"),
    msg = document.getElementById("ctaMsg");
  const v = inp.value.trim();
  if (!v || !v.includes("@")) {
    inp.style.outline = "1px solid #c0392b";
    setTimeout(() => (inp.style.outline = ""), 1200);
    return;
  }
  inp.value = "";
  msg.textContent = "✦ Your spot is reserved. We'll be in touch.";
}
document.getElementById("ctaEmail")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") ctaSubmit();
});
