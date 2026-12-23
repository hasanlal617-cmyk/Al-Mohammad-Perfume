import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { BRAND_IDENTITY } from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <section #heroSection class="hero diamond-lattice-bg">
      <!-- Subtle Floating Champagne-Gold Dust Particles -->
      <div class="hero-particles" aria-hidden="true">
        <span class="particle p1" data-hero-float></span>
        <span class="particle p2" data-hero-float></span>
        <span class="particle p3" data-hero-float></span>
        <span class="particle p4" data-hero-float></span>
        <span class="particle p5" data-hero-float></span>
        <span class="particle p6" data-hero-float></span>
      </div>

      <!-- Soft Lavender & Champagne Ambient Glows -->
      <div class="hero-glow hero-glow--lavender" aria-hidden="true"></div>
      <div class="hero-glow hero-glow--gold" aria-hidden="true"></div>

      <div class="container hero-grid">
        <!-- Editorial Left Column -->
        <div class="hero-copy">
          <div class="hero-eyebrow" data-hero-eyebrow>
            <span class="eyebrow eyebrow--left">Al-Mohammad Perfume</span>
          </div>

          <h1 class="heading-xl hero-title" data-hero-title>
            The Essence<br />
            <em>of Elegance</em>
          </h1>

          <div class="gold-divider gold-divider--left hero-divider" data-hero-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>

          <p class="hero-subtitle" data-hero-subtitle>
            Discover all 18 signature fragrances from <strong>AL-MOHAMMAD PERFUME</strong> — crafted with our crowned gold monogram, black textured cap, and white-gold diamond packaging.
          </p>

          <div class="hero-actions" data-hero-actions>
            <a routerLink="/collections" class="btn btn--primary">
              Explore Collection
              <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
            </a>
            <a routerLink="/about" class="btn btn--outline">
              Discover Our Story
            </a>
          </div>

          <div class="hero-meta">
            <span class="hero-meta__tag">{{ brand.tagline }}</span>
            <span class="hero-meta__dot" aria-hidden="true"></span>
            <a routerLink="/product/purple-oud" class="hero-meta__link">
              Featured: Purple Oud · 20ml Eau de Parfum
            </a>
          </div>
        </div>

        <!-- Right Visual Showcase — Real Purple Oud Video & Packaging Frame -->
        <div class="hero-visual" data-hero-media>
          <div
            class="hero-frame"
            (mousemove)="onTiltMove($event)"
            (mouseleave)="onTiltLeave()"
            [style.transform]="tiltTransform()"
          >
            <div class="hero-frame__accent" aria-hidden="true"></div>
            <div class="hero-frame__inner hero-frame__inner--trio">
              <div class="hero-sheen" [style.background]="sheenGradient()" aria-hidden="true"></div>
              <img
                [src]="brand.heroTrioImage"
                alt="Al-Mohammad Perfume signature trio featuring Blue Channel, Purple Oud, and Gucci Oud bottles"
                class="hero-trio-img"
              />
            </div>

            <!-- Editorial Floating Caption Pill -->
            <a routerLink="/collections" class="hero-caption">
              <img [src]="brand.monogram" alt="Al-Mohammad crest" class="hero-caption__crest" />
              <div>
                <span class="hero-caption__eyebrow">Official Lineup</span>
                <strong class="hero-caption__title">18 Premium Perfumes · 20ml</strong>
              </div>
              <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.5"></lucide-icon>
            </a>
          </div>
        </div>
      </div>

      <!-- Subtle Scroll Indicator -->
      <div class="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span class="hero-scroll__line"></span>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: min(100svh, 940px);
      padding-top: calc(var(--nav-height) + clamp(1.5rem, 3vw, 3rem));
      padding-bottom: clamp(3rem, 5vw, 4.5rem);
      display: flex;
      align-items: center;
      overflow: hidden;
      background-color: var(--color-ivory);
    }

    .hero-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(85px);
      pointer-events: none;
      z-index: 0;
    }

    .hero-glow--lavender {
      width: 48vw;
      height: 48vw;
      max-width: 620px;
      max-height: 620px;
      top: 10%;
      right: -6%;
      background: radial-gradient(circle, rgba(233, 221, 245, 0.85) 0%, rgba(233, 221, 245, 0) 70%);
    }

    .hero-glow--gold {
      width: 40vw;
      height: 40vw;
      max-width: 520px;
      max-height: 520px;
      bottom: -8%;
      left: -4%;
      background: radial-gradient(circle, rgba(214, 189, 130, 0.28) 0%, rgba(214, 189, 130, 0) 72%);
    }

    .hero-particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
    }

    .particle {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(214, 189, 130, 0.85), rgba(184, 149, 75, 0.15));
    }

    .p1 { width: 6px; height: 6px; top: 22%; left: 46%; opacity: 0.55; }
    .p2 { width: 4px; height: 4px; top: 68%; left: 42%; opacity: 0.45; }
    .p3 { width: 8px; height: 8px; top: 18%; right: 12%; opacity: 0.35; }
    .p4 { width: 5px; height: 5px; bottom: 24%; right: 8%; opacity: 0.5; }
    .p5 { width: 4px; height: 4px; top: 48%; left: 8%; opacity: 0.4; }
    .p6 { width: 6px; height: 6px; bottom: 18%; left: 26%; opacity: 0.35; }

    .hero-grid {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1.08fr 0.92fr;
      align-items: center;
      gap: clamp(2.5rem, 6vw, 5.5rem);
    }

    .hero-copy {
      max-width: 610px;
    }

    .hero-title {
      margin-top: 1.25rem;
      font-weight: 400;
      text-transform: uppercase;
    }

    .hero-title em {
      font-style: italic;
      font-weight: 300;
      text-transform: none;
      color: var(--color-gold-dark);
      letter-spacing: 0.02em;
    }

    .hero-divider {
      margin: 1.75rem 0;
      max-width: 210px;
    }

    .hero-subtitle {
      font-size: clamp(1rem, 1.35vw, 1.15rem);
      font-weight: 300;
      line-height: 1.85;
      color: var(--color-charcoal);
      max-width: 500px;
    }

    .hero-subtitle strong {
      font-weight: 500;
      color: #533A6E;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 2.25rem;
    }

    .hero-meta {
      margin-top: 2.75rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(184, 149, 75, 0.25);
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.9rem;
      font-size: 0.78rem;
      color: var(--color-muted);
    }

    .hero-meta__tag {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.05rem;
      color: var(--color-gold-dark);
    }

    .hero-meta__dot {
      width: 4px;
      height: 4px;
      transform: rotate(45deg);
      background-color: var(--color-champagne);
    }

    .hero-meta__link {
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-size: 0.68rem;
      transition: color var(--transition-fast);
    }

    .hero-meta__link:hover {
      color: var(--color-gold-dark);
    }

    /* Visual Frame */
    .hero-visual {
      display: flex;
      justify-content: center;
    }

    .hero-frame {
      position: relative;
      width: 100%;
      max-width: 440px;
      transition: transform 0.25s ease-out;
      transform-style: preserve-3d;
    }

    .hero-sheen {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      mix-blend-mode: soft-light;
      transition: opacity 0.35s ease;
    }

    .hero-frame__accent {
      position: absolute;
      inset: -14px -14px 14px 14px;
      border: 1px solid rgba(184, 149, 75, 0.45);
      pointer-events: none;
    }

    .hero-frame__inner {
      position: relative;
      aspect-ratio: 4 / 5;
      width: 100%;
      overflow: hidden;
      background-color: var(--color-ivory);
      box-shadow: 0 30px 70px rgba(84, 62, 108, 0.14), 0 12px 28px rgba(148, 117, 53, 0.12);
      border: 1px solid rgba(184, 149, 75, 0.28);
    }

    .hero-trio-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }

    .hero-caption {
      position: absolute;
      left: -1.75rem;
      bottom: 2rem;
      background-color: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(184, 149, 75, 0.35);
      padding: 0.85rem 1.2rem;
      display: inline-flex;
      align-items: center;
      gap: 0.9rem;
      box-shadow: var(--shadow-float);
      transition: transform var(--transition-fast), border-color var(--transition-fast);
    }

    .hero-caption:hover {
      transform: translateY(-3px);
      border-color: var(--color-gold);
    }

    .hero-caption__crest {
      height: 36px;
      width: auto;
    }

    .hero-caption__eyebrow {
      display: block;
      font-size: 0.58rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .hero-caption__title {
      display: block;
      font-family: var(--font-serif);
      font-size: 1.12rem;
      font-weight: 500;
      color: var(--color-black);
      line-height: 1.15;
    }

    .hero-scroll {
      position: absolute;
      bottom: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.58rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      z-index: 2;
    }

    .hero-scroll__line {
      width: 1px;
      height: 34px;
      background: linear-gradient(180deg, var(--color-gold), transparent);
    }

    @media (max-width: 960px) {
      .hero {
        min-height: auto;
        padding-top: calc(var(--nav-height) + 2rem);
        padding-bottom: 4rem;
      }

      .hero-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
        text-align: center;
      }

      .hero-copy {
        max-width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .eyebrow--left::after {
        display: inline-block;
      }

      .hero-divider {
        margin: 1.5rem auto;
      }

      .hero-actions {
        justify-content: center;
      }

      .hero-meta {
        justify-content: center;
      }

      .hero-frame {
        max-width: 340px;
      }

      .hero-caption {
        left: 50%;
        transform: translateX(-50%);
        bottom: -1.1rem;
        width: max-content;
      }

      .hero-caption:hover {
        transform: translate(-50%, -3px);
      }

      .hero-scroll {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .hero {
        padding-top: calc(var(--nav-height) + 1.5rem);
        padding-bottom: 3.25rem;
      }

      .hero-grid {
        gap: 2.25rem;
      }

      .hero-frame {
        max-width: 290px;
      }

      .hero-frame__accent {
        inset: -8px -8px 8px 8px;
      }

      .hero-caption {
        padding: 0.6rem 0.9rem;
        gap: 0.65rem;
        max-width: calc(100vw - 2rem);
      }

      .hero-caption__crest {
        height: 28px;
      }

      .hero-caption__title {
        font-size: 0.95rem;
      }

      .hero-actions {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.65rem;
      }

      .hero-actions .btn {
        width: 100%;
        padding: 0.85rem 0.55rem;
        font-size: 0.58rem;
        letter-spacing: 0.12em;
      }

      .hero-meta {
        margin-top: 1.75rem;
        padding-top: 1rem;
        gap: 0.5rem;
      }
    }
  `],
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection', { static: true }) heroSection!: ElementRef<HTMLElement>;
  private readonly anim = inject(AnimationService);
  private cleanup?: () => void;

  readonly brand = BRAND_IDENTITY;
  readonly ArrowRightIcon = ArrowRight;
  readonly tiltTransform = signal('perspective(1100px) rotateX(0deg) rotateY(0deg)');
  readonly sheenGradient = signal('radial-gradient(circle at 50% 30%, rgba(214,189,130,0.22), transparent 60%)');

  onTiltMove(event: MouseEvent): void {
    if (typeof window === 'undefined' || window.innerWidth < 960) return;
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 7;
    this.tiltTransform.set(`perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`);
    this.sheenGradient.set(`radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.45), rgba(214,189,130,0.18) 38%, transparent 70%)`);
  }

  onTiltLeave(): void {
    this.tiltTransform.set('perspective(1100px) rotateX(0deg) rotateY(0deg)');
    this.sheenGradient.set('radial-gradient(circle at 50% 30%, rgba(214,189,130,0.22), transparent 60%)');
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateHero(this.heroSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
