import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';
import { navigationItems, projects } from './content';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import ApproachSection from './components/ApproachSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import ProjectDetailTemplate from './components/ProjectDetailTemplate';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const appRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorLabelRef = useRef(null);
  const [headerState, setHeaderState] = useState({ scrolled: false, hidden: false });
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (selectedProject) {
        event.preventDefault();
        setSelectedProject(null);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const nextTarget = document.querySelector(href);
            if (nextTarget) {
              nextTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      }
    };

    document.documentElement.style.scrollBehavior = 'smooth';
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.documentElement.style.scrollBehavior = '';
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [selectedProject]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentY = window.scrollY;
      const nextState = {
        scrolled: currentY > 60,
        hidden: currentY > 180 && currentY > lastY,
      };

      setHeaderState((prev) => {
        if (prev.scrolled === nextState.scrolled && prev.hidden === nextState.hidden) {
          return prev;
        }

        return nextState;
      });

      lastY = currentY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    updateHeader();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      setIsLoaded(true);
      document.body.style.overflow = '';
      return () => {
        document.body.style.overflow = '';
      };
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        setIsLoaded(true);
        document.body.style.overflow = '';
      },
    });

    tl.set('.preloader__logo, .preloader__status', { autoAlpha: 0, y: 18 })
      .set('.preloader__line-fill', { scaleX: 0, transformOrigin: 'left center' })
      .set('.site-header__brand, .site-header__nav-link, .site-header__utility', { autoAlpha: 0, y: -10 })
      .set('.hero__title-word', { autoAlpha: 0, y: 24, scale: 0.98 })
      .set('.hero__kicker, .hero__description, .hero__footer-item, .hero__cta-row', { autoAlpha: 0, y: 18 })
      .set('.hero__image', { scale: 1 })
      .to('.preloader__logo', { autoAlpha: 1, y: 0, duration: 0.72 })
      .to('.preloader__status', { autoAlpha: 1, y: 0, duration: 0.72 }, '-=0.45')
      .to('.preloader__line-fill', { scaleX: 1, duration: 1.15, ease: 'power4.inOut' }, '-=0.25')
      .to('.preloader__inner', { autoAlpha: 0, y: -16, duration: 0.52, ease: 'power2.inOut' }, '+=0.12')
      .to('.preloader', { autoAlpha: 0, duration: 0.58, ease: 'power2.inOut' }, '-=0.12')
      .to('.hero__title-word', { autoAlpha: 1, y: 0, scale: 1, duration: 1.05, ease: 'power2.out' }, '-=0.2')
      .to('.hero__kicker', { autoAlpha: 1, y: 0, duration: 0.68 }, '+=0.25')
      .to('.hero__description', { autoAlpha: 1, y: 0, duration: 0.76 }, '-=0.58')
      .to('.hero__cta-row', { autoAlpha: 1, y: 0, duration: 0.62 }, '-=0.55')
      .to('.hero__footer-item', { autoAlpha: 1, y: 0, duration: 0.56, stagger: 0.06 }, '-=0.34')
      .to('.site-header__brand', { autoAlpha: 1, y: 0, duration: 0.56 }, '-=0.4')
      .to('.site-header__nav-link', { autoAlpha: 1, y: 0, duration: 0.56, stagger: 0.05 }, '-=0.44')
      .to('.site-header__utility', { autoAlpha: 1, y: 0, duration: 0.56 }, '-=0.5');

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReducedMotion || isTouch) {
      setShowCursor(false);
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    const cursorEl = cursorRef.current;
    const labelEl = cursorLabelRef.current;

    if (!cursorEl || !labelEl) return;

    setShowCursor(true);
    document.documentElement.classList.add('has-custom-cursor');
    gsap.set(cursorEl, { xPercent: -50, yPercent: -50 });

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let isInGrid = false;

    const setCursorState = (state, label = '') => {
      cursorEl.dataset.state = state;
      labelEl.textContent = label;
    };

    const tickCursor = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      gsap.set(cursorEl, { x: current.x, y: current.y });
    };

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;

      if (!isInGrid) {
        cursorEl.classList.remove('is-visible');
        setCursorState('default');
        return;
      }

      cursorEl.classList.add('is-visible');

      const projectTarget = event.target.closest('[data-cursor="project"]');
      if (projectTarget) {
        setCursorState('project', projectTarget.getAttribute('data-cursor-label') || 'View Project');
        return;
      }

      const linkTarget = event.target.closest('[data-cursor="link"], a, button, input, textarea, label');
      if (linkTarget) {
        setCursorState('link');
        return;
      }

      setCursorState('default');
    };

    const handleLeaveDocument = () => {
      cursorEl.classList.remove('is-visible');
      setCursorState('default');
    };

    const grid = document.querySelector('.projects__grid');
    const enableInGrid = () => {
      isInGrid = true;
    };
    const disableInGrid = () => {
      isInGrid = false;
      cursorEl.classList.remove('is-visible');
      setCursorState('default');
    };

    if (grid) {
      grid.addEventListener('pointerenter', enableInGrid);
      grid.addEventListener('pointerleave', disableInGrid);
    }

    gsap.ticker.add(tickCursor);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeaveDocument);

    return () => {
      if (grid) {
        grid.removeEventListener('pointerenter', enableInGrid);
        grid.removeEventListener('pointerleave', disableInGrid);
      }
      gsap.ticker.remove(tickCursor);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeaveDocument);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero__image', {
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.utils.toArray('.project-card__media, .studio__media, .approach__visual, .contact__visual, .footer__visual').forEach((element) => {
        const image = element.querySelector('img');
        gsap.set(element, { clipPath: 'inset(100% 0% 0% 0%)' });
        if (image) gsap.set(image, { opacity: 0.6 });
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        const media = card.querySelector('.project-card__media');
        const image = card.querySelector('.project-card__image');
        const captionTargets = card.querySelectorAll('.project-card__title, .project-card__meta span');
        if (!media || !image) return;

        gsap.set(captionTargets, { autoAlpha: 0, y: 24, clipPath: 'inset(100% 0% 0% 0%)' });

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });

        cardTl
          .to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power2.out' })
          .to(image, { opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.9')
          .to(
            captionTargets,
            {
              autoAlpha: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.7,
              stagger: 0.12,
              ease: 'power2.out',
            },
            '+=0.15'
          );
      });

      gsap.utils.toArray('.projects').forEach((section) => {
        const headTargets = section.querySelectorAll('.projects__head > *');
        gsap.set(headTargets, { autoAlpha: 0, y: 12 });
        gsap.to(headTargets, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('[data-portal-section]').forEach((section) => {
        const panel = section.querySelector('[data-portal-panel]');
        const images = section.querySelectorAll('[data-portal-image]');
        const labels = section.querySelectorAll('.eyebrow[data-portal-text]');
        const textTargets = section.querySelectorAll('[data-portal-text]:not(.eyebrow)');
        const imageElements = section.querySelectorAll('[data-portal-image] img');
        if (!panel) return;

        gsap.set(panel, { clipPath: 'inset(10% 0% 0% 0%)', autoAlpha: 0.88 });
        gsap.set(labels, { autoAlpha: 0, y: 12, clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(textTargets, { autoAlpha: 0, y: 24, clipPath: 'inset(100% 0% 0% 0%)' });

        const sectionTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 83%',
            once: true,
          },
        });

        sectionTl.to(panel, {
          clipPath: 'inset(0% 0% 0% 0%)',
          autoAlpha: 1,
          duration: 1.1,
          ease: 'power2.out',
        });

        if (images.length) {
          sectionTl.to(
            images,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              stagger: 0.08,
              ease: 'power2.out',
            },
            '-=0.72'
          );
        }

        if (imageElements.length) {
          sectionTl.to(
            imageElements,
            {
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power2.out',
            },
            '-=1.0'
          );
        }

        if (labels.length) {
          sectionTl.to(
            labels,
            {
              autoAlpha: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.7,
              stagger: 0.12,
              ease: 'power2.out',
            },
            '+=0.08'
          );
        }

        if (textTargets.length) {
          sectionTl.to(
            textTargets,
            {
              autoAlpha: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.7,
              stagger: 0.12,
              ease: 'power2.out',
            },
            '+=0.04'
          );
        }
      });

      const footerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 82%',
          once: true,
        },
      });

      footerTl
        .fromTo('.footer__closing', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' })
        .fromTo(
          ['.footer__columns > div:nth-child(1) a', '.footer__columns > div:nth-child(2) p', '.footer__statement .button'],
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo('.footer__bottom', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out' }, '-=0.3');
    }, appRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());

    if (appRef.current) {
      resizeObserver.observe(appRef.current);
    }

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
      resizeObserver.disconnect();
    };
  }, [isLoaded]);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isDetailView = Boolean(selectedProject);

  return (
    <div ref={appRef} className="page-shell">
      <div className={`preloader ${isLoaded ? 'is-hidden' : ''}`} aria-hidden="true">
        <div className="preloader__inner">
          <div className="preloader__logo">Nestora Studio</div>
          <div className="preloader__status">Interior direction for calm, enduring spaces</div>
          <div className="preloader__line">
            <div className="preloader__line-fill" />
          </div>
        </div>
      </div>

      {showCursor && (
        <div ref={cursorRef} className="cursor" data-state="default" aria-hidden="true">
          <span ref={cursorLabelRef} className="cursor__label" />
        </div>
      )}

      <Header
        navigationItems={navigationItems}
        isScrolled={headerState.scrolled}
        isHidden={headerState.hidden}
        detailMode={isDetailView}
      />

      {!isDetailView && <FloatingWhatsApp />}

      <main className="main">
        {isDetailView ? (
          <ProjectDetailTemplate project={selectedProject} onClose={handleCloseDetail} />
        ) : (
          <>
            <Hero />
            <ProjectsSection projects={projects} onSelectProject={handleSelectProject} />
            <AboutSection />
            <ApproachSection />
            <ServicesSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
