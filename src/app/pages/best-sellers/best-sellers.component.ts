import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { NewsletterComponent } from '../../components/newsletter/newsletter.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PRODUCTS } from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-best-sellers',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule, ProductCardComponent, NewsletterComponent],
  template: `
    <div #pageRoot>
      <section class="page-hero diamond-lattice-bg">
        <div class="container">
          <span class="eyebrow">Signature Editions</span>
          <h1 class="heading-lg">Best Sellers</h1>
          <div class="gold-divider" data-gold-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead">
            <strong>Our Over Best Perfumes</strong> — featuring F1, CR 7, G Forza, Purple Oud, Jaguar Black, and Gucci Oud in our signature Al-Mohammad Perfume bottles.
          </p>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          <div class="bs-controls">
            <div class="bs-tabs">
              <button
                type="button"
                class="pill-btn"
                [class.is-active]="filterMode() === 'best'"
                (click)="filterMode.set('best')"
              >
                Our Best Perfumes (6)
              </button>
              <button
                type="button"
                class="pill-btn"
                [class.is-active]="filterMode() === 'all'"
                (click)="filterMode.set('all')"
              >
                Full Lineup (18)
              </button>
            </div>

            <div class="sort-wrap">
              <select [value]="sortBy()" (change)="onSort($event)" aria-label="Sort best sellers">
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div class="bs-grid">
            @for (product of displayedProducts(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>

          <div class="bs-spotlight diamond-lattice-lavender" data-reveal>
            <div>
              <span class="badge badge--demo">Signature Design</span>
              <h2 class="heading-md">Explore Purple Oud &amp; More</h2>
              <p>
                Every perfume in the Al-Mohammad lineup shares our signature crowned gold monogram, black textured cap, and white-and-gold diamond box.
              </p>
            </div>
            <a routerLink="/product/purple-oud" class="btn btn--primary">
              View Purple Oud
              <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
            </a>
          </div>
        </div>
      </section>

      <app-newsletter />
    </div>
  `,
  styles: [`
    .bs-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.25rem;
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--color-border-light);
    }

    .bs-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .pill-btn {
      padding: 0.55rem 1.15rem;
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      border: 1px solid rgba(184, 149, 75, 0.28);
      background-color: var(--color-ivory);
      color: var(--color-charcoal);
      transition: all var(--transition-fast);
    }

    .pill-btn.is-active {
      background-color: var(--color-black);
      border-color: var(--color-black);
      color: var(--color-white);
    }

    .sort-wrap select {
      padding: 0.55rem 1rem;
      border: 1px solid rgba(184, 149, 75, 0.35);
      background-color: var(--color-white);
      font-size: 0.78rem;
      letter-spacing: 0.08em;
      cursor: pointer;
    }

    .bs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: clamp(1.25rem, 2.5vw, 2rem);
    }

    .bs-spotlight {
      margin-top: 4rem;
      padding: clamp(2rem, 4vw, 3rem);
      border: 1px solid rgba(184, 149, 75, 0.3);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .bs-spotlight h2 {
      margin-top: 0.8rem;
    }

    .bs-spotlight p {
      max-width: 560px;
      margin-top: 0.45rem;
      font-size: 0.92rem;
      color: var(--color-muted);
    }

    @media (max-width: 980px) {
      .bs-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .bs-controls {
        flex-direction: column;
        align-items: stretch;
        gap: 0.85rem;
      }

      .bs-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.55rem;
      }

      .pill-btn {
        padding: 0.52rem 0.45rem;
        font-size: 0.58rem;
        letter-spacing: 0.1em;
        text-align: center;
      }

      .sort-wrap select {
        width: 100%;
      }

      .bs-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.7rem;
      }

      .bs-spotlight .btn {
        width: 100%;
      }
    }
  `],
})
export class BestSellersComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  private cleanup?: () => void;

  readonly ArrowRightIcon = ArrowRight;
  readonly filterMode = signal<'best' | 'all'>('best');
  readonly sortBy = signal<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  readonly displayedProducts = computed(() => {
    let list = this.filterMode() === 'best'
      ? PRODUCTS.filter((p) => p.isBestSeller)
      : [...PRODUCTS];
    const copy = [...list];
    switch (this.sortBy()) {
      case 'price-asc': return copy.sort((a, b) => a.priceInr - b.priceInr);
      case 'price-desc': return copy.sort((a, b) => b.priceInr - a.priceInr);
      case 'rating': return copy.sort((a, b) => b.rating - a.rating);
      default: return copy.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }
  });

  ngOnInit(): void {
    this.seo.updateMeta(
      'Best Sellers',
      'Shop AL-MOHAMMAD PERFUME best sellers including our verified signature Purple Oud Eau de Parfum.'
    );
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  onSort(event: Event): void {
    const val = (event.target as HTMLSelectElement).value as 'featured' | 'price-asc' | 'price-desc' | 'rating';
    this.sortBy.set(val);
  }
}
