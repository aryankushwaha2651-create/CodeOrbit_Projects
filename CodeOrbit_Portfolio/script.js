// Interactive features for Aryan's portfolio
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const year = document.getElementById("current-year");
  const typedRole = document.getElementById("typed-role");

  // Keep the footer year current.
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation: open, close, and update accessibility state.
  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navItems.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Typewriter effect for the hero role.
  if (typedRole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const roles = ["Aspiring Web Developer", "BCA Student", "Python Programmer"];
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;

    const typeNext = () => {
      const currentRole = roles[roleIndex];

      if (deleting) {
        characterIndex--;
        typedRole.textContent = currentRole.slice(0, characterIndex);
        if (characterIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(typeNext, 350);
          return;
        }
        window.setTimeout(typeNext, 45);
      } else {
        const nextRole = roles[roleIndex];
        characterIndex++;
        typedRole.textContent = nextRole.slice(0, characterIndex);
        if (characterIndex >= nextRole.length) {
          deleting = true;
          window.setTimeout(typeNext, 1600);
          return;
        }
        window.setTimeout(typeNext, 85);
      }
    };

    window.setTimeout(typeNext, 1800);
  }

  // Scroll progress, back-to-top button, and active navigation item.
  const sections = document.querySelectorAll("main section[id]");
  let ticking = false;

  const updateOnScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 450);

    let currentSection = "home";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
    });
    navItems.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;
      link.classList.toggle("active", isActive);
    });
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
