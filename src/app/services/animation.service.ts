import { Injectable } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Injectable({ providedIn: 'root' })
export class AnimationService {
  private prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private isCompactMobile(): boolean {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  }

  /**
   * Initializes subtle, luxury GSAP animations scoped strictly to a container element.
   * Returns a cleanup function suitable for ngOnDestroy.
   */
  animateScope(scopeEl: HTMLElement): () => void {
    if (this.prefersReducedMotion()) {
      return () => undefined;
    }

    const compact = this.isCompactMobile();
    const ctx = gsap.context(() => {
      // Fade-up scroll reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: compact ? 18 : 30,
          opacity: 0,
          duration: compact ? 0.65 : 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Gold hairline draw animation
      gsap.utils.toArray<HTMLElement>('[data-gold-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.inOut',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Product / Collection card stagger groups
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: compact ? 16 : 28,
          opacity: 0,
          duration: compact ? 0.6 : 0.85,
          stagger: compact ? 0.06 : 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle slow zoom on feature photography (desktop/tablet only)
      if (!compact) {
        gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((imgWrap) => {
          const media = imgWrap.querySelector('img, video');
          if (!media) return;
          gsap.from(imgWrap, {
            opacity: 0,
            y: 22,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: imgWrap,
              start: 'top 86%',
              once: true,
            },
          });
          gsap.fromTo(
            media,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 1.4,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: imgWrap,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }
    }, scopeEl);

    return () => ctx.revert();
  }

  /**
   * Entrance choreography for the homepage hero section.
   */
  animateHero(heroEl: HTMLElement): () => void {
    if (this.prefersReducedMotion()) {
      return () => undefined;
    }

    const compact = this.isCompactMobile();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-eyebrow]', { y: 14, opacity: 0, duration: 0.65 })
        .from('[data-hero-title]', { y: 28, opacity: 0, duration: 0.9 }, '-=0.35')
        .from('[data-hero-line]', { scaleX: 0, opacity: 0, duration: 0.85, ease: 'power3.inOut' }, '-=0.55')
        .from('[data-hero-subtitle]', { y: 16, opacity: 0, duration: 0.7 }, '-=0.45')
        .from('[data-hero-actions] > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from(
          '[data-hero-media]',
          {
            scale: compact ? 1.02 : 1.06,
            opacity: 0,
            y: compact ? 14 : 24,
            duration: 1.15,
            ease: 'power2.out',
          },
          0.1
        );

      if (!compact) {
        gsap.to('[data-hero-float]', {
          y: -12,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: { amount: 1.5, from: 'random' },
        });
      }
    }, heroEl);

    return () => ctx.revert();
  }
}
