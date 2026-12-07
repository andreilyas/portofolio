const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");
const navigationLinks = document.querySelectorAll(".nav-link");
const capabilityTabs = document.querySelectorAll(".capability-tab");
const capabilityPanels = document.querySelectorAll(".capability-panel");
const showcaseTabs = document.querySelectorAll(".showcase-tab");
const showcaseTabList = document.querySelector(".showcase-tabs");
const showcaseGrid = document.querySelector(".showcase-grid");
const showcaseFilterLinks = document.querySelectorAll("[data-showcase-filter]");
const showcaseItems = document.querySelectorAll(".showcase-item");
const showcaseEmptyState = document.querySelector("#showcase-empty");
const heroVisual = document.querySelector(".hero-visual");
const heroArt = document.querySelector(".hero-art");
const spotlightTargets = document.querySelectorAll(".project-card, .capability-panel");
const magneticControls = document.querySelectorAll("[data-magnetic]");
const showcaseFilterTimeouts = new WeakMap();
const showcaseFlipTimeouts = new WeakMap();
const showcaseAnimationVersions = new WeakMap();
const capabilityPanelTimeouts = new WeakMap();
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const contactEmailLink = document.querySelector("#contact-email-link");
const guestbookForm = document.querySelector("#guestbook-form");
const guestbookStatus = document.querySelector("#guestbook-status");
const guestbookAvatarInput = document.querySelector("#guestbook-avatar");
const guestbookAvatarPreview = document.querySelector("#guestbook-avatar-preview");
const guestbookAvatarPlaceholder = document.querySelector("#guestbook-avatar-placeholder");
const guestbookComments = document.querySelector("#guestbook-comments");
const experienceCards = document.querySelectorAll(".experience-card");
const lightbox = document.querySelector("#experience-lightbox");
const lightboxContent = document.querySelector(".lightbox-content");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");
const scrollProgressBar = document.querySelector("#scroll-progress-bar");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerMotionQuery = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);
const themeStorageKey = "andre-ilyas-theme";
const themeMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;

const guestbookStorageKey = "andre-ilyas-guestbook";
const defaultGuestbookComments = [
    {
        name: "Andre",
        message: "Selamat datang di ruang kecil ini. Tinggalkan pesan dan mari saling terhubung.",
        avatar: "",
        createdAt: "2026-10-20T00:00:00.000Z"
    },
];

let scrollProgressFrame = 0;
let showcaseFilterGeneration = 0;

const updateScrollProgress = () => {
    const scrollableHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    scrollProgressBar?.style.setProperty(
        "--scroll-progress",
        `${Math.min(1, Math.max(0, progress))}`
    );
};

const updateHeroParallax = () => {
    const parallaxOffset = finePointerMotionQuery.matches
        ? Math.min(20, Math.max(0, window.scrollY * 0.045))
        : 0;

    heroVisual?.style.setProperty("--hero-parallax-y", `${parallaxOffset}px`);
};

window.addEventListener(
    "scroll",
    () => {
        if (scrollProgressFrame) {
            return;
        }

        scrollProgressFrame = window.requestAnimationFrame(() => {
            updateScrollProgress();
            updateHeroParallax();
            scrollProgressFrame = 0;
        });
    },
    { passive: true }
);
window.addEventListener(
    "resize",
    () => {
        updateScrollProgress();
        updateHeroParallax();
    },
    { passive: true }
);
updateScrollProgress();
updateHeroParallax();

if (!reducedMotionQuery.matches) {
    document.body.classList.add("hero-entrance-ready");
}

