const menuToggle = document.querySelector("[data-menu-toggle]");
const siteNav = document.querySelector("[data-site-nav]");
const header = document.querySelector("[data-header]");
const enquiryForm = document.querySelector("[data-enquiry-form]");
const formStatus = document.querySelector("[data-form-status]");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const serviceSelect = enquiryForm?.querySelector('select[name="service"]');

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (header) {
  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
}

if (!motionQuery.matches && "IntersectionObserver" in window) {
  const animatedItems = document.querySelectorAll(
    ".trust-grid > div, .section-heading, .service-card, .portfolio-item, .piercing-visual, .text-panel, .team-grid article, .detail-grid > div, .brand-story, .studio-gallery img, .feature-grid > div, .review-grid article, .location-grid > div, .contact-grid > div, .enquiry-form, .faq-list details, .connected-grid > div, .connected-card, .final-grid > *"
  );

  document.body.classList.add("motion-ready");

  animatedItems.forEach((item, index) => {
    item.dataset.animate = "";
    item.style.setProperty("--delay", `${Math.min(index % 6, 5) * 55}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.12,
    }
  );

  animatedItems.forEach((item) => revealObserver.observe(item));
}

if (enquiryForm && serviceSelect) {
  const selectService = (service) => {
    const hasOption = Array.from(serviceSelect.options).some((option) => option.value === service);
    if (!hasOption) return;

    serviceSelect.value = service;
    serviceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    enquiryForm.classList.add("is-service-selected");

    window.setTimeout(() => {
      enquiryForm.classList.remove("is-service-selected");
    }, 1300);
  };

  document.querySelectorAll("[data-service-select]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const service = trigger.dataset.serviceSelect;
      const contactSection = document.querySelector("#contact");

      selectService(service);

      if (trigger.getAttribute("href") !== "#contact" || !contactSection) return;

      event.preventDefault();
      contactSection.scrollIntoView({
        behavior: motionQuery.matches ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", "#contact");

      window.setTimeout(
        () => serviceSelect.focus({ preventScroll: true }),
        motionQuery.matches ? 80 : 520
      );
    });
  });
}

document.querySelectorAll(".faq-list details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;

    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Preview only: this form is ready for a booking/email integration.";
  });
}
