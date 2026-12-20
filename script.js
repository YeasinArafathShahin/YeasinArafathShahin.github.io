
/* ============================================
   YEASIN ARAFATH PORTFOLIO
   Navigation, Project Filters & Scroll Effects
============================================ */

(() => {
  "use strict";

  function initialisePortfolio() {

    /* ========================================
       1. MOBILE NAVIGATION
    ======================================== */

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {

      menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menuButton.setAttribute(
          "aria-expanded",
          String(isOpen)
        );

        menuButton.textContent = isOpen ? "×" : "☰";
      });

      nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");

          menuButton.setAttribute(
            "aria-expanded",
            "false"
          );

          menuButton.textContent = "☰";
        });
      });
    }


    /* ========================================
       2. PROJECT FILTERS
    ======================================== */

    const filters = document.querySelectorAll(".filter");
    const projectCards = document.querySelectorAll(".project-card");

    filters.forEach(button => {

      button.addEventListener("click", () => {

        filters.forEach(filter => {
          filter.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        projectCards.forEach(card => {

          const categories = (
            card.dataset.category || ""
          ).split(" ");

          const shouldShow =
            selectedCategory === "all" ||
            categories.includes(selectedCategory);

          card.classList.toggle("hidden", !shouldShow);

        });

      });

    });


    /* ========================================
       3. AUTOMATIC FOOTER YEAR
    ======================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }


    /* ========================================
       4. SCROLL REVEAL ANIMATIONS
    ======================================== */

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animationElements = document.querySelectorAll(
      [
        ".about-grid",
        ".section-heading",
        ".project-card",
        ".research-grid",
        ".interest-list > div",
        ".education-grid",
        ".education-item",
        ".skills-grid",
        ".skills-content > div",
        ".contact-inner"
      ].join(",")
    );

    if (reduceMotion || !("IntersectionObserver" in window)) {
      animationElements.forEach(element => {
        element.classList.add("visible");
      });
      return;
    }

    // Add animation classes before observing elements.
    animationElements.forEach((element, index) => {

      element.classList.add("reveal");

      // Project cards appear one after another.
      if (element.classList.contains("project-card")) {
        const cardIndex = Array.from(projectCards).indexOf(element);

        element.style.transitionDelay =
          `${(cardIndex % 2) * 130}ms`;
      }

      // Research interests have a subtle stagger.
      if (element.parentElement?.classList.contains("interest-list")) {
        const interestIndex = Array.from(
          element.parentElement.children
        ).indexOf(element);

        element.style.transitionDelay =
          `${interestIndex * 100}ms`;
      }

    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            // Animate only once.
            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    animationElements.forEach(element => {
      revealObserver.observe(element);
    });


    /* ========================================
       5. HERO PARALLAX SCROLL EFFECT
    ======================================== */

    const heroArt = document.querySelector(".hero-art");

    if (heroArt) {

      let ticking = false;

      window.addEventListener(
        "scroll",
        () => {

          if (ticking) return;

          ticking = true;

          window.requestAnimationFrame(() => {

            const scrollPosition = window.scrollY;

            // Limit movement to the hero section.
            if (scrollPosition < 700) {

              const movement = Math.min(
                scrollPosition * 0.10,
                65
              );

              heroArt.style.translate =
                `0 ${movement}px`;

            } else {

              heroArt.style.translate = "0 65px";

            }

            ticking = false;

          });

        },
        { passive: true }
      );

    }


    /* ========================================
       6. SMOOTH SECTION NAVIGATION
    ======================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

      link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

          event.preventDefault();

          target.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "start"
          });

        }

      });

    });


    /* ========================================
       7. PAGE INITIALISATION
    ======================================== */

    document.documentElement.classList.add("portfolio-ready");

    console.log(
      "Yeasin Arafath Portfolio: animations initialised."
    );

  }


  /* ============================================
     START AFTER HTML IS READY
  ============================================ */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initialisePortfolio,
      { once: true }
    );

  } else {

    initialisePortfolio();

  }

})();
