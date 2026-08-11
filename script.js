// Lawrence — landing page interactions

const WHATSAPP_NUMBER = "910000000000"; // replace with your WhatsApp number (digits only, with country code)

document.addEventListener("DOMContentLoaded", () => {
  // Sticky nav
  const navbar = document.querySelector(".navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const menuBtn = document.querySelector(".menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.remove("open")),
  );

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    observer.observe(el);
  });

  // Select Trip -> WhatsApp enquiry
  document.querySelectorAll("[data-trip]").forEach((btn) => {
    const destination = btn.getAttribute("data-trip");
    const message = `Hi Lawrence, I'm interested in the ${destination} holiday package. Please share the trip details.`;
    btn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
  });

  // Callback form
  const form = document.querySelector("#callback-form");
  const note = document.querySelector(".note");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    note.classList.add("show");
    note.textContent = "Thank you — a travel consultant from Lawrence will call you shortly.";
    setTimeout(() => note.classList.remove("show"), 6000);
  });
});