if (!reducedMotionQuery.matches && "IntersectionObserver" in window) {
    document.body.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            rootMargin: "0px 0px -6% 0px",
            threshold: 0.12
        }
    );
    const revealTargets = document.querySelectorAll(
        ".section-heading, .capability-matrix, .about-intro, .about-portrait, .about-bio, " +
        ".credential-card, .tech-card, .project-card, .achievement-card, " +
        ".experience-card, .contact-form, .social-links-card, .guestbook-panel"
    );

    const revealStaggerCounts = new Map();

    revealTargets.forEach((element) => {
        const group = element.closest("[data-nav-section]") || document.body;
        const staggerIndex = revealStaggerCounts.get(group) || 0;

        revealStaggerCounts.set(group, staggerIndex + 1);
        element.classList.add("reveal-on-scroll");
        element.style.setProperty("--reveal-delay", `${staggerIndex * 70}ms`);
        revealObserver.observe(element);
    });
}

const spotlightFrames = new WeakMap();
const spotlightPositions = new WeakMap();

spotlightTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = target.getBoundingClientRect();
        const position = {
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top
        };
        const pendingFrame = spotlightFrames.get(target);

        target.classList.add("has-pointer");
        spotlightPositions.set(target, position);
        if (pendingFrame) {
            return;
        }
        spotlightFrames.set(target, window.requestAnimationFrame(() => {
            const latestPosition = spotlightPositions.get(target);
            if (latestPosition) {
                target.style.setProperty("--spotlight-x", `${latestPosition.x}px`);
                target.style.setProperty("--spotlight-y", `${latestPosition.y}px`);
            }
            spotlightFrames.delete(target);
        }));
    });

    target.addEventListener("pointerleave", () => target.classList.remove("has-pointer"));
});

const magneticStates = [];
let resetHeroTilt = () => {};

magneticControls.forEach((control) => {
    const content = control.querySelector(".magnetic-content");
    const state = {
        control,
        content,
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
        frame: 0
    };

    magneticStates.push(state);

    const animateMagnet = () => {
        state.currentX += (state.targetX - state.currentX) * 0.22;
        state.currentY += (state.targetY - state.currentY) * 0.22;
        control.style.setProperty("--magnetic-x", `${state.currentX.toFixed(2)}px`);
        control.style.setProperty("--magnetic-y", `${state.currentY.toFixed(2)}px`);
        content?.style.setProperty("--magnetic-inner-x", `${(state.currentX * 0.55).toFixed(2)}px`);
        content?.style.setProperty("--magnetic-inner-y", `${(state.currentY * 0.55).toFixed(2)}px`);

        if (
            Math.abs(state.targetX - state.currentX) > 0.05 ||
            Math.abs(state.targetY - state.currentY) > 0.05
        ) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        } else {
            state.currentX = state.targetX;
            state.currentY = state.targetY;
            state.frame = 0;
        }
    };

    const moveMagnet = (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = control.getBoundingClientRect();
        state.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 3.2;
        state.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 3.2;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        }
    };

    const resetMagnet = () => {
        state.targetX = 0;
        state.targetY = 0;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        }
    };

    control.addEventListener("pointermove", moveMagnet);
    control.addEventListener("pointerleave", resetMagnet);
});

const resetPointerMotion = () => {
    if (finePointerMotionQuery.matches) {
        return;
    }

    magneticStates.forEach((state) => {
        state.targetX = 0;
        state.targetY = 0;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(() => {
                state.currentX = 0;
                state.currentY = 0;
                state.control.style.setProperty("--magnetic-x", "0px");
                state.control.style.setProperty("--magnetic-y", "0px");
                state.content?.style.setProperty("--magnetic-inner-x", "0px");
                state.content?.style.setProperty("--magnetic-inner-y", "0px");
                state.frame = 0;
            });
        }
    });
    resetHeroTilt();
    heroVisual?.style.setProperty("--hero-parallax-y", "0px");
    spotlightTargets.forEach((target) => target.classList.remove("has-pointer"));
};

finePointerMotionQuery.addEventListener("change", resetPointerMotion);

