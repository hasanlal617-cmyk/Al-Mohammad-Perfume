import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LucideAngularModule, SlidersHorizontal } from 'lucide-angular';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { COLLECTIONS, PRODUCTS } from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';
import { SeoService } from '../../services/seo.service';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule, ProductCardComponent],
  template: `
    <div #pageRoot>
      <section class="page-hero diamond-lattice-bg">
        <div class="container">
          <span class="eyebrow">Curated Catalog</span>
          <h1 class="heading-lg">{{ activeCollectionName() }}</h1>
          <div class="gold-divider" data-gold-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead">{{ activeCollectionDescription() }}</p>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          <!-- Filter & Sort Bar -->
          <div class="filter-bar">
            <div class="filter-pills" role="tablist" aria-label="Filter by collection">
              <a
                routerLink="/collections"
                class="pill-btn"
                [class.is-active]="activeSlug() === 'all'"
              >
                All
              </a>
              @for (col of collections; track col.slug) {
                <a
                  [routerLink]="['/collections', col.slug]"
                  class="pill-btn"
                  [class.is-active]="activeSlug() === col.slug"
                >
                  {{ col.name }}
                </a>
              }
            </div>

            <div class="sort-wrap">
              <lucide-icon [img]="FilterIcon" [size]="15" [strokeWidth]="1.5"></lucide-icon>
              <label for="sort-select" class="sr-only">Sort products</label>
              <select id="sort-select" [value]="sortBy()" (change)="onSortChange($event)">
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div class="catalog-notice">
            <span class="badge badge--demo">18 Perfumes · 20 / 50 / 100ml</span>
            <span class="result-count">{{ filteredProducts().length }} Creations</span>
          </div>

          <div class="products-grid">
            @for (product of filteredProducts(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .filter-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.25rem;
      padding-bottom: 1.75rem;
      border-bottom: 1px solid var(--color-border-light);
    }

    .filter-pills {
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
      border-radius: var(--radius-sm);
      transition: all var(--transition-fast);
    }

    .pill-btn:hover {
      border-color: var(--color-gold);
      color: var(--color-gold-dark);
    }

    .pill-btn.is-active {
      background-color: var(--color-black);
      border-color: var(--color-black);
      color: var(--color-white);
    }

    .sort-wrap {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.45rem 0.9rem;
      border: 1px solid rgba(184, 149, 75, 0.35);
      background-color: var(--color-white);
      color: var(--color-gold-dark);
    }

    .sort-wrap select {
      border: none;
      background: transparent;
      font-size: 0.78rem;
      letter-spacing: 0.08em;
      color: var(--color-black);
      cursor: pointer;
      outline: none;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }

    .catalog-notice {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin: 1.5rem 0 2.25rem;
    }

    .result-count {
      margin-left: auto;
      font-size: 0.72rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-muted);
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: clamp(1.25rem, 2.5vw, 2rem);
    }

    @media (max-width: 980px) {
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .filter-bar {
        flex-direction: column;
        align-items: stretch;
        gap: 0.9rem;
        padding-bottom: 1.25rem;
      }

      .filter-pills {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
        width: 100%;
      }

      .filter-pills .pill-btn:first-child {
        grid-column: 1 / -1;
      }

      .pill-btn {
        width: 100%;
        padding: 0.62rem 0.5rem;
        font-size: 0.62rem;
        letter-spacing: 0.13em;
        text-align: center;
        white-space: normal;
        line-height: 1.25;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .sort-wrap {
        width: 100%;
        justify-content: space-between;
        padding: 0.58rem 0.85rem;
      }

      .sort-wrap select {
        flex: 1;
        min-width: 0;
      }

      .catalog-notice {
        margin: 1rem 0 1.4rem;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.45rem 0.6rem;
      }

      .catalog-notice .badge {
        font-size: 0.54rem;
        letter-spacing: 0.09em;
        padding: 0.28rem 0.5rem;
      }

      .products-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.7rem;
      }

      .result-count {
        margin-left: 0;
        font-size: 0.62rem;
        letter-spacing: 0.13em;
        white-space: nowrap;
      }
    }
  `],
})
export class CollectionsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;

  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  private cleanup?: () => void;

  readonly collections = COLLECTIONS;
  readonly FilterIcon = SlidersHorizontal;

  readonly activeSlug = signal<string>('all');
  readonly sortBy = signal<SortKey>('featured');

  readonly activeCollectionName = computed(() => {
    const slug = this.activeSlug();
    if (slug === 'all') return 'Our Collections';
    return this.collections.find((c) => c.slug === slug)?.name ?? 'Our Collections';
  });

  readonly activeCollectionDescription = computed(() => {
    const slug = this.activeSlug();
    if (slug === 'all') {
      return 'Explore all 18 AL-MOHAMMAD PERFUME creations — every bottle crafted with our gold monogram crest, textured black cap, and white-gold diamond packaging.';
    }
    return this.collections.find((c) => c.slug === slug)?.description ?? '';
  });

  readonly filteredProducts = computed(() => {
    const slug = this.activeSlug();
    const list = slug === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.collectionSlug === slug);

    switch (this.sortBy()) {
      case 'price-asc':
        return list.sort((a, b) => a.priceInr - b.priceInr);
      case 'price-desc':
        return list.sort((a, b) => b.priceInr - a.priceInr);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      default:
        return list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? 'all';
      this.activeSlug.set(slug);
      this.seo.updateMeta(
        this.activeCollectionName(),
        this.activeCollectionDescription()
      );
    });
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortKey;
    this.sortBy.set(value);
  }
}
