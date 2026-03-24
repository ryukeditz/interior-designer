gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setInitialStates() {
    if (prefersReducedMotion) {
        gsap.set([
            ".intro-screen__label",
            ".intro-screen__subtext",
            ".word-text",
            ".site-header",
            ".reveal-block",
            ".reveal-card"
        ], {
            clearProps: "all"
        });
        return;
    }

    gsap.set(".site-header", { opacity: 0 });
    gsap.set(".hero__layout", { opacity: 0, y: 30 });
    gsap.set(".main-content", { opacity: 0, y: 26 });
    gsap.set(".intro-screen__label, .intro-screen__subtext", { opacity: 0, y: 18 });
    gsap.set(".word-text", { opacity: 0, yPercent: 110 });
    gsap.set(".reveal-block, .reveal-card", { opacity: 0, y: 34 });
}

function runIntroTimeline() {
    const intro = document.getElementById("intro");
    const header = document.getElementById("navigation");

    if (prefersReducedMotion) {
        document.body.classList.remove("is-locked");
        intro.style.display = "none";
        header.classList.add("is-visible");
        gsap.set(header, { opacity: 1 });
        gsap.set(".main-content, .hero__layout, .reveal-block, .reveal-card", { opacity: 1, y: 0, clearProps: "transform" });
        return;
    }

    document.body.classList.add("is-locked");

    const timeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        },
        onComplete: () => {
            document.body.classList.remove("is-locked");
            intro.style.pointerEvents = "none";
            header.classList.add("is-visible");
        }
    });

    timeline
        .fromTo("body", { backgroundColor: "#f3efe8" }, { backgroundColor: "#f6f2ea", duration: 1.2 }, 0)
        .to(".intro-screen__label", {
            opacity: 1,
            y: 0,
            duration: 0.9
        }, 0.18)
        .to(".word-text", {
            opacity: 1,
            yPercent: 0,
            duration: 1.25,
            stagger: 0.12,
            ease: "power3.out"
        }, 0.36)
        .to(".intro-screen__wordmark", {
            scale: 1,
            duration: 1.35,
            ease: "power2.out"
        }, 0.36)
        .to(".intro-screen__subtext", {
            opacity: 1,
            y: 0,
            duration: 0.95
        }, 1.08)
        .to(".site-header", {
            opacity: 1,
            duration: 0.9
        }, 1.28)
        .to(".main-content", {
            opacity: 1,
            y: 0,
            duration: 1.15
        }, 1.38)
        .to(".hero__layout", {
            opacity: 1,
            y: 0,
            duration: 1.15
        }, 1.52)
        .to(".intro-screen", {
            opacity: 0,
            duration: 1.1,
            ease: "power2.inOut"
        }, 2.35)
        .set(".intro-screen", {
            display: "none"
        });

    return timeline;
}

function setupScrollAnimations() {
    if (prefersReducedMotion) {
        return;
    }

    gsap.utils.toArray(".reveal-block").forEach((element) => {
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true
            }
        });
    });

    gsap.utils.toArray(".reveal-card").forEach((element, index) => {
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: index % 3 === 0 ? 0 : 0.05,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true
            }
        });
    });

    gsap.to(".hero__content", {
        y: -36,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8
        }
    });

    gsap.to(".hero__meta", {
        y: -18,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8
        }
    });
}

function setupNavigation() {
    const header = document.getElementById("navigation");
    const navLinks = document.querySelectorAll(".site-nav a, .site-header__brand");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) {
                return;
            }

            const target = document.querySelector(href);

            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    const toggleHeaderState = () => {
        if (window.scrollY > 36) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    };

    toggleHeaderState();
    window.addEventListener("scroll", toggleHeaderState, { passive: true });
}

function setupForm() {
    const form = document.getElementById("requestForm");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const button = form.querySelector(".text-button");
        const originalText = button.textContent;

        button.textContent = "Request Sent";
        button.disabled = true;

        setTimeout(() => {
            form.reset();
            button.textContent = originalText;
            button.disabled = false;
        }, 1800);
    });
}

function init() {
    setInitialStates();
    runIntroTimeline();
    setupScrollAnimations();
    setupNavigation();
    setupForm();

    window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
    });
}

document.addEventListener("DOMContentLoaded", init);
window.addEventListener("load", () => ScrollTrigger.refresh());
