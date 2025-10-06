console.log("bookingtime: loaded");

document.addEventListener("DOMContentLoaded", () => {
  const revealSelectors = [
    ".headline",
    ".subhead",
    ".qr",
    ".primary-link",
    ".cal-embed",
    ".promo-img"
  ];

  const appear = (el) => {
    el.style.willChange = "transform, opacity";
    el.style.animation = "fadeUp .6s ease-out both";
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          appear(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealSelectors.forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => observer.observe(el))
    );
  } else {
    document.querySelectorAll(revealSelectors.join(",")).forEach(appear);
  }
});
