const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/5512996620814",
  instagram: "https://www.instagram.com/top_rainhadomar/",
  facebook: "https://www.facebook.com/rainhatournautico/",
  threads: "https://www.threads.com/@top_rainhadomar"
};

document.querySelectorAll("[data-social]").forEach((link) => {
  const network = link.dataset.social;
  if (SOCIAL_LINKS[network]) link.href = SOCIAL_LINKS[network];
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Cabeçalho com estado ao rolar
const header = document.querySelector(".header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Revelação progressiva das seções
const revealTargets = document.querySelectorAll(
  ".intro-kicker, .intro-main, .experience-card, .section-heading, .destination-card, .gallery-item, .about-photo, .about-copy, .contact-top, .social-panel"
);
revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = `${(index % 3) * 90}ms`;
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

// Galeria com visualização ampliada
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.dataset.full;
    lightboxImage.src = image;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Pequeno efeito de profundidade no selo do hero (desktop)
const stamp = document.querySelector(".hero-stamp");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelector(".hero").addEventListener("mousemove", (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stamp.style.translate = `${x * 12}px ${y * 12}px`;
  });
  document.querySelector(".hero").addEventListener("mouseleave", () => {
    stamp.style.translate = "0 0";
  });
}
