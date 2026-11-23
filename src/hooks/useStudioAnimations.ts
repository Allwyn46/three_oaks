import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';

export const useStudioAnimations = (containerRef: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      // Respect user's motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      // ==========================================
      // DESKTOP & TABLET ANIMATIONS (>= 768px)
      // ==========================================
      mm.add('(min-width: 768px)', () => {
        // 1. Hero Entrance Timeline
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        const heroBadge = document.querySelector<HTMLElement>('[data-animate="hero-badge"]');
        const heroTitle = document.querySelector<HTMLElement>('[data-animate="hero-title"]');
        const heroSubtext = document.querySelector<HTMLElement>('[data-animate="hero-subtext"]');
        const heroButtons = document.querySelector<HTMLElement>('[data-animate="hero-buttons"]');
        const heroUrgency = document.querySelector<HTMLElement>('[data-animate="hero-urgency"]');

        if (heroBadge) {
          heroTl.fromTo(
            heroBadge,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.4, clearProps: 'opacity,transform' }
          );
        }

        if (heroTitle) {
          heroTl.fromTo(
            heroTitle,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, clearProps: 'opacity,transform' },
            '-=0.2'
          );
        }

        if (heroSubtext) {
          heroTl.fromTo(
            heroSubtext,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.45, clearProps: 'opacity,transform' },
            '-=0.3'
          );
        }

        if (heroButtons) {
          heroTl.fromTo(
            heroButtons,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.4, clearProps: 'opacity,transform' },
            '-=0.25'
          );
        }

        if (heroUrgency) {
          heroTl.fromTo(
            heroUrgency,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.35, clearProps: 'opacity,transform' },
            '-=0.2'
          );
        }

        // 2. Section Headers Reveal
        const sectionHeaders = document.querySelectorAll<HTMLElement>('[data-animate="section-header"]');
        sectionHeaders.forEach((header) => {
          gsap.fromTo(
            header,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: header,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        // 3. Work Section Cards Reveal
        const workCards = document.querySelectorAll<HTMLElement>('[data-animate="work-card"]');
        workCards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              delay: (i % 2) * 0.1,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        // 4. Services Section Rows Reveal
        const serviceRows = document.querySelectorAll<HTMLElement>('[data-animate="service-row"]');
        serviceRows.forEach((row, i) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              delay: i * 0.08,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        // 5. Plans Section Cards Reveal
        const planCards = document.querySelectorAll<HTMLElement>('[data-animate="plan-card"]');
        planCards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              delay: i * 0.1,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        // 6. Testimonials Section Reveal
        const testimonialFeatured = document.querySelector<HTMLElement>('[data-animate="testimonial-featured"]');
        if (testimonialFeatured) {
          gsap.fromTo(
            testimonialFeatured,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: testimonialFeatured,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        }

        const testimonialCards = document.querySelectorAll<HTMLElement>('[data-animate="testimonial-card"]');
        testimonialCards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              delay: (i % 3) * 0.08,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        const testimonialFooter = document.querySelector<HTMLElement>('[data-animate="testimonial-footer"]');
        if (testimonialFooter) {
          gsap.fromTo(
            testimonialFooter,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: testimonialFooter,
                start: 'top 95%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        }

        // 7. FAQ Accordion Reveal
        const faqContainer = document.querySelector<HTMLElement>('[data-animate="faq-accordion"]');
        if (faqContainer) {
          gsap.fromTo(
            faqContainer,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: faqContainer,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        }

        // 8. Final CTA Box and Ambient Glow Movement
        const ctaBox = document.querySelector<HTMLElement>('[data-animate="cta-box"]');
        const ctaGlow = document.querySelector<HTMLElement>('[data-animate="cta-glow"]');

        if (ctaBox) {
          gsap.fromTo(
            ctaBox,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: ctaBox,
                start: 'top 90%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        }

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

        // Layout settlement refreshes
        const refreshTriggers = () => {
          ScrollTrigger.refresh();
        };

        window.addEventListener('load', refreshTriggers);
        window.addEventListener('resize', refreshTriggers);

        const imgElements = document.querySelectorAll('img');
        imgElements.forEach((img) => {
          if (!img.complete) {
            img.addEventListener('load', refreshTriggers, { once: true });
            img.addEventListener('error', refreshTriggers, { once: true });
          }
        });

        const t1 = setTimeout(refreshTriggers, 150);
        const t2 = setTimeout(refreshTriggers, 500);
        const t3 = setTimeout(refreshTriggers, 1200);

        return () => {
          window.removeEventListener('load', refreshTriggers);
          window.removeEventListener('resize', refreshTriggers);
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      });

      // ==========================================
      // MOBILE SUBTLE ANIMATIONS (< 768px)
      // ==========================================
      mm.add('(max-width: 767px)', () => {
        const heroElements = document.querySelectorAll<HTMLElement>(
          '[data-animate="hero-badge"], [data-animate="hero-title"], [data-animate="hero-subtext"], [data-animate="hero-buttons"]'
        );

        heroElements.forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              delay: i * 0.08,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
            }
          );
        });

        const mobileHeaders = document.querySelectorAll<HTMLElement>('[data-animate="section-header"]');
        mobileHeaders.forEach((header) => {
          gsap.fromTo(
            header,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: header,
                start: 'top 94%',
                toggleActions: 'play none none none',
                once: true,
              },
              clearProps: 'opacity,transform',
            }
          );
        });

        const refreshTriggersMobile = () => {
          ScrollTrigger.refresh();
        };
        window.addEventListener('load', refreshTriggersMobile, { once: true });
        const tm = setTimeout(refreshTriggersMobile, 300);

        return () => {
          window.removeEventListener('load', refreshTriggersMobile);
          clearTimeout(tm);
        };
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [] }
  );
};
