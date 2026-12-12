// Small progressive enhancements: scroll reveal + active nav link.
// The site works fully without JavaScript.
(function () {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Highlight the nav link for the section currently in view.
  const links = [...document.querySelectorAll('.nav__link[href^="#"]')];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const setActive = () => {
    if (!sections.length) return; // e.g. case study pages, whose nav links point back to index.html
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = null; // nothing underlined while still in the hero
    sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
    links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === (current && "#" + current.id)));
  };
  let navTick = 0; // measure at most once per frame
  window.addEventListener("scroll", () => { if (!navTick) navTick = requestAnimationFrame(() => { navTick = 0; setActive(); }); }, { passive: true });
  setActive();

  // Hero side panels (orange flower panels and black tagline panels):
  // the fill paints in from wherever the cursor enters and shrinks back toward where it leaves.
  document.querySelectorAll(".hero__side").forEach((side) => {
    const fill = side.querySelector(".hero__fill");
    if (!fill) return;
    const track = (e) => {
      const r = side.getBoundingClientRect();
      fill.style.setProperty("--x", e.clientX - r.left + "px");
      fill.style.setProperty("--y", e.clientY - r.top + "px");
    };
    side.addEventListener("pointerenter", (e) => {
      track(e);
      side.classList.add("is-on");
    });
    side.addEventListener("pointermove", track);
    side.addEventListener("pointerleave", (e) => {
      track(e); // collapse back toward the exit point
      side.classList.remove("is-on");
    });
  });
})();

// Pause the animated project thumbnails while they are off screen.
(function () {
  const thumbs = document.querySelectorAll(".project__thumb");
  if (!thumbs.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-paused", !e.isIntersecting));
  }, { rootMargin: "100px 0px" });
  thumbs.forEach((t) => io.observe(t));
})();