if (heroArt) {
    const tilt = { x: 0, y: 0, targetX: 0, targetY: 0, frame: 0 };

    const animateTilt = () => {
        tilt.x += (tilt.targetX - tilt.x) * 0.16;
        tilt.y += (tilt.targetY - tilt.y) * 0.16;
        heroArt.style.setProperty("--tilt-x", `${tilt.x.toFixed(2)}deg`);
        heroArt.style.setProperty("--tilt-y", `${tilt.y.toFixed(2)}deg`);

        if (
            Math.abs(tilt.targetX - tilt.x) > 0.03 ||
            Math.abs(tilt.targetY - tilt.y) > 0.03
        ) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        } else {
            tilt.x = tilt.targetX;
            tilt.y = tilt.targetY;
            tilt.frame = 0;
        }
    };

    resetHeroTilt = () => {
        tilt.targetX = 0;
        tilt.targetY = 0;
        if (!tilt.frame) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        }
    };

    heroArt.addEventListener("pointermove", (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = heroArt.getBoundingClientRect();
        const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const vertical = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

        tilt.targetX = vertical * -5;
        tilt.targetY = horizontal * 5;
        if (!tilt.frame) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        }
    });

    heroArt.addEventListener("pointerleave", () => {
        resetHeroTilt();
    });
}

const setTheme = (theme, persist = false) => {
    const activeTheme = theme === "light" ? "light" : "dark";
    const isLightTheme = activeTheme === "light";

    root.dataset.theme = activeTheme;
    themeToggle?.setAttribute("aria-label", `Aktifkan tema ${isLightTheme ? "gelap" : "terang"}`);
    themeToggle?.setAttribute("title", `Beralih ke tema ${isLightTheme ? "gelap" : "terang"}`);
    themeToggle?.setAttribute("aria-pressed", String(isLightTheme));
    themeMeta?.setAttribute("content", isLightTheme ? "#FAF8F5" : "#111214");

    if (persist) {
        try {
            window.localStorage.setItem(themeStorageKey, activeTheme);
        } catch (error) {
            console.warn("Preferensi tema tidak dapat disimpan:", error);
        }
    }
};

let initialTheme = root.dataset.theme === "light" ? "light" : "dark";

try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    if (savedTheme === "dark" || savedTheme === "light") {
        initialTheme = savedTheme;
    }
} catch (error) {
    console.warn("Preferensi tema tidak dapat dibaca:", error);
}

setTheme(initialTheme);

themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

const closeNavigation = () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
};

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") !== "true";

    navigation.classList.toggle("open", isExpanded);
    menuToggle.setAttribute("aria-expanded", String(isExpanded));
    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Tutup navigasi" : "Buka navigasi"
    );
});

navigationLinks.forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeNavigation();
    }
});

const closeLightbox = () => {
    if (!(lightbox instanceof HTMLElement) || lightbox.hidden) {
        return;
    }

    lightbox.hidden = true;
    document.body.style.overflow = "";
};

const openLightbox = (image) => {
    if (
        !(lightbox instanceof HTMLElement) ||
        !(lightboxImage instanceof HTMLImageElement)
    ) {
        return;
    }

    lightboxImage.width = image.naturalWidth || Number(image.getAttribute("width"));
    lightboxImage.height = image.naturalHeight || Number(image.getAttribute("height"));
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
};

