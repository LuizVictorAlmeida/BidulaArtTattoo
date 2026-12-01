/* ==========================================================================
   • BIDULA ART • — Interatividade, Lightbox de Galeria & Lista de Espera
   ========================================================================== */

const CONFIG = {
  artistName: "Anderson Sales (Bidula Art)",
  whatsappNumber: "5511990059404",
  whatsappBioUrl: "https://wa.me/message/IF5QI3USEXDFB1",
  instagramUrl: "https://www.instagram.com/bidula_art/"
};

const ARTWORKS = [
  {
    src: "img/obra-08-lobo-peito.jpg",
    alt: "Fechamento peitoral em Realismo Preto e Cinza com leão e lobos por Bidula Art",
    category: "Realismo Preto & Cinza",
    title: "Fechamento Peitoral · Leão & Lobos",
    desc: "Composição anatômica de grande porte com alto contraste e profundidade em preto e cinza.",
    styleValue: "Realismo Preto & Cinza"
  },
  {
    src: "img/obra-samurai-costas.jpg",
    alt: "Fechamento completo de costas com samurai, dragão oriental e templo em preto e cinza",
    category: "Fechamento de Costas",
    title: "Samurai, Dragão & Templo Oriental",
    desc: "Projeto monumental de costas inteiras com profundidade em camadas e leitura narrativa.",
    styleValue: "Fechamento / Grande Porte"
  },
  {
    src: "img/obra-bruxa-braco.jpg",
    alt: "Tatuagem dark realism no braço inteiro com figura xamânica, crânio e serpente",
    category: "Dark Realism",
    title: "Xamã, Caveira & Serpente",
    desc: "Fechamento de braço sombrio com textura minuciosa e contraste marcante.",
    styleValue: "Dark Art / Blackwork"
  },
  {
    src: "img/obra-shiva-parvati.jpg",
    alt: "Tatuagem realista em preto e cinza de Shiva e Parvati acompanhando a anatomia lateral",
    category: "Realismo Preto & Cinza",
    title: "Shiva & Parvati",
    desc: "Composição lateral desenhada para acompanhar as curvas naturais do corpo com suavidade.",
    styleValue: "Realismo Preto & Cinza"
  },
  {
    src: "img/obra-dragao-mandala.jpg",
    alt: "Tatuagem no braço unindo dragão realista em preto e cinza com mandalas geométricas",
    category: "Realismo + Ornamental",
    title: "Dragão & Mandala Geométrica",
    desc: "Fusão autoral entre realismo detalhado de escamas e mandalas simétricas no ombro.",
    styleValue: "Ornamental / Mandala"
  },
  {
    src: "img/obra-religioso-braco.jpg",
    alt: "Fechamento de braço realista religioso com Nossa Senhora, pombas e rosto de Cristo",
    category: "Realismo Sacro",
    title: "Nossa Senhora, Pombas & Cristo",
    desc: "Fechamento completo de braço com iluminação dramática e transição contínua.",
    styleValue: "Fechamento / Grande Porte"
  },
  {
    src: "img/obra-leao-aguia.jpg",
    alt: "Tatuagem realista no ombro com leão caminhando, águia em voo e paisagem de savana",
    category: "Realismo Preto & Cinza",
    title: "Leão & Águia na Savana",
    desc: "Perspectiva atmosférica e riqueza de textura na pelagem e nas penas.",
    styleValue: "Realismo Preto & Cinza"
  },
  {
    src: "img/obra-centopeia.jpg",
    alt: "Tatuagem dark blackwork de centopeia contornando o cotovelo e antebraço",
    category: "Blackwork & Dark",
    title: "Centopeia · Fluxo Anatômico",
    desc: "Desenho orgânico de forte presença que acompanha o movimento do braço.",
    styleValue: "Dark Art / Blackwork"
  },
  {
    src: "img/tattoo-3.jpg",
    alt: "Tatuagem ornamental de coruja com pedra safira no antebraço por Bidula Art",
    category: "Ornamental & Joia",
    title: "Coruja Ornamental & Joia Safira",
    desc: "Simetria precisa, pontilhismo suave e contraste de joia azul safira.",
    styleValue: "Ornamental / Mandala"
  },
  {
    src: "img/tattoo-2.jpg",
    alt: "Fechamento floral ornamental em meio braço por Bidula Art",
    category: "Ornamental & Blackwork",
    title: "Fechamento Floral Ornamental",
    desc: "Encaixe anatômico em meio braço com elementos florais e rendados delicados.",
    styleValue: "Ornamental / Mandala"
  },
  {
    src: "img/tattoo-1.jpg",
    alt: "Mandala geométrica de precisão no braço por Bidula Art",
    category: "Ornamental & Geometria",
    title: "Mandala Geométrica de Precisão",
    desc: "Linhas limpas, simetria radial e degradê em pontilhismo fino.",
    styleValue: "Ornamental / Mandala"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initCursorGlow();
  initScrollReveal();
  initPortfolioFilter();
  initLightbox();
  initStyleQuickSelect();
  initWaitlistForm();
  initAccordion();
});

