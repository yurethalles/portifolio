const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }),
);
document.querySelector("#year").textContent = new Date().getFullYear();

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !motionPreference.matches) {
  const elements = document.querySelectorAll(
    ".section-heading, .about > div, .experience > div, .education > div, .skill-card, .project-card, .timeline article, .contact-inner > div",
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  elements.forEach((element) => {
    const siblings = element.parentElement.querySelectorAll(
      ":scope > .skill-card, :scope > .project-card, :scope > article",
    );
    const position = Array.from(siblings).indexOf(element);
    if (position >= 0)
      element.style.setProperty("--reveal-delay", `${(position % 3) * 100}ms`);
    element.classList.add("reveal");
    observer.observe(element);
  });

  motionPreference.addEventListener("change", (event) => {
    if (event.matches) {
      observer.disconnect();
      elements.forEach((element) => element.classList.add("is-visible"));
    }
  });
}

if (
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !motionPreference.matches
) {
  const heroVisual = document.querySelector(".hero-visual");
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    heroVisual.style.setProperty(
      "--portrait-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * -10}px`,
    );
    heroVisual.style.setProperty(
      "--portrait-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * -10}px`,
    );
  });
  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.removeProperty("--portrait-x");
    heroVisual.style.removeProperty("--portrait-y");
  });
}
