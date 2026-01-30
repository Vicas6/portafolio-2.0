(function () {
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => Array.from(c.querySelectorAll(q));

  // Año footer
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú mobile
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
    $$("#site-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  }

  // Header sombra al hacer scroll
  const header = $(".site-header");
  if (header) {
    const elevateAt = 6;
    const onScroll = () => header.classList.toggle("is-elevated", window.scrollY > elevateAt);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Reveal on scroll (IntersectionObserver)
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Filtros de proyectos (CMS / fullcode)
  const filters = $$(".filter");
  const cards = $$(".project");

  function setActiveFilter(btn) {
    filters.forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
  }

  function applyFilter(key) {
    cards.forEach((card) => {
      const tags = (card.getAttribute("data-tags") || "").split(",").map(s => s.trim());
      const show = key === "all" || tags.includes(key);
      card.style.display = show ? "" : "none";
    });
  }

  if (filters.length && cards.length) {
    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-filter") || "all";
        setActiveFilter(btn);
        applyFilter(key);
      });
    });
    applyFilter("all");
  }
})();
