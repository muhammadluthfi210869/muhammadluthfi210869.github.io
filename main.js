// Progressive enhancement only: the page is fully readable without JS.
document.documentElement.classList.add("js");

// "Download CV" = print stylesheet → Save as PDF
document.querySelectorAll("[data-print]").forEach((btn) =>
  btn.addEventListener("click", () => window.print())
);

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

// Gentle reveal on scroll
const items = document.querySelectorAll(".reveal");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px", threshold: 0 }
  );
  items.forEach((el) => io.observe(el));
}

// Make sure everything is visible when printing, even if never scrolled into view
window.addEventListener("beforeprint", () => items.forEach((el) => el.classList.add("is-visible")));
