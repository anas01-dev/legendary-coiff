// ---------------------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------------------
function setupNav() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    })
  );
}

// ---------------------------------------------------------------
// Scroll-triggered reveal, with staggered price rows inside
// whichever .price-col becomes visible
// ---------------------------------------------------------------
function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");

        const rows = entry.target.querySelectorAll(".price-row");
        rows.forEach((row, i) => {
          row.style.animationDelay = `${i * 0.06}s`;
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ---------------------------------------------------------------
// Subtle scroll parallax on the ghost word + offset photos
// ---------------------------------------------------------------
function setupParallax() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ghost = document.querySelector(".ghost-text");
  const photos = document.querySelectorAll("[data-parallax]");
  let ticking = false;

  function update() {
    const scrollY = window.scrollY;

    if (ghost) {
      ghost.style.transform = `translateY(${scrollY * 0.08}px)`;
    }

    photos.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${center * -0.04}px)`;
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  });

  update();
}

// ---------------------------------------------------------------
// Boot
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupReveal();
  setupParallax();
});