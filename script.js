document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const closeMobileNav = () => {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!primaryNav.classList.contains("is-open")) return;
      const target = event.target;
      if (target instanceof Node && !primaryNav.contains(target) && !navToggle.contains(target)) {
        closeMobileNav();
      }
    });
  }

  // Print / Save as PDF button for College CA submission
  const printBtn = document.querySelector("#print-portfolio-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      closeMobileNav();
      window.print();
    });
  }

  // Project category filter
  const projectFilterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const projectCards = document.querySelectorAll(".project-card[data-category]");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      projectFilterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Company region/sector filter
  const companyFilterBtns = document.querySelectorAll(".company-filter[data-region]");
  const companyCards = document.querySelectorAll(".company-card[data-region]");

  companyFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-region");

      companyFilterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      companyCards.forEach((card) => {
        const region = card.getAttribute("data-region");
        const shouldShow = selected === "all" || region === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Active nav link highlight on scroll
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  if (sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute("id"));
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    window.addEventListener(
      "scroll",
      () => {
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        if (nearBottom) {
          setActiveNav(sections[sections.length - 1].getAttribute("id"));
        } else if (window.scrollY < 120) {
          navLinks.forEach((link) => link.classList.remove("is-active"));
        }
      },
      { passive: true }
    );
  }
});
