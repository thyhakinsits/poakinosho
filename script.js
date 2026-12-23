const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let splashDone = false;
const afterSplash = [];

const finishSplash = () => {
  if (splashDone) return;
  splashDone = true;
  document.documentElement.classList.remove("splashActive");
  document.body.classList.remove("splashActive");
  afterSplash.forEach((fn) => fn());
};

const splash = document.getElementById("splash");
if (splash && !reducedMotion) {
  document.documentElement.classList.add("splashActive");
  document.body.classList.add("splashActive");
  setTimeout(() => {
    splash.classList.add("isHidden");
    setTimeout(() => splash.remove(), 450);
    finishSplash();
  }, 1800);
} else {
  if (splash) splash.remove();
  finishSplash();
}

const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggleBtn");
const navLinks = document.querySelectorAll("header nav a");

const toggleNav = (open) => {
  if (!header || !navToggle) return;
  header.classList.toggle("navOpen", open);
  navToggle.setAttribute("aria-expanded", String(open));
};

if (navToggle) {
  navToggle.addEventListener("click", () => {
    toggleNav(!(header && header.classList.contains("navOpen")));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => toggleNav(false));
});

const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  if (!header) return;
  header.classList.toggle("isScrolled", window.scrollY > 24);
  let activeId = "home";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 160) activeId = sec.id;
  });
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      link.classList.toggle("isActive", href === `#${activeId}`);
    }
  });
}, { passive: true });

const vpFrame = document.getElementById("vpFrame");
const vpLabel = document.getElementById("vpWidthLabel");
const vpSizes = { desktop: "1440px", tablet: "768px", mobile: "375px" };
document.querySelectorAll(".vpBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.mode;
    if (!vpFrame || !mode) return;
    vpFrame.dataset.mode = mode;
    if (vpLabel) vpLabel.textContent = vpSizes[mode] || "1440px";
    document.querySelectorAll(".vpBtn").forEach((b) => {
      b.classList.toggle("isActive", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
  });
});

document.querySelectorAll(".aboutPhoto img, .previewBox > img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) img.style.display = "none";
});

const filterBtns = document.querySelectorAll(".filterBtn");
const projectCards = document.querySelectorAll(".projectCard");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.toggle("isActive", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    projectCards.forEach((card) => {
      card.classList.toggle("isHidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const projectData = {
  bites: {
    title: "Bites: Restaurant Landing Page",
    meta: "Original Build · 2026 · HTML5, CSS3",
    summary: "A responsive restaurant landing page built with semantic HTML5 and modern CSS3, showcasing dishes, menu highlights, chef profiles, and table reservations.",
    points: [
      "Editorial hero with clear dining and reservation actions",
      "Responsive menu showcase highlighting popular dishes and prices",
      "Chef profiles paired with a table booking section",
      "Deployed live on Vercel with clean source code on GitHub"
    ],
    live: "https://bites-one-sandy.vercel.app/",
    repo: "https://github.com/thyhakinsits/bites"
  },
  netflix: {
    title: "Netflix: Streaming Landing Page Rebuild",
    meta: "UI Recreation · 2026 · HTML5, CSS3",
    summary: "A streaming landing page recreation built with HTML5 and CSS3 emphasizing dark contrast, clear hierarchy, and responsive layouts.",
    points: [
      "Full width dark hero with readable overlay and email action",
      "Ranked trending showcase cards using Flexbox and Grid",
      "Membership benefits grid and accessible FAQ layout",
      "Fast static markup tuned for every screen size"
    ],
    live: "https://netfix-eta.vercel.app/",
    repo: "https://github.com/thyhakinsits/netflix"
  },
  resend: {
    title: "Resend: Email API for Developers",
    meta: "UI Recreation · 2026 · HTML5, CSS3",
    summary: "A UI recreation of Resend, the email API platform built for developers, featuring its dark layout, API code showcase, React Email support, and delivery analytics.",
    points: [
      "Clean hero layout introducing the email API for developers",
      "API code showcase highlighting transactional email sending",
      "Feature sections for React Email templates and analytics",
      "Responsive layout across desktop, tablet, and mobile screens"
    ],
    live: "https://resend-coral.vercel.app/",
    repo: "https://github.com/thyhakinsits/resend"
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const closeModal = () => {
  if (!modal) return;
  modal.hidden = true;
  document.documentElement.classList.remove("modalOpen");
  document.body.classList.remove("modalOpen");
};

document.querySelectorAll("[data-open-project]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = projectData[btn.dataset.openProject];
    if (!info || !modal) return;
    document.getElementById("modalMeta").textContent = info.meta;
    document.getElementById("modalTitle").textContent = info.title;
    document.getElementById("modalSummary").textContent = info.summary;
    document.getElementById("modalPoints").innerHTML = info.points.map((p) => `<li>${p}</li>`).join("");
    document.getElementById("modalLive").href = info.live;
    document.getElementById("modalRepo").href = info.repo;
    modal.hidden = false;
    document.documentElement.classList.add("modalOpen");
    document.body.classList.add("modalOpen");
    if (modalClose) modalClose.focus();
  });
});

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    toggleNav(false);
  }
});

const runCounters = () => {
  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const target = Number(el.dataset.countTo || 0);
    if (reducedMotion || target <= 0) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = target >= 100 ? 1100 : 700;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = String(Math.round(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};

const typingEl = document.getElementById("aboutTyping");
let typingStarted = false;
const startTyping = () => {
  if (!typingEl || typingStarted || reducedMotion) return;
  const text = typingEl.dataset.text || "";
  typingStarted = true;
  typingEl.textContent = "";
  let i = 0;
  const typeNext = () => {
    if (i <= text.length) {
      typingEl.textContent = text.slice(0, i);
      i += 1;
      setTimeout(typeNext, 75);
    }
  };
  typeNext();
};

const checkTyping = () => {
  if (!typingEl || typingStarted) return;
  const rect = typingEl.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) startTyping();
};

if (splashDone) {
  runCounters();
  checkTyping();
} else {
  afterSplash.push(runCounters, checkTyping);
}
window.addEventListener("scroll", checkTyping, { passive: true });

const copyBtn = document.getElementById("copyEmail");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("poakinosho@gmail.com");
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
  });
}
