(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const navPanel = document.querySelector("[data-nav-panel]");
  const navLinks = document.querySelectorAll(".nav-links a, .footer-links a");
  const parallaxTarget = document.querySelector("[data-parallax]");
  const revealItems = document.querySelectorAll(".reveal");
  const cutTrack = document.querySelector("[data-cuts-track]");
  const cutPrev = document.querySelector("[data-cuts-prev]");
  const cutNext = document.querySelector("[data-cuts-next]");
  const cutImages = document.querySelectorAll("[data-cut-image]");
  const tiltCards = document.querySelectorAll(".tilt-card");
  const magneticButtons = document.querySelectorAll(".magnetic");
  const lightbox = document.querySelector("[data-lightbox-modal]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  const lightboxClose = document.querySelector("[data-lightbox-close]");
  const galleryItems = document.querySelectorAll("[data-lightbox]");
  const yearNode = document.querySelector("[data-year]");

  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  cutImages.forEach((image) => {
    const shell = image.closest(".cut-image-shell");
    const showFallback = () => {
      shell?.classList.add("is-missing");
      image.setAttribute("aria-hidden", "true");
    };

    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) {
      showFallback();
    }
  });

  const scrollCuts = (direction) => {
    if (!cutTrack) return;
    const firstCard = cutTrack.querySelector(".cut-card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 300;
    const gap = 16;
    cutTrack.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  cutPrev?.addEventListener("click", () => scrollCuts(-1));
  cutNext?.addEventListener("click", () => scrollCuts(1));

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const closeMenu = () => {
    if (!menuToggle || !navPanel) return;
    menuToggle.classList.remove("is-open");
    navPanel.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Apri il menu");
    body.classList.remove("menu-open");
  };

  const toggleMenu = () => {
    if (!menuToggle || !navPanel) return;
    const isOpen = menuToggle.classList.toggle("is-open");
    navPanel.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Chiudi il menu" : "Apri il menu");
    body.classList.toggle("menu-open", isOpen);
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!navPanel || !menuToggle || !navPanel.classList.contains("is-open")) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!navPanel.contains(target) && !menuToggle.contains(target)) {
      closeMenu();
    }
  });

  if (!prefersReducedMotion && parallaxTarget) {
    let ticking = false;
    const updateParallax = () => {
      const y = Math.min(window.scrollY * 0.16, 90);
      parallaxTarget.style.setProperty("--parallax-y", `${y}px`);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  const animateCounter = (node) => {
    const target = Number(node.dataset.count || "0");
    if (!target || node.dataset.done === "true") return;
    node.dataset.done = "true";

    if (prefersReducedMotion) {
      node.textContent = String(target).padStart(2, "0");
      return;
    }

    let current = 0;
    const duration = 520;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      current = Math.ceil(progress * target);
      node.textContent = String(current).padStart(2, "0");
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    window.requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    document.querySelectorAll("[data-count]").forEach(animateCounter);
  }

  if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -7;
        const rotateY = ((x / rect.width) - 0.5) * 7;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    magneticButtons.forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.setProperty("--mx", `${x * 0.12}px`);
        button.style.setProperty("--my", `${y * 0.18}px`);
      });

      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--mx", "0px");
        button.style.setProperty("--my", "0px");
      });
    });
  }

  let lastFocusedElement = null;

  const openLightbox = (src, title, alt) => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lastFocusedElement = document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = alt || title || "Foto Victory Lap Barbershop";
    lightboxCaption.textContent = title || "";
    lightbox.hidden = false;
    body.classList.add("lightbox-open");
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage) return;
    lightbox.hidden = true;
    lightboxImage.src = "";
    body.classList.remove("lightbox-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      openLightbox(item.dataset.lightbox, item.dataset.title, image?.alt);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    }
  });
})();
