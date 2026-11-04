// Scroll reveal — fades/slides in below-the-fold content as it enters the
// viewport. Purely additive: .js-reveal is only ever applied here, to
// elements this same script goes on to observe, so nothing stays hidden if
// this fails or IntersectionObserver isn't supported (see catch-all below).
// Hero/page-header content animates on load instead, via CSS only (see the
// "Entrance animation" section in css/styles.css) — no JS needed for that.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const selectors = [
    ".feature-strip__item",
    ".benefits__intro h2",
    ".benefits__intro .btn",
    ".benefit-row",
    ".solutions h2",
    ".solution-card",
    ".about__media",
    ".about__grid > div:not(.about__media)",
    ".cta-band__grid > div",
    ".feature-block__cols > div",
    ".feature-block__media",
    ".method-card",
    ".faq-item",
  ];

  const targets = Array.from(document.querySelectorAll(selectors.join(",")));
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    // No observer support — just show everything, no animation.
    return;
  }

  // Stagger siblings that reveal together (cards in a grid, FAQ rows, etc.)
  // so they cascade in slightly rather than popping in all at once.
  const staggerIndex = new Map();
  targets.forEach((el) => {
    const parent = el.parentElement;
    const i = staggerIndex.get(parent) || 0;
    if (i > 0) {
      el.style.setProperty("--reveal-delay", `${Math.min(i * 70, 280)}ms`);
    }
    staggerIndex.set(parent, i + 1);
    el.classList.add("js-reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
})();

// Mobile nav toggle
const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// FAQ accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const question = item.querySelector(".faq-item__question");

  question.addEventListener("click", () => {
    const isOpen = item.getAttribute("data-open") === "true";

    document.querySelectorAll(".faq-item").forEach((other) => {
      other.setAttribute("data-open", "false");
      other.querySelector(".faq-item__question").setAttribute("aria-expanded", "false");
    });

    item.setAttribute("data-open", String(!isOpen));
    question.setAttribute("aria-expanded", String(!isOpen));
  });
});

// Signup form (CUIT/CUIL + teléfono) — "Contactanos" opens WhatsApp with the
// data prefilled instead of submitting to a backend (no CRM integration yet)
const signupForm = document.querySelector("#signup-form");
const WHATSAPP_NUMBER = "5490000000000"; // same placeholder as the site-wide WhatsApp button

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const cuitInput = signupForm.querySelector("#cuit");
    const cuitValue = cuitInput.value.replace(/\D/g, "");

    if (cuitValue.length < 10 || cuitValue.length > 11) {
      cuitInput.setCustomValidity("Ingresá un CUIT/CUIL válido (10 u 11 dígitos).");
      cuitInput.reportValidity();
      return;
    }

    cuitInput.setCustomValidity("");

    const phoneInput = signupForm.querySelector("#phone");
    let phoneValue = "";

    if (phoneInput) {
      phoneValue = phoneInput.value.replace(/\D/g, "");

      if (phoneValue.length < 8) {
        phoneInput.setCustomValidity("Ingresá un número de teléfono válido.");
        phoneInput.reportValidity();
        return;
      }

      phoneInput.setCustomValidity("");
    }

    const message = `Hola, quiero sumarme a Logitec. Mi CUIT/CUIL es ${cuitValue} y mi número de teléfono es ${phoneValue}.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener");
    signupForm.reset();
  });
}
