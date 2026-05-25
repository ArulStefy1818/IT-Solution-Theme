/* =========================
   404 PAGE JS (NO SCROLL SAFE)
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const container = document.querySelector(".error-container");
  const icon = document.querySelector(".error-icon");
  const btn = document.querySelector(".home-btn");

  /* =========================
     SAFE ENTRY ANIMATION
  ========================= */

  if (container) {
    container.style.opacity = "0";
    container.style.transform = "translateY(40px)";

    setTimeout(() => {
      container.style.transition = "0.8s ease";
      container.style.opacity = "1";
      container.style.transform = "translateY(0)";
    }, 100);
  }

  /* =========================
     ICON MICRO ANIMATION
  ========================= */

  if (icon) {
    setInterval(() => {
      icon.style.transform = "scale(1.05)";
      setTimeout(() => {
        icon.style.transform = "scale(1)";
      }, 200);
    }, 2500);
  }

  /* =========================
     BUTTON CLICK EFFECT
  ========================= */

  if (btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      btn.style.transform = "scale(0.95)";

      setTimeout(() => {
        btn.style.transform = "scale(1)";

        // redirect after click animation
        window.location.href = "index.html";
      }, 150);
    });
  }

});


/* =========================
   KEYBOARD SHORTCUT
   Press "H" → Home
========================= */

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "h") {
    window.location.href = "index.html";
  }
});