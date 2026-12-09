document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  const getTheme = () => root.getAttribute("data-theme") === "light" ? "light" : "dark";

  const syncThemeButton = (theme) => {
    if (!themeToggle) return;
    const nextLabel = theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro";
    themeToggle.setAttribute("aria-label", nextLabel);
    themeToggle.setAttribute("title", nextLabel);
  };

  const setTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    syncThemeButton(theme);
  };

  if (!root.getAttribute("data-theme")) {
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    setTheme(prefersLight ? "light" : "dark");
  } else {
    syncThemeButton(getTheme());
  }

  themeToggle?.addEventListener("click", () => {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  });

  const hero = document.querySelector(".hero");
  requestAnimationFrame(() => hero?.classList.add("is-ready"));

  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const sectionLinks = [...document.querySelectorAll(".nav__links a")];
  const sections = ["experiencia", "formacao", "idiomas", "projetos"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const syncNav = () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  syncNav();
  window.addEventListener("scroll", syncNav, { passive: true });

  navToggle?.addEventListener("click", () => {
    const open = navLinks?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  sectionLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const setActiveLink = () => {
    const offset = window.scrollY + 120;
    let current = "";

    sections.forEach((section) => {
      if (section.offsetTop <= offset) {
        current = section.id;
      }
    });

    sectionLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("is-active", active);
    });
  };

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });

  const revealItems = document.querySelectorAll(".reveal");
  const langItems = document.querySelectorAll(".lang");

  langItems.forEach((item) => {
    const level = item.getAttribute("data-level") || "0";
    item.style.setProperty("--level", `${level}%`);
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    const langObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    langItems.forEach((el) => langObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    langItems.forEach((el) => el.classList.add("is-visible"));
  }

  const tagline = document.getElementById("tagline");
  if (tagline && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const fullText = tagline.textContent.trim();
    tagline.textContent = "";
    tagline.setAttribute("aria-label", fullText);

    let index = 0;
    const type = () => {
      if (index <= fullText.length) {
        tagline.textContent = fullText.slice(0, index);
        index += 1;
        window.setTimeout(type, 36);
      }
    };

    window.setTimeout(type, 700);
  }
});
