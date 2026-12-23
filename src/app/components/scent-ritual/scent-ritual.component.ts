import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

interface RitualChapter {
  roman: string;
  label: string;
  title: string;
  copy: string;
  highlight: string;
  image: string;
  caption: string;
}

@Component({
  selector: 'app-scent-ritual',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <section class="section ritual-section diamond-lattice-bg">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="eyebrow">Signature Experience</span>
          <h2 class="heading-lg">The Unboxing &amp; Wearing Ritual</h2>
          <p class="lead">
            Step inside the three defining design moments of <strong>Purple Oud</strong> — from its gold diamond sleeve to the sculpted monogram cap.
          </p>
        </header>

        <div class="ritual-shell">
          <!-- Interactive Tabs -->
          <div class="ritual-nav" role="tablist" aria-label="Purple Oud ritual chapters">
            @for (ch of chapters; track ch.roman; let i = $index) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeIndex() === i"
                class="ritual-tab"
                [class.is-active]="activeIndex() === i"
                (click)="activeIndex.set(i)"
              >
                <span class="ritual-tab__roman">{{ ch.roman }}</span>
                <span class="ritual-tab__text">
                  <small>{{ ch.label }}</small>
                  <strong>{{ ch.title }}</strong>
                </span>
                <span class="ritual-tab__bar" aria-hidden="true"></span>
              </button>
            }
          </div>

          <!-- Active Stage -->
          <div class="ritual-stage">
            <div class="ritual-media">
              @for (ch of chapters; track ch.roman; let i = $index) {
                <img
                  [src]="ch.image"
                  [alt]="ch.caption"
                  class="ritual-img"
                  [class.is-visible]="activeIndex() === i"
                />
              }
              <span class="ritual-caption">{{ activeChapter().caption }}</span>
            </div>

            <div class="ritual-copy">
              <span class="ritual-step-badge">Chapter {{ activeChapter().roman }}</span>
              <h3 class="heading-md ritual-title">{{ activeChapter().title }}</h3>
              <div class="gold-divider gold-divider--left">
                <span class="gold-divider__line"></span>
                <span class="gold-divider__diamond"></span>
                <span class="gold-divider__line"></span>
              </div>
              <p class="ritual-desc">{{ activeChapter().copy }}</p>

              <div class="ritual-highlight">
                <span class="rh-label">Verified Visual Detail</span>
                <p>{{ activeChapter().highlight }}</p>
              </div>

              <a routerLink="/product/purple-oud" class="btn btn--primary ritual-btn">
                Inspect Purple Oud
                <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .ritual-section {
      border-top: 1px solid rgba(184, 149, 75, 0.2);
      border-bottom: 1px solid rgba(184, 149, 75, 0.2);
    }

    .ritual-shell {
      display: grid;
      grid-template-columns: 0.36fr 0.64fr;
      gap: clamp(1.5rem, 3vw, 2.75rem);
      align-items: stretch;
    }

    .ritual-nav {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .ritual-tab {
      position: relative;
      text-align: left;
      padding: 1.45rem 1.5rem;
      background-color: rgba(255, 255, 255, 0.7);
      border: 1px solid rgba(184, 149, 75, 0.22);
      display: flex;
      align-items: center;
      gap: 1.15rem;
      transition: all var(--transition-fast);
      overflow: hidden;
    }

    .ritual-tab:hover {
      background-color: var(--color-white);
      border-color: var(--color-champagne);
    }

    .ritual-tab.is-active {
      background-color: var(--color-white);
      border-color: var(--color-gold);
      box-shadow: var(--shadow-card);
      transform: translateX(4px);
    }

    .ritual-tab__roman {
      font-family: var(--font-display);
      font-size: 1.4rem;
      color: var(--color-champagne);
      min-width: 34px;
      transition: color var(--transition-fast);
    }

    .ritual-tab.is-active .ritual-tab__roman {
      color: var(--color-gold-dark);
    }

    .ritual-tab__text {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .ritual-tab__text small {
      font-size: 0.6rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-muted);
    }

    .ritual-tab__text strong {
      font-family: var(--font-serif);
      font-size: 1.38rem;
      font-weight: 500;
      color: var(--color-black);
      line-height: 1.15;
    }

    .ritual-tab__bar {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: linear-gradient(180deg, var(--color-champagne), var(--color-gold-dark));
      transform: scaleY(0);
      transform-origin: top;
      transition: transform 0.45s var(--ease-luxury);
    }

    .ritual-tab.is-active .ritual-tab__bar {
      transform: scaleY(1);
    }

    .ritual-stage {
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.3);
      box-shadow: var(--shadow-soft);
      display: grid;
      grid-template-columns: 0.92fr 1.08fr;
      overflow: hidden;
    }

    .ritual-media {
      position: relative;
      min-height: 410px;
      background: linear-gradient(180deg, #FBF9FD 0%, var(--color-lavender-soft) 100%);
      overflow: hidden;
    }

    .ritual-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0;
      transform: scale(1.06);
      transition: opacity 0.65s var(--ease-luxury), transform 0.95s var(--ease-luxury);
    }

    .ritual-img.is-visible {
      opacity: 1;
      transform: scale(1);
    }

    .ritual-caption {
      position: absolute;
      left: 1rem;
      bottom: 1rem;
      background-color: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(184, 149, 75, 0.3);
      padding: 0.35rem 0.85rem;
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .ritual-copy {
      padding: clamp(2rem, 3.5vw, 3rem);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .ritual-step-badge {
      font-family: var(--font-display);
      font-size: 0.66rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .ritual-title {
      margin-top: 0.5rem;
    }

    .ritual-desc {
      font-size: 0.95rem;
      line-height: 1.8;
      color: var(--color-muted);
    }

    .ritual-highlight {
      margin-top: 1.5rem;
      padding: 1rem 1.2rem;
      background-color: var(--color-lavender-soft);
      border-left: 2px solid var(--color-gold);
    }

    .rh-label {
      display: block;
      font-size: 0.6rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #533A6E;
      margin-bottom: 0.25rem;
    }

    .ritual-highlight p {
      font-size: 0.84rem;
      color: var(--color-charcoal);
      margin: 0;
    }

    .ritual-btn {
      margin-top: 1.85rem;
      align-self: flex-start;
    }

    @media (max-width: 980px) {
      .ritual-shell {
        grid-template-columns: 1fr;
      }

      .ritual-nav {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.55rem;
      }

      .ritual-tab {
        padding: 0.9rem 0.65rem;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.25rem;
        transform: none !important;
      }

      .ritual-tab__bar {
        top: auto;
        right: 0;
        width: 100%;
        height: 2px;
        transform: scaleX(0);
        transform-origin: center;
      }

      .ritual-tab.is-active .ritual-tab__bar {
        transform: scaleX(1);
      }

      .ritual-tab__roman {
        font-size: 1.15rem;
        min-width: auto;
      }

      .ritual-tab__text small {
        font-size: 0.52rem;
        letter-spacing: 0.14em;
      }

      .ritual-tab__text strong {
        font-size: 0.92rem;
        line-height: 1.18;
      }
    }

    @media (max-width: 680px) {
      .ritual-stage {
        grid-template-columns: 1fr;
      }

      .ritual-media {
        min-height: auto;
        aspect-ratio: 4 / 5;
      }

      .ritual-copy {
        padding: 1.4rem 1.15rem 1.6rem;
      }

      .ritual-btn {
        width: 100%;
      }
    }
  `],
})
export class ScentRitualComponent {
  readonly ArrowRightIcon = ArrowRight;
  readonly activeIndex = signal(0);

  readonly chapters: RitualChapter[] = [
    {
      roman: 'I',
      label: 'First Sight',
      title: 'White & Gold Diamond Sleeve',
      copy: 'Every Al-Mohammad Perfume unboxing begins with crisp ivory cardstock framed in double metallic gold borders and repeating diamond star geometry.',
      highlight: 'Front box displays the crowned gold “A” monogram, Al-Mohammad Perfume wordmark, and Net Vol. 20ml | 0.68 FL.OZ.',
      image: 'images/products/purple-oud-box.webp',
      caption: 'Outer Box · Geometric Lattice',
    },
    {
      roman: 'II',
      label: 'Tactile Craft',
      title: 'Knurled Monogram Cap',
      copy: 'Precision-knurled matte-black cylindrical cap embossed with the recessed Al-Mohammad crowned “A” crest across the top.',
      highlight: 'Unified matte-black signature cap carried across our full 18-perfume collection.',
      image: 'images/products/purple-oud-cap.webp',
      caption: 'Cap Detail · Matte Black Crest',
    },
    {
      roman: 'III',
      label: 'Signature Presentation',
      title: 'Complete Branded Flacon',
      copy: 'Transparent rectangular glass filled with delicately tinted Eau de Parfum — wearing our gold monogram label clearly on every single fragrance.',
      highlight: 'From Purple Oud and Bvrning Oudh to Blue Channel, NooR, White Musk, and CR 7.',
      image: 'images/perfumes/purple-oud.webp',
      caption: '20ml Eau de Parfum',
    },
  ];

  activeChapter(): RitualChapter {
    return this.chapters[this.activeIndex()];
  }
}