experienceCards.forEach((card) => {
    const image = card.querySelector(".experience-image-wrap img");

    if (!(image instanceof HTMLImageElement)) {
        return;
    }

    card.addEventListener("click", (event) => {
        event.preventDefault();
        openLightbox(image);
    });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target === lightboxContent) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

const sections = document.querySelectorAll("[data-nav-section]");
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navigationLinks.forEach((link) => {
                const isCurrent = link.hash === `#${entry.target.id}`;

                link.classList.toggle("active", isCurrent);
                if (isCurrent) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach((section) => sectionObserver.observe(section));

const selectCapabilityTab = (selectedTab, moveFocus = false) => {
    const previousTab = [...capabilityTabs].find(
        (tab) => tab.getAttribute("aria-selected") === "true"
    );
    const selectedPanel = document.getElementById(selectedTab.getAttribute("aria-controls"));
    const shouldAnimate =
        previousTab !== selectedTab &&
        !reducedMotionQuery.matches &&
        selectedPanel instanceof HTMLElement;

    capabilityTabs.forEach((tab) => {
        const isSelected = tab === selectedTab;

        tab.classList.toggle("active", isSelected);
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
    });

    capabilityPanels.forEach((panel) => {
        const isSelected = panel === selectedPanel;
        const pendingTimeout = capabilityPanelTimeouts.get(panel);

        if (pendingTimeout !== undefined) {
            window.clearTimeout(pendingTimeout);
            capabilityPanelTimeouts.delete(panel);
        }

        if (isSelected) {
            panel.hidden = false;
            panel.inert = false;
            panel.removeAttribute("aria-hidden");

            if (shouldAnimate) {
                panel.classList.add("is-entering");
                window.requestAnimationFrame(() => panel.classList.remove("is-entering"));
            } else {
                panel.classList.remove("is-entering");
            }
            return;
        }

        panel.inert = true;
        panel.setAttribute("aria-hidden", "true");

        if (!panel.hidden && shouldAnimate) {
            const timeout = window.setTimeout(() => {
                if (panel.getAttribute("aria-hidden") === "true") {
                    panel.hidden = true;
                    panel.classList.remove("is-entering");
                }
                capabilityPanelTimeouts.delete(panel);
            }, 240);
            capabilityPanelTimeouts.set(panel, timeout);
        } else {
            panel.hidden = true;
        }
    });

    if (moveFocus) {
        selectedTab.focus();
    }
};

capabilityTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCapabilityTab(tab));
    tab.addEventListener("keydown", (event) => {
        let nextIndex = index;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % capabilityTabs.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + capabilityTabs.length) % capabilityTabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = capabilityTabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        selectCapabilityTab(capabilityTabs[nextIndex], true);
    });
});

const initialCapabilityTab = [...capabilityTabs].find(
    (tab) => tab.getAttribute("aria-selected") === "true"
);
if (initialCapabilityTab) {
    selectCapabilityTab(initialCapabilityTab);
}

const updateShowcaseIndicator = (selectedTab) => {
    if (!showcaseTabList || !selectedTab) {
        return;
    }

    const tabListBounds = showcaseTabList.getBoundingClientRect();
    const tabBounds = selectedTab.getBoundingClientRect();
    const tabListStyle = getComputedStyle(showcaseTabList);
    const borderLeft = Number.parseFloat(tabListStyle.borderLeftWidth) || 0;
    const borderRight = Number.parseFloat(tabListStyle.borderRightWidth) || 0;
    const borderTop = Number.parseFloat(tabListStyle.borderTopWidth) || 0;
    const borderBottom = Number.parseFloat(tabListStyle.borderBottomWidth) || 0;
    const paddingLeft = Number.parseFloat(tabListStyle.paddingLeft) || 0;
    const paddingRight = Number.parseFloat(tabListStyle.paddingRight) || 0;
    const paddingTop = Number.parseFloat(tabListStyle.paddingTop) || 0;
    const paddingBottom = Number.parseFloat(tabListStyle.paddingBottom) || 0;
    const indicatorBaseWidth =
        tabListBounds.width - borderLeft - borderRight - paddingLeft - paddingRight;
    const indicatorBaseHeight =
        tabListBounds.height - borderTop - borderBottom - paddingTop - paddingBottom;

    showcaseTabList.style.setProperty(
        "--filter-indicator-x",
        `${tabBounds.left - tabListBounds.left - borderLeft - paddingLeft}px`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-y",
        `${tabBounds.top - tabListBounds.top - borderTop - paddingTop}px`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-scale-x",
        `${tabBounds.width / indicatorBaseWidth}`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-scale-y",
        `${tabBounds.height / indicatorBaseHeight}`
    );
};

