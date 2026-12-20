document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
  }

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".project-card");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    cards.forEach(card => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", selected !== "all" && !categories.includes(selected));
    });
  }));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".section-heading, .about-grid, .research-grid, " +
    ".education-grid, .skills-grid, .project-card, " +
    ".education-item, .interest-list > div, .contact-inner"
  );

  elements.forEach((element, index) => {
    element.classList.add("reveal");

    // Slight stagger for project cards
    if (element.classList.contains("project-card")) {
      element.style.transitionDelay =
        `${(index % 2) * 120}ms`;
    }
  });

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
  });
});


const heroArt = document.querySelector(".hero-art");

if (heroArt && !window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches) {
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        if (scrollY < 700) {
          heroArt.style.transform =
            `translateY(${scrollY * 0.12}px)`;
        }

        ticking = false;
      });

      ticking = true;
    }
  }, { passive: true });
}

