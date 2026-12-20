/* ============================================================
   THYHAKINS Portfolio JavaScript
   Single file handling all interactive features.
   Note: Standard if checks are used instead of optional chaining
   so code formatters cannot break script syntax.
   ============================================================ */

document.documentElement.classList.add("js");

function runPortfolio() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splashCallbacks = [];
    let splashDone = false;

    const markSplashDone = () => {
        if (splashDone) return;
        splashDone = true;
        document.documentElement.classList.remove("splash-active");
        document.body.classList.remove("splash-active");
        splashCallbacks.forEach((fn) => fn());
    };

    const whenSplashDone = (fn) => {
        if (splashDone) {
            fn();
        } else {
            splashCallbacks.push(fn);
        }
    };

    // 1. Splash screen auto dismiss and scroll lock
    const splash = document.getElementById("splash");
    const hideSplash = () => {
        if (splash && !splash.classList.contains("is-hidden")) {
            splash.classList.add("is-hidden");
            window.setTimeout(() => {
                if (splash.parentNode) splash.remove();
            }, 480);
        }
        markSplashDone();
    };

    if (splash && !prefersReducedMotion) {
        document.documentElement.classList.add("splash-active");
        document.body.classList.add("splash-active");
        window.setTimeout(hideSplash, 1800);
    } else {
        if (splash) splash.remove();
        markSplashDone();
    }

    // 2. Floating navbar mobile toggle and scroll spy
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle-btn");
    const navLinks = document.querySelectorAll("header nav a");

    const setNavOpen = (isOpen) => {
        if (!header || !navToggle) return;
        header.classList.toggle("nav-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    };

    if (navToggle) {
        navToggle.addEventListener("click", () => {
            setNavOpen(!(header && header.classList.contains("nav-open")));
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("click", (e) => {
        if (header && header.classList.contains("nav-open") && !header.contains(e.target)) {
            setNavOpen(false);
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setNavOpen(false);
    });

    const sections = document.querySelectorAll("main section[id]");
    const updateHeaderOnScroll = () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 24);

        let currentId = "home";
        sections.forEach((sec) => {
            if (window.scrollY >= sec.offsetTop - 160) {
                currentId = sec.id;
            }
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href && href.startsWith("#")) {
                link.classList.toggle("is-active", href === `#${currentId}`);
            }
        });
    };
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();

    // 3. Interactive hero viewport switcher
    const vpButtons = document.querySelectorAll(".vp-btn");
    const vpFrame = document.getElementById("vp-frame");
    const vpLabel = document.getElementById("vp-width-label");
    const vpWidths = { desktop: "1440px", tablet: "768px", mobile: "375px" };

    vpButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.dataset.mode;
            if (!vpFrame || !mode) return;
            vpFrame.dataset.mode = mode;
            if (vpLabel) vpLabel.textContent = vpWidths[mode] || "1440px";
            vpButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("is-active", active);
                b.setAttribute("aria-pressed", String(active));
            });
        });
    });

    // 4. Image fallback handler for missing local screenshots or portrait
    document.querySelectorAll(".about-photo img, .preview-box > img").forEach((img) => {
        const showFallback = () => {
            img.style.display = "none";
            const fallback = img.nextElementSibling;
            if (fallback) fallback.style.display = "flex";
        };
        if (img.complete && img.naturalWidth === 0) {
            showFallback();
        } else {
            img.addEventListener("error", showFallback, { once: true });
        }
    });

    // 5. Project category filter tabs
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("is-active", active);
                b.setAttribute("aria-selected", String(active));
            });
            projectCards.forEach((card) => {
                const show = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !show);
            });
        });
    });

    // 6. Project details modal popup (close button, backdrop click, Escape key)
    const projectData = {
        bites: {
            title: "Bites: Restaurant Landing Page",
            meta: "Original Build · 2026 · HTML5, CSS3",
            summary: "A responsive restaurant landing page built purely with semantic HTML5 and modern CSS3, showcasing popular dishes, menu highlights, chef profiles, and table reservations.",
            points: [
                "Editorial hero with clear dining and reservation actions",
                "Responsive menu showcase highlighting popular dishes and prices",
                "Chef profiles paired with a table booking section",
                "Deployed live on Vercel with clean source code on GitHub",
            ],
            live: "https://bites-one-sandy.vercel.app/",
            repo: "https://github.com/thyhakinsits/bites",
        },
        netflix: {
            title: "Netflix: Streaming UI Recreation",
            meta: "UI Recreation · 2026 · HTML5, CSS3",
            summary: "A focused UI recreation emphasizing dark contrast, clear hierarchy, and responsive layout patterns built purely with HTML5 and CSS3.",
            points: [
                "Full width dark hero with readable overlay and email call to action",
                "Ranked trending showcase cards arranged with Flexbox and Grid",
                "Membership benefits grid and accessible FAQ layout",
                "Fast loading static markup tuned for every screen size",
            ],
            live: "https://netfix-eta.vercel.app/",
            repo: "https://github.com/thyhakinsits/netflix",
        },
        resend: {
            title: "Resend: Email API for Developers",
            meta: "UI Recreation · 2026 · HTML5, CSS3",
            summary: "A UI recreation of Resend, the email API platform built for developers to send transactional and marketing emails using clean APIs, React Email templates, webhooks, and analytics.",
            points: [
                "Clean hero layout introducing the email API for developers",
                "API code showcase highlighting transactional email sending",
                "Feature sections for React Email templates, webhooks, and analytics",
                "Responsive display across desktop, tablet, and mobile viewports",
            ],
            live: "https://resend-coral.vercel.app/",
            repo: "https://github.com/thyhakinsits/resend",
        },
    };

    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalMeta = document.getElementById("modal-meta");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalPoints = document.getElementById("modal-points");
    const modalLive = document.getElementById("modal-live");
    const modalRepo = document.getElementById("modal-repo");

    const closeModal = () => {
        if (!modal) return;
        modal.hidden = true;
        document.body.classList.remove("modal-open");
    };

    const openModal = (id) => {
        const info = projectData[id];
        if (!info || !modal) return;
        if (modalMeta) modalMeta.textContent = info.meta;
        if (modalTitle) modalTitle.textContent = info.title;
        if (modalSummary) modalSummary.textContent = info.summary;
        if (modalPoints) {
            modalPoints.innerHTML = info.points.map((item) => `<li>${item}</li>`).join("");
        }
        if (modalLive) modalLive.href = info.live;
        if (modalRepo) modalRepo.href = info.repo;
        modal.hidden = false;
        document.body.classList.add("modal-open");
        if (modalClose) modalClose.focus();
    };

    document.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => openModal(btn.dataset.openProject));
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });

    // 7. Pointer glow effect on service cards
    document.querySelectorAll(".service-card").forEach((card) => {
        card.addEventListener("pointermove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
    });

    // 8. Scroll fade in animation for reveal sections and cards
    const revealItems = document.querySelectorAll(".reveal");
    const showVisibleReveals = () => {
        revealItems.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight + 40 && rect.bottom > -40) {
                el.classList.add("is-visible");
            }
        });
    };

    if ("IntersectionObserver" in window && revealItems.length) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
        );
        revealItems.forEach((el) => revealObserver.observe(el));
        whenSplashDone(showVisibleReveals);
        window.addEventListener("scroll", showVisibleReveals, { passive: true });
    } else {
        revealItems.forEach((el) => el.classList.add("is-visible"));
    }

    // 9. Continuous looping count up animation for hero stats
    const countEls = document.querySelectorAll("[data-count-to]");
    const runCountCycle = (el) => {
        const target = Number(el.dataset.countTo || 0);
        if (prefersReducedMotion) {
            el.textContent = String(target);
            return;
        }

        const duration = target >= 100 ? 1200 : 750;
        const pauseMs = 1600;
        const startTime = performance.now();

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(eased * target));
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = String(target);
                window.setTimeout(() => runCountCycle(el), pauseMs);
            }
        };
        requestAnimationFrame(step);
    };

    whenSplashDone(() => {
        countEls.forEach((el) => runCountCycle(el));
    });

    // 10. Typewriter animation for name inside About Me
    const aboutTyping = document.getElementById("about-typing");
    if (aboutTyping && !prefersReducedMotion) {
        const fullName = aboutTyping.dataset.text || aboutTyping.textContent || "";
        let started = false;

        const startTyping = () => {
            if (started) return;
            started = true;
            aboutTyping.textContent = "";
            let idx = 0;
            const tick = () => {
                if (idx <= fullName.length) {
                    aboutTyping.textContent = fullName.slice(0, idx);
                    idx += 1;
                    window.setTimeout(tick, 75);
                }
            };
            tick();
        };

        whenSplashDone(() => {
            if ("IntersectionObserver" in window) {
                const typeObserver = new IntersectionObserver(
                    (entries) => {
                        if (entries[0] && entries[0].isIntersecting) {
                            startTyping();
                            typeObserver.disconnect();
                        }
                    }, { threshold: 0.15 }
                );
                typeObserver.observe(aboutTyping);
            } else {
                startTyping();
            }
        });
    }

    // 11. Copy email address button
    const copyBtn = document.getElementById("copy-email");
    if (copyBtn) {
        copyBtn.addEventListener("click", async() => {
            try {
                await navigator.clipboard.writeText("poakinosho@gmail.com");
                copyBtn.textContent = "Copied!";
            } catch {
                copyBtn.textContent = "Copy failed";
            }
            window.setTimeout(() => {
                copyBtn.textContent = "Copy";
            }, 2000);
        });
    }

    // 12. Contact form submission using Web3Forms
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (form) {
        form.addEventListener("submit", async(e) => {
            e.preventDefault();
            if (!statusEl || !submitBtn) return;

            const formData = new FormData(form);
            const senderName = String(formData.get("name") || "").trim();
            const payload = {
                access_key: formData.get("access_key"),
                name: senderName,
                email: String(formData.get("email") || "").trim(),
                message: String(formData.get("message") || "").trim(),
                subject: `Portfolio inquiry from ${senderName}`,
            };

            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
            statusEl.className = "form-status";

            try {
                const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(payload),
                });
                const data = await res.json();
                if (!res.ok || !data.success) {
                    throw new Error(data.message || "Could not send message.");
                }
                statusEl.textContent = "Message sent! Thanks for reaching out, I will reply soon.";
                statusEl.className = "form-status is-success";
                form.reset();
            } catch {
                statusEl.textContent =
                    "Could not send right now. Please email poakinosho@gmail.com directly.";
                statusEl.className = "form-status is-error";
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message →";
            }
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runPortfolio);
} else {
    runPortfolio();
}