/* Header shadow on scroll */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Mobile navigation drawer */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.setAttribute("aria-hidden", String(!open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/* Subtle museum spotlight following cursor on desktop */
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener(
    "mousemove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = "1";
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          glow.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%, -50%)`;
          rafId = null;
        });
      }
    },
    { passive: true }
  );
}

/* Scroll reveal */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* Portfolio category filtering */
function initPortfolioFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".art-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "todos" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* Fullscreen museum lightbox */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const category = document.getElementById("lightboxCategory");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const requestBtn = document.getElementById("lightboxRequestBtn");

  if (!lightbox || !img) return;

  let currentIndex = 0;

  const renderSlide = (index) => {
    currentIndex = (index + ARTWORKS.length) % ARTWORKS.length;
    const item = ARTWORKS[currentIndex];
    img.src = item.src;
    img.alt = item.alt;
    category.textContent = item.category;
    title.textContent = item.title;
    desc.textContent = item.desc;
  };

  const open = (index) => {
    renderSlide(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox-index]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const idx = Number(trigger.dataset.lightboxIndex) || 0;
      open(idx);
    });
  });

  lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", close);
  });

  prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

  requestBtn?.addEventListener("click", () => {
    const styleSelect = document.getElementById("tattooStyle");
    const chosen = ARTWORKS[currentIndex]?.styleValue;
    if (styleSelect && chosen) {
      styleSelect.value = chosen;
      styleSelect.dispatchEvent(new Event("change"));
    }
    close();
    document.getElementById("lista-espera")?.scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
    if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
  });
}

/* Style cards quick-select into waitlist form */
function initStyleQuickSelect() {
  const styleSelect = document.getElementById("tattooStyle");
  if (!styleSelect) return;

  document.querySelectorAll("[data-select-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      styleSelect.value = btn.dataset.selectStyle;
      styleSelect.dispatchEvent(new Event("change"));
      document.getElementById("lista-espera")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        document.getElementById("clientName")?.focus();
      }, 450);
    });
  });
}

/* Interactive VIP Waitlist Form -> Structured WhatsApp Briefing */
function initWaitlistForm() {
  const form = document.getElementById("waitlistForm");
  const nameInput = document.getElementById("clientName");
  const styleSelect = document.getElementById("tattooStyle");
  const bodyPartSelect = document.getElementById("bodyPart");
  const sizeSelect = document.getElementById("tattooSize");
  const ideaInput = document.getElementById("projectIdea");
  const previewText = document.getElementById("previewText");
  const feedback = document.getElementById("formFeedback");

  if (!form) return;

  const updatePreview = () => {
    if (!previewText) return;
    previewText.textContent = `${styleSelect.value} · ${bodyPartSelect.value} · ${sizeSelect.value}`;
  };

  [styleSelect, bodyPartSelect, sizeSelect].forEach((el) => {
    el?.addEventListener("change", updatePreview);
  });
  updatePreview();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";

    const name = nameInput.value.trim();
    const idea = ideaInput.value.trim();

    if (!name) {
      feedback.textContent = "Informe seu nome para entrar na lista de espera.";
      nameInput.focus();
      return;
    }

    if (!idea) {
      feedback.textContent = "Conte brevemente a ideia da sua tatuagem para agilizar a avaliação.";
      ideaInput.focus();
      return;
    }

    const lines = [
      "Olá Bidula! Vim pelo seu site oficial e gostaria de entrar na *Lista de Espera* da próxima abertura de agenda.",
      "",
      `*Nome:* ${name}`,
      `*Estilo:* ${styleSelect.value}`,
      `*Local do corpo:* ${bodyPartSelect.value}`,
      `*Tamanho aproximado:* ${sizeSelect.value}`,
      `*Ideia do projeto:* ${idea}`,
      "",
      "Posso enviar minhas fotos de referência por aqui!"
    ];

    const message = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

/* FAQ & Aftercare Accordion */
function initAccordion() {
  const items = document.querySelectorAll(".accordion-item");
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");

      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}
