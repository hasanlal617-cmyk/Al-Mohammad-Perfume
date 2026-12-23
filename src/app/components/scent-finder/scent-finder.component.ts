import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule, RotateCcw, ShoppingBag, Sparkles } from 'lucide-angular';
import { PRODUCTS } from '../../data/catalog.data';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

type MoodChoice = 'signature' | 'evening' | 'everyday' | 'gifting';
type StyleChoice = 'lavender' | 'gold' | 'minimal';

@Component({
  selector: 'app-scent-finder',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <section class="section section--white finder-section">
      <div class="container container--narrow">
        <header class="section-header" data-reveal>
          <span class="eyebrow">Interactive Consultation</span>
          <h2 class="heading-lg">Find Your Signature Match</h2>
          <p class="lead">
            Choose your occasion and visual mood for a tailored recommendation from the Al-Mohammad Perfume showcase.
          </p>
        </header>

        <div class="finder-card diamond-lattice-lavender" data-reveal>
          @if (!showResult()) {
            <div class="finder-steps">
              <div class="step-block">
                <span class="step-tag">01 · Select Occasion</span>
                <div class="choice-grid">
                  @for (opt of moodOptions; track opt.id) {
                    <button
                      type="button"
                      class="choice-pill"
                      [class.is-active]="mood() === opt.id"
                      (click)="mood.set(opt.id)"
                    >
                      <strong>{{ opt.label }}</strong>
                      <small>{{ opt.desc }}</small>
                    </button>
                  }
                </div>
              </div>

              <div class="step-block">
                <span class="step-tag">02 · Aesthetic Preference</span>
                <div class="choice-grid choice-grid--3">
                  @for (opt of styleOptions; track opt.id) {
                    <button
                      type="button"
                      class="choice-pill"
                      [class.is-active]="style() === opt.id"
                      (click)="style.set(opt.id)"
                    >
                      <strong>{{ opt.label }}</strong>
                      <small>{{ opt.desc }}</small>
                    </button>
                  }
                </div>
              </div>

              <div class="finder-action">
                <button type="button" class="btn btn--primary" (click)="revealMatch()">
                  <lucide-icon [img]="SparklesIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                  Reveal My Match
                </button>
              </div>
            </div>
          } @else {
            <div class="finder-result">
              <div class="result-img">
                <img [src]="matchedProduct().images[0]" [alt]="matchedProduct().name" />
              </div>
              <div class="result-body">
                <div class="result-badges">
                  <span class="badge" [class.badge--verified]="matchedProduct().isBestSeller" [class.badge--demo]="!matchedProduct().isBestSeller">
                    {{ matchedProduct().isBestSeller ? 'Our Best Perfumes' : 'Our Premium Perfumes' }}
                  </span>
                  <span class="match-score">Tailored Selection</span>
                </div>

                <h3 class="heading-lg result-name">{{ matchedProduct().name }}</h3>
                <p class="result-cat">{{ matchedProduct().category }} · {{ matchedProduct().sizes[0].label }}</p>
                <p class="result-reason">{{ matchReason() }}</p>

                <div class="result-price">{{ cart.formatInr(matchedProduct().priceInr) }} <span>(Indicative)</span></div>

                <div class="result-actions">
                  <button type="button" class="btn btn--primary" (click)="addMatch()">
                    <lucide-icon [img]="ShoppingBagIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                    Add to Bag
                  </button>
                  <a [routerLink]="['/product', matchedProduct().slug]" class="btn btn--outline">
                    View Details
                    <lucide-icon [img]="ArrowRightIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
                  </a>
                  <button type="button" class="reset-btn" (click)="showResult.set(false)">
                    <lucide-icon [img]="ResetIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .finder-card {
      border: 1px solid rgba(184, 149, 75, 0.35);
      padding: clamp(2rem, 4.5vw, 3.5rem);
      box-shadow: var(--shadow-card);
    }

    .finder-steps {
      display: flex;
      flex-direction: column;
      gap: 2.25rem;
    }

    .step-tag {
      display: block;
      font-family: var(--font-display);
      font-size: 0.72rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 1rem;
    }

    .choice-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.85rem;
    }

    .choice-grid--3 {
      grid-template-columns: repeat(3, 1fr);
    }

    .choice-pill {
      text-align: left;
      padding: 1.15rem 1.2rem;
      background-color: rgba(255, 255, 255, 0.88);
      border: 1px solid rgba(184, 149, 75, 0.28);
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      transition: all var(--transition-fast);
    }

    .choice-pill strong {
      font-family: var(--font-serif);
      font-size: 1.25rem;
      font-weight: 500;
      color: var(--color-black);
    }

    .choice-pill small {
      font-size: 0.74rem;
      color: var(--color-muted);
      line-height: 1.4;
    }

    .choice-pill:hover {
      border-color: var(--color-gold);
      transform: translateY(-2px);
    }

    .choice-pill.is-active {
      background-color: var(--color-black);
      border-color: var(--color-black);
    }

    .choice-pill.is-active strong {
      color: var(--color-champagne);
    }

    .choice-pill.is-active small {
      color: rgba(255, 255, 255, 0.78);
    }

    .finder-action {
      text-align: center;
      padding-top: 0.5rem;
    }

    .finder-result {
      display: grid;
      grid-template-columns: 0.8fr 1.2fr;
      gap: clamp(1.75rem, 4vw, 3rem);
      align-items: center;
      animation: fadeUpResult 0.55s var(--ease-luxury) both;
    }

    @keyframes fadeUpResult {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .result-img {
      aspect-ratio: 4 / 5;
      overflow: hidden;
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.35);
      box-shadow: var(--shadow-soft);
    }

    .result-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .result-badges {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .match-score {
      font-size: 0.64rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .result-name {
      color: #3E2B52;
    }

    .result-cat {
      font-size: 0.74rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-top: 0.3rem;
    }

    .result-reason {
      margin-top: 1rem;
      font-size: 0.94rem;
      line-height: 1.75;
      color: var(--color-charcoal);
    }

    .result-price {
      font-family: var(--font-serif);
      font-size: 1.85rem;
      font-weight: 500;
      color: var(--color-gold-dark);
      margin-top: 1.25rem;
    }

    .result-price span {
      font-family: var(--font-sans);
      font-size: 0.72rem;
      font-weight: 400;
      color: var(--color-muted);
    }

    .result-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.8rem;
      margin-top: 1.65rem;
    }

    .reset-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.68rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--color-muted);
      padding: 0.5rem 0.25rem;
      transition: color var(--transition-fast);
    }

    .reset-btn:hover {
      color: var(--color-gold-dark);
    }

    @media (max-width: 820px) {
      .choice-grid,
      .choice-grid--3 {
        grid-template-columns: repeat(2, 1fr);
      }

      .finder-result {
        grid-template-columns: 1fr;
      }

      .result-img {
        max-width: 280px;
        margin: 0 auto;
      }
    }

    @media (max-width: 600px) {
      .finder-card {
        padding: 1.5rem 1rem;
      }

      .choice-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.55rem;
      }

      .choice-grid--3 {
        grid-template-columns: repeat(2, 1fr);
      }

      .choice-grid--3 .choice-pill:last-child {
        grid-column: 1 / -1;
      }

      .choice-pill {
        padding: 0.85rem 0.75rem;
      }

      .choice-pill strong {
        font-size: 1.02rem;
      }

      .choice-pill small {
        font-size: 0.66rem;
      }

      .result-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.6rem;
      }

      .result-actions .btn {
        width: 100%;
        padding: 0.82rem 0.5rem;
        font-size: 0.58rem;
      }

      .reset-btn {
        grid-column: 1 / -1;
        justify-content: center;
      }
    }
  `],
})
export class ScentFinderComponent {
  readonly cart = inject(CartService);

  readonly SparklesIcon = Sparkles;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly ArrowRightIcon = ArrowRight;
  readonly ResetIcon = RotateCcw;

  readonly mood = signal<MoodChoice>('signature');
  readonly style = signal<StyleChoice>('lavender');
  readonly showResult = signal(false);

  readonly moodOptions: { id: MoodChoice; label: string; desc: string }[] = [
    { id: 'signature', label: 'Signature Statement', desc: 'Memorable house icon' },
    { id: 'evening', label: 'Evening Poise', desc: 'Refined night presence' },
    { id: 'everyday', label: 'Daylight Minimal', desc: 'Clean everyday luxury' },
    { id: 'gifting', label: 'Gift-Ready Box', desc: 'Unforgettable unboxing' },
  ];

  readonly styleOptions: { id: StyleChoice; label: string; desc: string }[] = [
    { id: 'lavender', label: 'Lavender & Silver', desc: 'Soft poetic elegance' },
    { id: 'gold', label: 'Warm Champagne Gold', desc: 'Classic Arabian glow' },
    { id: 'minimal', label: 'Monochrome Glass', desc: 'Architectural restraint' },
  ];

  readonly matchedProduct = computed<Product>(() => {
    const m = this.mood();
    const s = this.style();
    if (m === 'signature' || m === 'gifting' || s === 'lavender') {
      return PRODUCTS.find((p) => p.id === 'purple-oud') ?? PRODUCTS[0];
    }
    if (s === 'gold' && m === 'evening') {
      return PRODUCTS.find((p) => p.id === 'gucci-oud') ?? PRODUCTS[0];
    }
    if (m === 'everyday' && s === 'minimal') {
      return PRODUCTS.find((p) => p.id === 'blue-channel') ?? PRODUCTS[0];
    }
    if (s === 'gold') {
      return PRODUCTS.find((p) => p.id === 'bvrning-oudh') ?? PRODUCTS[0];
    }
    return PRODUCTS.find((p) => p.id === 'white-musk') ?? PRODUCTS[0];
  });

  readonly matchReason = computed(() => {
    const prod = this.matchedProduct();
    return `${prod.name} is featured in our official Al-Mohammad Perfume lineup — housed in our signature rectangular flacon with crowned gold monogram, black textured cap, and white-and-gold geometric diamond packaging.`;
  });

  revealMatch(): void {
    this.showResult.set(true);
  }

  addMatch(): void {
    const prod = this.matchedProduct();
    this.cart.addToBag(prod, prod.sizes[0], 1);
    this.cart.openDrawer();
  }
}
