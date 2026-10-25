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

        const heroBadge = document.querySelector('[data-animate="hero-badge"]');
        const heroTitle = document.querySelector('[data-animate="hero-title"]');
        const heroSubtext = document.querySelector('[data-animate="hero-subtext"]');
        const heroButtons = document.querySelector('[data-animate="hero-buttons"]');
        const heroUrgency = document.querySelector('[data-animate="hero-urgency"]');

        if (heroBadge) {
          heroTl.from(heroBadge, {
            opacity: 0,
            y: 20,
            duration: 0.6,
          });
        }

        if (heroTitle) {
          heroTl.from(
            heroTitle,
            {
              opacity: 0,
              y: 35,
              duration: 0.8,
            },
            '-=0.3'
          );
        }

        if (heroSubtext) {
          heroTl.from(
            heroSubtext,
            {
              opacity: 0,
              y: 25,
              duration: 0.7,
            },
            '-=0.5'
          );
        }

        if (heroButtons) {
          heroTl.from(
            heroButtons,
            {
              opacity: 0,
              y: 20,
              duration: 0.6,
            },
            '-=0.4'
          );
        }

        if (heroUrgency) {
          heroTl.from(
            heroUrgency,
            {
              opacity: 0,
              y: 15,
              duration: 0.5,
            },
            '-=0.3'
          );
        }

        // 2. Section Headers Reveal
        const sectionHeaders = document.querySelectorAll('[data-animate="section-header"]');
        sectionHeaders.forEach((header) => {
          gsap.from(header, {
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
          });
        });

        // 3. Work Section Cards Reveal
        const workCards = document.querySelectorAll('[data-animate="work-card"]');
        if (workCards.length > 0) {
          gsap.from(workCards, {
            scrollTrigger: {
              trigger: workCards[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 40,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
          });
        }

        // 4. Services Section Rows Reveal
        const serviceRows = document.querySelectorAll('[data-animate="service-row"]');
        if (serviceRows.length > 0) {
          gsap.from(serviceRows, {
            scrollTrigger: {
              trigger: serviceRows[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power3.out',
          });
        }

        // 5. Plans Section Cards Reveal
        const planCards = document.querySelectorAll('[data-animate="plan-card"]');
        if (planCards.length > 0) {
          gsap.from(planCards, {
            scrollTrigger: {
              trigger: planCards[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 40,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
          });
        }

        // 6. Testimonials Section Reveal
        const testimonialFeatured = document.querySelector('[data-animate="testimonial-featured"]');
        if (testimonialFeatured) {
          gsap.from(testimonialFeatured, {
            scrollTrigger: {
              trigger: testimonialFeatured,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 35,
            duration: 0.8,
            ease: 'power3.out',
          });
        }

        const testimonialCards = document.querySelectorAll('[data-animate="testimonial-card"]');
        if (testimonialCards.length > 0) {
          gsap.from(testimonialCards, {
            scrollTrigger: {
              trigger: testimonialCards[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 35,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power3.out',
          });
        }

        const testimonialFooter = document.querySelector('[data-animate="testimonial-footer"]');
        if (testimonialFooter) {
          gsap.from(testimonialFooter, {
            scrollTrigger: {
              trigger: testimonialFooter,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 20,
            duration: 0.7,
            ease: 'power3.out',
          });
        }

        // 7. FAQ Accordion Reveal
        const faqContainer = document.querySelector('[data-animate="faq-accordion"]');
        if (faqContainer) {
          gsap.from(faqContainer, {
            scrollTrigger: {
              trigger: faqContainer,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 0.7,
            ease: 'power3.out',
          });
        }

        // 8. Final CTA Box and Ambient Glow Movement
        const ctaBox = document.querySelector('[data-animate="cta-box"]');
        const ctaGlow = document.querySelector('[data-animate="cta-glow"]');

        if (ctaBox) {
          gsap.from(ctaBox, {
            scrollTrigger: {
              trigger: ctaBox,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 35,
            duration: 0.8,
            ease: 'power3.out',
          });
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

        ScrollTrigger.refresh();
      });

      // ==========================================
      // MOBILE SUBTLE ANIMATIONS (< 768px)
      // ==========================================
      mm.add('(max-width: 767px)', () => {
        const heroElements = document.querySelectorAll(
          '[data-animate="hero-badge"], [data-animate="hero-title"], [data-animate="hero-subtext"], [data-animate="hero-buttons"]'
        );

        gsap.from(heroElements, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
        });

        const mobileHeaders = document.querySelectorAll('[data-animate="section-header"]');
        mobileHeaders.forEach((header) => {
          gsap.from(header, {
            scrollTrigger: {
              trigger: header,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power3.out',
          });
        });

        ScrollTrigger.refresh();
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [] }
  );
};