const animateShowcaseFlip = (previousPositions, filterVersion) => {
    const movedItems = [...showcaseItems].filter((item) => {
        const previous = previousPositions.get(item);
        return previous && !item.hidden;
    });

    movedItems.forEach((item) => {
        const previous = previousPositions.get(item);
        const current = item.getBoundingClientRect();
        const offsetX = previous.left - current.left;
        const offsetY = previous.top - current.top;

        item.style.setProperty("--flip-x", `${offsetX}px`);
        item.style.setProperty("--flip-y", `${offsetY}px`);
        item.classList.add("is-flipping");
    });

    showcaseGrid?.getBoundingClientRect();
    window.requestAnimationFrame(() => {
        if (filterVersion !== showcaseFilterGeneration) {
            return;
        }

        movedItems.forEach((item) => {
            item.style.setProperty("--flip-x", "0px");
            item.style.setProperty("--flip-y", "0px");

            const pendingTimeout = showcaseFlipTimeouts.get(item);
            if (pendingTimeout !== undefined) {
                window.clearTimeout(pendingTimeout);
            }
            showcaseFlipTimeouts.set(
                item,
                window.setTimeout(() => {
                    if (filterVersion === showcaseFilterGeneration) {
                        item.classList.remove("is-flipping");
                        item.style.removeProperty("--flip-x");
                        item.style.removeProperty("--flip-y");
                    }
                    showcaseFlipTimeouts.delete(item);
                }, 300)
            );
        });
    });
};

const applyShowcaseFilter = (selectedTab, animate = true) => {
    if (!selectedTab?.dataset.filter) {
        return;
    }

    const selectedFilter = selectedTab.dataset.filter;
    const shouldAnimate =
        animate &&
        !reducedMotionQuery.matches &&
        selectedTab.getAttribute("aria-pressed") !== "true";
    const filterVersion = ++showcaseFilterGeneration;
    const matchingShowcaseItems = [...showcaseItems].filter(
        (item) => item.dataset.showcaseCategory === selectedFilter
    );
    const layoutBeforeRemoval = new Map();
    let matchingItems = 0;

    showcaseTabs.forEach((tab) => {
        const isSelected = tab === selectedTab;

        tab.classList.toggle("active", isSelected);
        tab.setAttribute("aria-pressed", String(isSelected));
    });
    showcaseGrid?.classList.toggle("has-filtered", shouldAnimate);
    showcaseGrid?.classList.toggle("experience-active", selectedFilter === "experience");
    updateShowcaseIndicator(selectedTab);

    showcaseItems.forEach((item) => {
        const matchesFilter = item.dataset.showcaseCategory === selectedFilter;
        const pendingTimeout = showcaseFilterTimeouts.get(item);
        const pendingFlipTimeout = showcaseFlipTimeouts.get(item);
        const transitionVersion = (showcaseAnimationVersions.get(item) || 0) + 1;

        showcaseAnimationVersions.set(item, transitionVersion);

        if (pendingTimeout !== undefined) {
            window.clearTimeout(pendingTimeout);
            showcaseFilterTimeouts.delete(item);
        }
        if (pendingFlipTimeout !== undefined) {
            window.clearTimeout(pendingFlipTimeout);
            showcaseFlipTimeouts.delete(item);
        }
        item.classList.remove("is-flipping");
        item.style.removeProperty("--flip-x");
        item.style.removeProperty("--flip-y");
        item.style.removeProperty("--filter-stagger");

        if (matchesFilter) {
            matchingItems += 1;
            const wasHidden = item.hidden;

            item.hidden = false;
            item.inert = false;
            item.removeAttribute("aria-hidden");
            item.classList.remove("is-filtering-out");
            if (shouldAnimate) {
                item.classList.add("is-visible");
            }

            if (shouldAnimate && wasHidden) {
                item.style.setProperty(
                    "--filter-stagger",
                    `${(matchingItems - 1) * 18}ms`
                );
                item.classList.add("is-filtering-in");
                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                        if (
                            showcaseAnimationVersions.get(item) === transitionVersion &&
                            !item.hidden &&
                            item.classList.contains("is-filtering-in")
                        ) {
                            item.classList.remove("is-filtering-in");
                        }
                    });
                });
            } else {
                item.classList.remove("is-filtering-in");
            }

            return;
        }

        item.inert = true;
        item.setAttribute("aria-hidden", "true");
        item.classList.remove("is-filtering-in");

        if (item.hidden) {
            item.classList.remove("is-filtering-out");
            return;
        }

        if (!shouldAnimate) {
            item.hidden = true;
            item.classList.remove("is-filtering-out");
            return;
        }

        item.classList.add("is-filtering-out");

        const timeout = window.setTimeout(() => {
            if (
                showcaseAnimationVersions.get(item) === transitionVersion &&
                item.classList.contains("is-filtering-out")
            ) {
                item.hidden = true;
                item.classList.remove("is-filtering-out");

                const hasPendingExits = [...showcaseItems].some(
                    (candidate) =>
                        candidate.dataset.showcaseCategory !== selectedFilter &&
                        !candidate.hidden
                );
                if (!hasPendingExits) {
                    animateShowcaseFlip(layoutBeforeRemoval, filterVersion);
                }
            }
            showcaseFilterTimeouts.delete(item);
        }, 220);
        showcaseFilterTimeouts.set(item, timeout);
    });

    if (shouldAnimate) {
        matchingShowcaseItems.forEach((item) => {
            layoutBeforeRemoval.set(item, item.getBoundingClientRect());
        });
        if (![...showcaseItems].some(
            (item) =>
                item.dataset.showcaseCategory !== selectedFilter &&
                !item.hidden &&
                item.classList.contains("is-filtering-out")
        )) {
            animateShowcaseFlip(layoutBeforeRemoval, filterVersion);
        }
    }

    showcaseEmptyState.hidden = matchingItems > 0;
};

showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyShowcaseFilter(tab));
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") {
        return;
    }

    const selectedTab = [...showcaseTabs].find((tab) => tab.getAttribute("aria-pressed") === "true");
    applyShowcaseFilter(selectedTab, false);
});

window.addEventListener("resize", () => {
    const selectedTab = [...showcaseTabs].find((tab) => tab.getAttribute("aria-pressed") === "true");
    updateShowcaseIndicator(selectedTab);
});

showcaseFilterLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const targetTab = [...showcaseTabs].find(
            (tab) => tab.dataset.filter === link.dataset.showcaseFilter
        );

        targetTab?.click();
    });
});

const initialShowcaseTab = [...showcaseTabs].find((tab) => tab.dataset.filter === "projects");
applyShowcaseFilter(initialShowcaseTab, false);

const setFormStatus = (element, message, type = "") => {
    element.textContent = message;
    element.classList.toggle("is-success", type === "success");
    element.classList.toggle("is-error", type === "error");
};

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();

    if (!name || !email || !message) {
        setFormStatus(contactStatus, "Lengkapi nama, email, dan pesan sebelum mengirim.", "error");
        return;
    }

    const recipient = contactEmailLink.getAttribute("href").replace(/^mailto:/, "");
    const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setFormStatus(
        contactStatus,
        `Periksa aplikasi email Anda untuk meninjau dan mengirim pesan. Jika tidak terbuka, kirim langsung ke ${recipient}.`
    );
});

