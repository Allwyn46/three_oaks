import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, SplitText } from '../lib/gsap';

function revealBlockOnScroll(
  el: Element,
  y: number,
  duration: number,
  delay = 0,
  start = 'top 92%'
) {
  gsap.fromTo(
    el,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: 'power3.out',
      immediateRender: false,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
        once: true,
      },
      clearProps: 'opacity,transform',
    }
  );
}

export const useStudioAnimations = (containerRef: RefObject<HTMLElement | null>) => {
  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let cancelled = false;
      const splits: SplitText[] = [];
      const isDesktop = window.innerWidth >= 768;

      const heroScene = document.querySelector<HTMLElement>('[data-hero-scene]');
      const heroTitle = document.querySelector<HTMLElement>('[data-animate="hero-title"]');
      const heroSubtext = document.querySelector<HTMLElement>('[data-animate="hero-subtext"]');
      const heroButtons = document.querySelector<HTMLElement>('[data-animate="hero-buttons"]');
      const headerEl = document.querySelector<HTMLElement>('header');

      // 1. Opening animation (eladiodieste.com aperture slit -> full-bleed reveal)
      const heroTl = gsap.timeline();
      const staggerOutEls = [heroTitle, heroSubtext, heroButtons, headerEl].filter(Boolean);
      if (staggerOutEls.length) {
        heroTl.set(staggerOutEls, { autoAlpha: 0 }, 0);
      }

      if (heroScene) {
        heroTl
          .fromTo(
            heroScene,
            { clipPath: 'inset(50% 50%)', scale: 1.35 },
            {
              clipPath: 'inset(46% 42%)',
              scale: 1.18,
              duration: 0.6,
              ease: 'power4.out',
            },
            0
          )
          .fromTo(
            heroScene,
            { clipPath: 'inset(46% 42%)', scale: 1.18 },
            {
              clipPath: 'inset(0% 0%)',
              scale: 1,
              duration: 1.15,
              ease: 'power4.inOut',
              immediateRender: false,
              clearProps: 'clipPath,transform',
            },
            0.6
          );
      }

      if (heroButtons) {
        heroTl.fromTo(
          heroButtons,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
          },
          2.15
        );
      }

      if (headerEl) {
        heroTl.fromTo(
          headerEl,
          { autoAlpha: 0, y: -12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
          },
          1.75
        );
      }

      // SplitText reveals run once fonts settle (with fast cap so offline/slow fonts never stall hero)
      const initTextReveals = contextSafe?.(() => {
        if (cancelled) return;
        const openEnd = 1.75; // Starts only after heroScene slit -> full-bleed open completes

        if (heroTitle) {
          const titleSplit = SplitText.create(heroTitle, {
            type: isDesktop ? 'lines,chars' : 'lines',
            mask: isDesktop ? 'chars' : 'lines',
            tag: 'span',
          });
          splits.push(titleSplit);
          gsap.fromTo(
            isDesktop ? titleSplit.chars : titleSplit.lines,
            isDesktop ? { x: '0.8em', opacity: 0 } : { yPercent: 110, opacity: 0 },
            {
              x: 0,
              yPercent: 0,
              opacity: 1,
              duration: 1.0,
              ease: 'power4.inOut',
              stagger: { each: isDesktop ? 0.012 : 0.08, from: 'start' },
              delay: Math.max(0, openEnd - heroTl.time()),
              onStart: () => { gsap.set(heroTitle, { autoAlpha: 1 }); },
              onComplete: () => titleSplit.revert(),
            }
          );
        }

        if (heroSubtext) {
          const subSplit = SplitText.create(heroSubtext, {
            type: 'lines',
            mask: 'lines',
            tag: 'span',
          });
          splits.push(subSplit);
          gsap.fromTo(
            subSplit.lines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power4.out',
              stagger: 0.06,
              delay: Math.max(0, openEnd + 0.2 - heroTl.time()),
              onStart: () => { gsap.set(heroSubtext, { autoAlpha: 1 }); },
              onComplete: () => subSplit.revert(),
            }
          );
        }

        // Scroll-triggered masked text reveals matching eladiodieste.com
        document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
          const mode = el.dataset.split === 'chars' && isDesktop ? 'chars' : 'lines';
          const split = SplitText.create(el, {
            type: mode === 'chars' ? 'lines,chars' : 'lines',
            mask: mode,
            tag: 'span',
          });
          splits.push(split);

          gsap.fromTo(
            mode === 'chars' ? split.chars : split.lines,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: mode === 'chars' ? 1.05 : 0.95,
              stagger: mode === 'chars' ? 0.035 : 0.06,
              ease: 'power4.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              onComplete: () => split.revert(),
            }
          );
        });

        ScrollTrigger.refresh();
      });

      const fontRace = Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 250)),
      ]);
      void fontRace.then(() => initTextReveals?.());

      // 2. Non-text section/card scroll reveals
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        document
          .querySelectorAll('[data-animate="section-header"]:not([data-split])')
          .forEach((el) => revealBlockOnScroll(el, 28, 0.7));

        document
          .querySelectorAll('[data-animate="service-row"]')
          .forEach((el, i) => revealBlockOnScroll(el, 24, 0.65, i * 0.08));

        document
          .querySelectorAll('[data-animate="plan-card"]')
          .forEach((el, i) => revealBlockOnScroll(el, 32, 0.75, i * 0.1));

        const testimonialFeatured = document.querySelector('[data-animate="testimonial-featured"]');
        if (testimonialFeatured) revealBlockOnScroll(testimonialFeatured, 28, 0.75);

        document
          .querySelectorAll('[data-animate="testimonial-card"]')
          .forEach((el, i) => revealBlockOnScroll(el, 25, 0.65, (i % 3) * 0.08));

        const testimonialFooter = document.querySelector('[data-animate="testimonial-footer"]');
        if (testimonialFooter) revealBlockOnScroll(testimonialFooter, 20, 0.6, 0, 'top 95%');

        const faqContainer = document.querySelector('[data-animate="faq-accordion"]');
        if (faqContainer) revealBlockOnScroll(faqContainer, 25, 0.7);

        const ctaBox = document.querySelector('[data-animate="cta-box"]');
        if (ctaBox) revealBlockOnScroll(ctaBox, 30, 0.75, 0, 'top 90%');

        const ctaGlow = document.querySelector('[data-animate="cta-glow"]');
        if (ctaGlow) {
          gsap.to(ctaGlow, {
            scale: 1.25,
            x: 20,
            y: 15,
            duration: 6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      });

      const refreshTriggers = () => ScrollTrigger.refresh();
      window.addEventListener('load', refreshTriggers);
      window.addEventListener('resize', refreshTriggers);
      const t1 = setTimeout(refreshTriggers, 150);
      const t2 = setTimeout(refreshTriggers, 600);

      ScrollTrigger.refresh();

      return () => {
        cancelled = true;
        splits.forEach((s) => s.revert());
        mm.revert();
        window.removeEventListener('load', refreshTriggers);
        window.removeEventListener('resize', refreshTriggers);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    },
    { scope: containerRef, dependencies: [] }
  );
};
