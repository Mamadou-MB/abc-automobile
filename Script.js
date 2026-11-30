/* =========================================================
   ABC Automobile – interactions
   ========================================================= */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Navbar : fond au scroll ---------- */
    const navbar = document.querySelector(".custom-navbar");
    if (navbar) {
      const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 50);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    /* ---------- Année du footer ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ---------- Modale "Voir détails" ---------- */
    document.querySelectorAll(".voir-detail").forEach((btn) => {
      btn.addEventListener("click", () => {
        const set = (id, value) => {
          const el = document.getElementById(id);
          if (el) el.textContent = value;
        };
        const img = document.getElementById("carImage");

        set("carTitle", btn.dataset.nom || "");
        if (img) {
          img.src = btn.dataset.image || "";
          img.alt = btn.dataset.nom || "Voiture";
        }
        set("carPrix", btn.dataset.prix || "—");
        set("carAnnee", btn.dataset.annee || "—");
        set("carKm", btn.dataset.km || "—");
        set("carPuissance", btn.dataset.puissance || "—");
        set("carOptions", btn.dataset.options || "—");

        if (window.bootstrap) {
          const modalEl = document.getElementById("carModal");
          new window.bootstrap.Modal(modalEl).show();
        }
      });
    });

    /* ---------- Carrousel ---------- */
    const slider = document.querySelector(".slider");
    if (!slider) return;

    const wrap = slider.parentElement;
    const slides = Array.from(slider.querySelectorAll(".slide"));
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    const dotsWrap = document.getElementById("sliderDots");
    if (!slides.length) return;

    let index = 0;
    let autoplayTimer = null;
    let scrollSyncTimer = null;

    const smooth = () => (reduceMotion ? "auto" : "smooth");

    /* Pastilles */
    const dots = [];
    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Aller à la voiture ${i + 1}`);
        dot.setAttribute("aria-current", i === 0 ? "true" : "false");
        dot.addEventListener("click", () => { goTo(i); restartAutoplay(); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateDots() {
      dots.forEach((d, i) => d.setAttribute("aria-current", i === index ? "true" : "false"));
    }

    function slideLeft(slide) {
      // position du slide par rapport au contenu scrollable du slider
      return slide.offsetLeft - slider.offsetLeft;
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      slider.scrollTo({ left: slideLeft(slides[index]), behavior: smooth() });
      updateDots();
    }

    /* Synchroniser l'index quand l'utilisateur scrolle manuellement */
    slider.addEventListener("scroll", () => {
      clearTimeout(scrollSyncTimer);
      scrollSyncTimer = setTimeout(() => {
        const sl = slider.scrollLeft;
        let closest = 0;
        let min = Infinity;
        slides.forEach((s, i) => {
          const d = Math.abs(slideLeft(s) - sl);
          if (d < min) { min = d; closest = i; }
        });
        index = closest;
        updateDots();
      }, 100);
    }, { passive: true });

    if (nextBtn) nextBtn.addEventListener("click", () => { goTo(index + 1); restartAutoplay(); });
    if (prevBtn) prevBtn.addEventListener("click", () => { goTo(index - 1); restartAutoplay(); });

    /* Clavier */
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); restartAutoplay(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); restartAutoplay(); }
    });

    /* Défilement automatique, met en pause au survol/focus, désactivé si reduced-motion */
    function startAutoplay() {
      if (reduceMotion) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => goTo(index + 1), 4500);
    }
    function stopAutoplay() { if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; } }
    function restartAutoplay() { stopAutoplay(); startAutoplay(); }

    if (wrap) {
      wrap.addEventListener("mouseenter", stopAutoplay);
      wrap.addEventListener("mouseleave", startAutoplay);
      wrap.addEventListener("focusin", stopAutoplay);
      wrap.addEventListener("focusout", startAutoplay);
    }

    updateDots();
    startAutoplay();
  });
})();