const getGuestbookComments = () => {
    const storedComments = window.localStorage.getItem(guestbookStorageKey);

    if (!storedComments) {
        return defaultGuestbookComments;
    }

    try {
        const parsedComments = JSON.parse(storedComments);
        if (!Array.isArray(parsedComments)) {
            return defaultGuestbookComments;
        }

        const comments = parsedComments.filter(
            (comment) => String(comment?.name || "").trim().toLowerCase() !== "you"
        );

        if (comments.length !== parsedComments.length) {
            saveGuestbookComments(comments);
        }

        return comments;
    } catch (error) {
        console.warn("Data guestbook tidak dapat dibaca:", error);
        return defaultGuestbookComments;
    }
};

const saveGuestbookComments = (comments) => {
    try {
        window.localStorage.setItem(guestbookStorageKey, JSON.stringify(comments));
    } catch (error) {
        console.warn("Data guestbook tidak dapat disimpan:", error);
    }
};

const createCommentElement = ({ name, message, avatar, createdAt }) => {
    const article = document.createElement("article");
    article.className = "guestbook-comment";

        const avatarElement = document.createElement("span");
        avatarElement.className = "comment-avatar";

        if (avatar) {
            const image = document.createElement("img");
            image.src = avatar;
            image.alt = `Avatar ${name}`;
            avatarElement.append(image);
        } else {
            avatarElement.textContent = name.slice(0, 1).toUpperCase();
        }

        const content = document.createElement("div");
        const meta = document.createElement("div");
        meta.className = "comment-meta";

        const author = document.createElement("strong");
        author.textContent = name;

        const date = document.createElement("time");
        date.dateTime = createdAt;
        date.textContent = new Intl.DateTimeFormat("id-ID", {
            day: "numeric",
            month: "short"
        }).format(new Date(createdAt));

        const body = document.createElement("p");
        body.className = "comment-body";
        body.textContent = message;

        meta.append(author, date);
        content.append(meta, body);
        article.append(avatarElement, content);

    return article;
};

const renderGuestbookComments = () => {
    const comments = getGuestbookComments();
    guestbookComments.replaceChildren();

    if (comments.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.className = "guestbook-empty";
        emptyState.textContent = "Belum ada pesan. Jadilah yang pertama meninggalkan catatan.";
        guestbookComments.append(emptyState);
        return;
    }

    comments.forEach((comment) => {
        guestbookComments.append(createCommentElement(comment));
    });
};

guestbookAvatarInput.addEventListener("change", () => {
    const [file] = guestbookAvatarInput.files;

    if (!file) {
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
        setFormStatus(guestbookStatus, "Gunakan JPG, PNG, atau WebP dengan ukuran maksimal 2 MB.", "error");
        guestbookAvatarInput.value = "";
        return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
        guestbookAvatarPreview.src = reader.result;
        guestbookAvatarPreview.hidden = false;
        guestbookAvatarPlaceholder.hidden = true;
        setFormStatus(guestbookStatus, "");
    });
    reader.addEventListener("error", () => {
        setFormStatus(guestbookStatus, "Foto profil tidak dapat dibaca.", "error");
    });
    reader.readAsDataURL(file);
});

guestbookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(guestbookForm);
    const name = String(formData.get("name")).trim();
    const message = String(formData.get("message")).trim();

    if (!name || !message) {
        setFormStatus(guestbookStatus, "Nama dan pesan wajib diisi.", "error");
        return;
    }

    const comments = getGuestbookComments();
    comments.unshift({
        name,
        message,
        avatar: guestbookAvatarPreview.hidden ? "" : guestbookAvatarPreview.src,
        createdAt: new Date().toISOString()
    });

    saveGuestbookComments(comments.slice(0, 20));
    renderGuestbookComments();
    guestbookForm.reset();
    guestbookAvatarPreview.hidden = true;
    guestbookAvatarPreview.removeAttribute("src");
    guestbookAvatarPlaceholder.hidden = false;
    setFormStatus(guestbookStatus, "Pesan berhasil ditambahkan ke guestbook.", "success");
});

renderGuestbookComments();
