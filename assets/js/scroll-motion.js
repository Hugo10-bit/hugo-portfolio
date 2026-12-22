/* ==========================================================================
   Minimal Goods Inspired Scroll Choreography
   Uses Lenis smooth inertial scrolling + GSAP ScrollTrigger scrubbed parallax
   and staggered editorial reveals, while respecting prefers-reduced-motion,
   modal scroll locking, and Light/Dark theme contrast.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lenis = null;
  let rafId = null;
  let motionCtx = null;

  function isDesktopPointer() {
    return window.matchMedia && window.matchMedia("(min-width: 721px) and (pointer: fine)").matches;
  }

  function initLenis() {
    if (prefersReduced || !window.Lenis || lenis) return;
    if (!isDesktopPointer()) return;

    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6
    });

    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }

    function raf(time) {
      if (lenis) lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);
  }

  function pauseScrollMotion(paused) {
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }

  function setupScrollAnimations() {
    if (prefersReduced || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (motionCtx) {
      motionCtx.revert();
      motionCtx = null;
    }

    motionCtx = gsap.context(() => {
      const desktop = isDesktopPointer();

      /* 1. Hero subtle scrubbed depth as you scroll away (Minimal Goods header glide) */
      const pageHeader = document.querySelector(".page-header");
      if (pageHeader && desktop) {
        gsap.to(pageHeader, {
          y: -18,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: pageHeader,
            start: "top 72px",
            end: "bottom top",
            scrub: 0.8
          }
        });
      }

      /* 2. Profile portrait frame subtle parallax glide on About page */
      const profilePhoto = document.querySelector(".profile-photo");
      const profileWrap = document.querySelector(".profile-photo-wrap");
      if (profilePhoto && profileWrap && desktop) {
        gsap.fromTo(
          profilePhoto,
          { scale: 1.07, yPercent: -3 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: profileWrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          }
        );
      }

      /* 3. Section & category rule headings editorial reveal */
      gsap.utils.toArray(".section-heading, .category-heading").forEach((heading) => {
        gsap.from(heading, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            once: true
          }
        });
      });

      /* 4. News table chronological rows gentle staggered glide */
      const newsRows = gsap.utils.toArray(".news-table tr");
      if (newsRows.length) {
        gsap.from(newsRows, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".news-table",
            start: "top 88%",
            once: true
          }
        });
      }

      /* 5. Selected Projects horizontal rows + internal scrubbed image parallax */
      gsap.utils.toArray(".selected-item").forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true
          }
        });

        const img = item.querySelector(".selected-preview-img");
        if (img && desktop) {
          gsap.fromTo(
            img,
            { scale: 1.1, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
              }
            }
          );
        }
      });

      /* 6. Minimal Goods signature multi-speed column parallax on Projects Grid (desktop) */
      const workCards = gsap.utils.toArray(".projects-grid-work .project-card");
      workCards.forEach((card, idx) => {
        const img = card.querySelector(".project-preview-img");
        if (img && desktop) {
          gsap.fromTo(
            img,
            { scale: 1.1, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
              }
            }
          );
        }

        if (desktop) {
          const offset = idx % 2 === 0 ? 14 : 30;
          gsap.fromTo(
            card,
            { y: offset },
            {
              y: -offset,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: idx % 2 === 0 ? 1 : 1.5
              }
            }
          );
        } else {
          gsap.from(card, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true
            }
          });
        }
      });

      /* 7. Fun 3-column staggered parallax (3 speeds like Minimal Goods 3n+1 / 3n+2 / 3n+3) */
      const funCards = gsap.utils.toArray(".projects-grid-fun .project-card");
      funCards.forEach((card, idx) => {
        if (desktop) {
          const col = idx % 3;
          const dist = col === 0 ? 12 : col === 1 ? 26 : 40;
          const scrubVal = col === 0 ? 1 : col === 1 ? 1.6 : 1.3;
          gsap.fromTo(
            card,
            { y: dist },
            {
              y: -dist,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: scrubVal
              }
            }
          );
        } else {
          gsap.from(card, {
            y: 18,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true
            }
          });
        }
      });

      /* 8. Repository cards & CV blocks clean entrance */
      gsap.utils.toArray(".repo-card, .cv-block").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true
          }
        });
      });
    });

    ScrollTrigger.refresh();
  }

  function refreshScrollMotion() {
    if (prefersReduced) return;
    window.requestAnimationFrame(() => {
      setupScrollAnimations();
    });
  }

  window.PORTFOLIO_SCROLL = {
    refresh: refreshScrollMotion,
    setPaused: pauseScrollMotion
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (prefersReduced) return;
    initLenis();
    /* Let app.js render dynamic sections first, then bind ScrollTrigger */
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setupScrollAnimations();
      });
    });
  });

  window.addEventListener("beforeunload", () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  });
})();
