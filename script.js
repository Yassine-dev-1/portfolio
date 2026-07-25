const translations = {
  en: {
    skip: "Skip to content",
    available: "Available for opportunities",
    nav: { about: "About", work: "Work", tools: "Skills", contact: "Contact" },
    hero: {
      eyebrow: "FULL-STACK DEVELOPER · MARRAKECH",
      title: "I turn business needs into <em>useful digital products.</em>",
      intro: "I build clean, responsive web experiences with thoughtful interfaces and practical full-stack logic.",
      work: "Explore my work", contact: "Contact me", projects: "Featured projects", stack: "Stack approach", focus: "Focused on", focusValue: "Clean web apps"
    },
    scroll: "Scroll",
    about: {
      label: "ABOUT", title: "Building with purpose,<br><em>learning by doing.</em>",
      lead: "I’m a full-stack developer who likes turning ideas into simple, sharp and usable web products.",
      body: "My portfolio focuses on the essentials: interface quality, responsive layouts, clean front-end work, back-end logic and details that make a product feel reliable.",
      body2: "I enjoy building things that look good, work smoothly and stay easy to improve.",
      p1: { title: "Clean interfaces", body: "Layouts that feel modern, readable and easy to use." },
      p2: { title: "Practical code", body: "Front-end and back-end decisions that serve the product." },
      p3: { title: "Smooth experience", body: "Responsive pages, useful interactions and polished details." }
    },
    work: {
      label: "SELECTED WORK", title: "Selected<br><em>projects.</em>",
      intro: "A compact look at interfaces and web platforms I’ve designed or built.",
      visit: "Visit site",
      p1: { type: "REQUEST PLATFORM · DARK / LIGHT MODE", title: "CRC Platform", body: "A centralized platform that collects and processes user requests coming from different connected websites and applications, with a switchable dark/light interface." },
      p2: { type: "SUBSIDIARY WEBSITE · WEB DEVELOPMENT", title: "Menara University", body: "A website developed for Menara University, a subsidiary of Groupe Menara Holding, presenting the entity through a clean and accessible web experience." },
      p3: { type: "PERSONAL BRAND · PORTFOLIO", title: "Developer Portfolio", body: "A modern bilingual portfolio with responsive layout, theme switching and smooth interactions." }
    },
    tools: {
      label: "TOOLBOX", title: "The tools behind<br><em>the outcomes.</em>", intro: "A full-stack toolkit for moving from an idea to a production-ready web experience.",
      front: "Front-end", back: "Back-end", mobile: "Mobile", delivery: "Delivery", deliveryList: "Git · GitHub<br>Deployment · Optimization", languages: "Languages", languageList: "Tamazight · Arabic<br>French · English"
    },
    contact: { label: "LET’S TALK", title: "Have a project worth<br><em>building together?</em>", body: "If you like the work and want to collaborate, send me a message.", email: "Email me", projects: "View projects", location: "Based in" },
    footer: "Built with care and curiosity.", backToTop: "Back to top"
  },
  fr: {
    skip: "Aller au contenu",
    available: "Ouvert aux opportunités",
    nav: { about: "À propos", work: "Projets", tools: "Compétences", contact: "Contact" },
    hero: {
      eyebrow: "DÉVELOPPEUR FULL-STACK · MARRAKECH",
      title: "Je transforme les besoins métier en <em>produits numériques utiles.</em>",
      intro: "Je développe des expériences web propres et responsives, avec des interfaces soignées et une logique full-stack pratique.",
      work: "Voir mes projets", contact: "Me contacter", projects: "Projets présentés", stack: "Approche full-stack", focus: "Focus", focusValue: "Apps web propres"
    },
    scroll: "Défiler",
    about: {
      label: "À PROPOS", title: "Construire avec intention,<br><em>apprendre par la pratique.</em>",
      lead: "Je suis développeur full-stack et j’aime transformer les idées en produits web simples, modernes et utiles.",
      body: "Ce portfolio va à l’essentiel : qualité d’interface, responsive design, front-end propre, logique back-end et détails qui rendent un produit fiable.",
      body2: "J’aime construire des expériences agréables à utiliser, bien structurées et faciles à améliorer.",
      p1: { title: "Interfaces propres", body: "Des layouts modernes, lisibles et faciles à utiliser." },
      p2: { title: "Code pratique", body: "Des choix front-end et back-end au service du produit." },
      p3: { title: "Expérience fluide", body: "Pages responsives, interactions utiles et détails soignés." }
    },
    work: {
      label: "PROJETS SÉLECTIONNÉS", title: "Quelques<br><em>projets.</em>",
      intro: "Un aperçu compact d’interfaces et de plateformes web que j’ai conçues ou développées.",
      visit: "Visiter le site",
      p1: { type: "PLATEFORME DE DEMANDES · MODE DARK / LIGHT", title: "Plateforme CRC", body: "Une plateforme centralisée qui collecte et traite les demandes utilisateurs provenant de différents sites et applications connectés, avec une interface basculable en mode dark/light." },
      p2: { type: "SITE FILIALE · DÉVELOPPEMENT WEB", title: "Menara University", body: "Un site développé pour Menara University, filiale du Groupe Menara Holding, afin de présenter l’entité avec une expérience web claire et accessible." },
      p3: { type: "PERSONAL BRAND · PORTFOLIO", title: "Portfolio développeur", body: "Un portfolio moderne bilingue avec layout responsive, changement de thème et interactions fluides." }
    },
    tools: {
      label: "OUTILS", title: "Les technologies derrière<br><em>les résultats.</em>", intro: "Une boîte à outils full-stack pour passer d’une idée à une expérience web prête pour la production.",
      front: "Front-end", back: "Back-end", mobile: "Mobile", delivery: "Mise en production", deliveryList: "Git · GitHub<br>Déploiement · Optimisation", languages: "Langues", languageList: "Tamazight · Arabe<br>Français · Anglais"
    },
    contact: { label: "ÉCHANGEONS", title: "Un projet à<br><em>construire ensemble ?</em>", body: "Si mon travail vous plaît et que vous souhaitez collaborer, envoyez-moi un message.", email: "M’envoyer un email", projects: "Voir les projets", location: "Basé à" },
    footer: "Conçu avec soin et curiosité.", backToTop: "Retour en haut"
  }
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const navigationEntry = performance.getEntriesByType("navigation")[0];
const isPageReload = navigationEntry?.type === "reload";

if (isPageReload) {
  const cleanUrl = `${window.location.pathname}${window.location.search}`;
  history.replaceState(null, "", cleanUrl);
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

const getValue = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getValue(dictionary, element.dataset.i18n);
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.title = language === "fr"
    ? "Yassine Ezzyani — Développeur Full-Stack"
    : "Yassine Ezzyani — Full-Stack Developer";
  localStorage.setItem("portfolio-language", language);
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  const toggle = document.querySelector(".theme-toggle");
  toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#11120f" : "#f4f2ec";
  localStorage.setItem("portfolio-theme", theme);
}

const storedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(storedTheme || preferredTheme);
setLanguage(localStorage.getItem("portfolio-language") || "en");

requestAnimationFrame(() => {
  document.body.classList.add("page-ready");
});

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

document.querySelector(".theme-toggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileMenu.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
});

mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: "0px 0px -10% 0px"
});

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

window.addEventListener("pageshow", (event) => {
  if (isPageReload) {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
});

const tilt = document.querySelector("[data-tilt]");
const tiltCard = tilt?.querySelector(".portrait-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (tilt && tiltCard && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  let tiltFrame = null;

  tilt.addEventListener("pointermove", (event) => {
    const rect = tilt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;

    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
      tiltCard.style.transform = `rotateY(${x * 3}deg) rotateX(${y * -3}deg) translate3d(${x * 5}px, ${y * 5}px, 0)`;
    });
  });

  tilt.addEventListener("pointerleave", () => {
    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    tiltCard.style.transform = "rotateY(0) rotateX(0) translate3d(0, 0, 0)";
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
