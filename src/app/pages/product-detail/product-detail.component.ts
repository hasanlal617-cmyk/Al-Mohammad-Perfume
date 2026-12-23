import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArrowLeft, Info, LucideAngularModule, Minus, Plus, ShieldCheck, ShoppingBag, Star } from 'lucide-angular';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductGalleryComponent } from '../../components/product-gallery/product-gallery.component';
import { BRAND_IDENTITY, PRODUCTS } from '../../data/catalog.data';
import { Product, ProductSize } from '../../models/product.model';
import { AnimationService } from '../../services/animation.service';
import { CartService } from '../../services/cart.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule, ProductGalleryComponent, ProductCardComponent],
  template: `
    <div #pageRoot class="pd-page">
      <div class="container">
        <!-- Breadcrumb -->
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a routerLink="/collections" class="crumb-back">
            <lucide-icon [img]="ArrowLeftIcon" [size]="15" [strokeWidth]="1.5"></lucide-icon>
            Back to Collections
          </a>
          <span class="crumb-sep">/</span>
          <a [routerLink]="['/collections', product().collectionSlug]">{{ product().category }}</a>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">{{ product().name }}</span>
        </nav>

        <!-- Product Main Layout -->
        <div class="pd-grid">
          <div class="pd-gallery-col">
            <app-product-gallery
              [images]="product().images"
              [altText]="product().name + ' by Al-Mohammad Perfume'"
              [accentTheme]="product().accentTheme"
            />
          </div>

          <div class="pd-info-col">
            <div class="pd-badges">
              @if (product().isBestSeller) {
                <span class="badge badge--verified">Our Best Perfumes</span>
              } @else {
                <span class="badge badge--demo">Our Premium Perfumes</span>
              }
              <span class="pd-cat">{{ product().category }}</span>
            </div>

            <h1 class="heading-xl pd-title">{{ product().name }}</h1>
            <p class="pd-subtitle">{{ product().subtitle }}</p>

            <div class="pd-price-row">
              <strong class="pd-price">{{ cart.formatInr(selectedSize().priceInr) }}</strong>
              <span class="pd-rating">
                <lucide-icon [img]="StarIcon" [size]="14" [strokeWidth]="1.6" class="gold-star"></lucide-icon>
                {{ product().rating.toFixed(1) }}
                <small>({{ product().reviewCount }} demo ratings)</small>
              </span>
            </div>

            <div class="gold-divider gold-divider--left">
              <span class="gold-divider__line"></span>
              <span class="gold-divider__diamond"></span>
              <span class="gold-divider__line"></span>
            </div>

            <p class="pd-desc">{{ product().longDescription }}</p>

            <!-- Size Selector -->
            <div class="pd-option">
              <div class="pd-option__head">
                <span class="option-label">Select Size</span>
                <span class="option-meta">{{ selectedSize().flOz }}</span>
              </div>
              <div class="size-grid">
                @for (size of product().sizes; track size.label) {
                  <button
                    type="button"
                    class="size-btn"
                    [class.is-active]="size.label === selectedSize().label"
                    (click)="selectSize(size)"
                  >
                    <strong>{{ size.label }}</strong>
                    <span>{{ cart.formatInr(size.priceInr) }}</span>
                  </button>
                }
              </div>
            </div>

            <!-- Quantity & Add to Bag -->
            <div class="pd-buy-row">
              <div class="qty-control" aria-label="Quantity selector">
                <button type="button" (click)="changeQty(-1)" aria-label="Decrease quantity">
                  <lucide-icon [img]="MinusIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                </button>
                <span>{{ quantity() }}</span>
                <button type="button" (click)="changeQty(1)" aria-label="Increase quantity">
                  <lucide-icon [img]="PlusIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                </button>
              </div>

              <button type="button" class="btn btn--primary pd-add-btn" (click)="addToBag()">
                <lucide-icon [img]="ShoppingBagIcon" [size]="16" [strokeWidth]="1.6"></lucide-icon>
                Add to Bag — {{ cart.formatInr(selectedSize().priceInr * quantity()) }}
              </button>
            </div>

            <p class="pd-price-note">
              <lucide-icon [img]="InfoIcon" [size]="14" [strokeWidth]="1.5"></lucide-icon>
              <span>Official pricing in INR · Tap below to confirm stock &amp; order directly on WhatsApp.</span>
            </p>

            <a
              [href]="whatsAppOrderUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--whatsapp pd-wa-btn"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              Order on WhatsApp · {{ brand.whatsappDisplay }}
            </a>

            <!-- Fragrance Notes Pyramid -->
            <div class="notes-card">
              <div class="notes-head">
                <h2 class="notes-title">Olfactory Pyramid</h2>
                <span class="badge badge--verified">Eau de Parfum</span>
              </div>

              <div class="notes-grid">
                <div class="note-tier">
                  <span class="note-label">Top Notes</span>
                  <ul class="note-list">
                    @for (note of product().notes.top; track note) {
                      <li>{{ note }}</li>
                    }
                  </ul>
                </div>
                <div class="note-tier">
                  <span class="note-label">Heart Notes</span>
                  <ul class="note-list">
                    @for (note of product().notes.heart; track note) {
                      <li>{{ note }}</li>
                    }
                  </ul>
                </div>
                <div class="note-tier">
                  <span class="note-label">Base Notes</span>
                  <ul class="note-list">
                    @for (note of product().notes.base; track note) {
                      <li>{{ note }}</li>
                    }
                  </ul>
                </div>
              </div>
            </div>

            <!-- Specifications -->
            <div class="specs-list">
              <h2 class="specs-title">Presentation &amp; Specifications</h2>
              <dl>
                @for (spec of product().specs; track spec.label) {
                  <div class="spec-row">
                    <dt>{{ spec.label }}</dt>
                    <dd [class.is-placeholder]="spec.placeholder">{{ spec.value }}</dd>
                  </div>
                }
              </dl>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <section class="section section--ivory related-section">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">You May Also Admire</span>
            <h2 class="heading-lg">Related Creations</h2>
          </header>

          <div class="related-grid">
            @for (rel of relatedProducts(); track rel.id) {
              <app-product-card [product]="rel" />
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .pd-page {
      padding-top: calc(var(--nav-height) + 1.5rem);
      background-color: var(--color-white);
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.65rem;
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 2.25rem;
    }

    .crumb-back {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--color-gold-dark);
      transition: opacity var(--transition-fast);
    }

    .crumb-back:hover {
      opacity: 0.7;
    }

    .crumb-current {
      color: var(--color-black);
      font-weight: 500;
    }

    .pd-grid {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: clamp(2.5rem, 5vw, 5rem);
      padding-bottom: clamp(4rem, 7vw, 6rem);
      align-items: start;
    }

    .pd-grid > * {
      min-width: 0;
    }

    .pd-gallery-col {
      position: sticky;
      top: calc(var(--nav-height) + 1.5rem);
    }

    .pd-badges {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.85rem;
    }

    .pd-cat {
      font-size: 0.68rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .pd-title {
      margin-top: 1rem;
      font-size: clamp(2.4rem, 4.5vw, 3.8rem);
    }

    .pd-subtitle {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.25rem;
      color: var(--color-muted);
      margin-top: 0.3rem;
    }

    .pd-price-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-top: 1.25rem;
    }

    .pd-price {
      font-family: var(--font-serif);
      font-size: 2.1rem;
      font-weight: 500;
      color: var(--color-gold-dark);
    }

    .pd-rating {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.88rem;
      color: var(--color-charcoal);
    }

    .pd-rating small {
      color: var(--color-subtle);
    }

    .gold-star {
      color: var(--color-gold);
    }

    .pd-desc {
      font-size: 0.96rem;
      line-height: 1.85;
      color: var(--color-muted);
    }

    .pd-option {
      margin-top: 2rem;
    }

    .pd-option__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }

    .option-label {
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-black);
    }

    .option-meta {
      font-size: 0.75rem;
      color: var(--color-gold-dark);
    }

    .size-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.75rem;
    }

    .size-btn {
      padding: 0.95rem 0.75rem;
      border: 1px solid rgba(184, 149, 75, 0.3);
      background-color: var(--color-ivory);
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      transition: all var(--transition-fast);
    }

    .size-btn strong {
      font-size: 0.86rem;
      font-weight: 500;
    }

    .size-btn span {
      font-size: 0.78rem;
      color: var(--color-muted);
    }

    .size-verified {
      font-size: 0.58rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #533A6E;
      margin-top: 0.15rem;
    }

    .size-btn:hover {
      border-color: var(--color-gold);
    }

    .size-btn.is-active {
      background-color: var(--color-white);
      border-color: var(--color-gold-dark);
      box-shadow: 0 0 0 1px var(--color-gold-dark);
    }

    .pd-buy-row {
      display: flex;
      gap: 1rem;
      margin-top: 1.75rem;
    }

    .qty-control {
      display: inline-flex;
      align-items: center;
      border: 1px solid rgba(184, 149, 75, 0.45);
      background-color: var(--color-ivory);
      height: 52px;
    }

    .qty-control button {
      width: 44px;
      height: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--transition-fast);
    }

    .qty-control button:hover {
      background-color: rgba(184, 149, 75, 0.15);
    }

    .qty-control span {
      min-width: 36px;
      text-align: center;
      font-size: 0.92rem;
      font-weight: 500;
    }

    .pd-add-btn {
      flex: 1;
      height: 52px;
    }

    .pd-price-note {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      margin-top: 0.9rem;
      font-size: 0.76rem;
      color: var(--color-subtle);
    }

    .pd-wa-btn {
      width: 100%;
      height: 50px;
      margin-top: 1rem;
      background-color: #1F7A4D;
      border: 1px solid #1F7A4D;
      color: var(--color-white);
    }

    .pd-wa-btn:hover {
      background-color: #18623E;
      border-color: #18623E;
      box-shadow: 0 10px 26px rgba(31, 122, 77, 0.25);
      transform: translateY(-2px);
    }

    .notes-card {
      margin-top: 2.25rem;
      padding: 1.75rem;
      background-color: var(--color-lavender-soft);
      border: 1px solid rgba(123, 96, 150, 0.22);
    }

    .notes-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1.35rem;
    }

    .notes-title {
      font-family: var(--font-serif);
      font-size: 1.55rem;
      font-weight: 400;
    }

    .notes-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.1rem;
    }

    .note-tier {
      background-color: rgba(255, 255, 255, 0.88);
      border: 1px solid rgba(184, 149, 75, 0.25);
      padding: 1.1rem 1rem;
    }

    .note-label {
      display: block;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 0.55rem;
    }

    .note-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      padding: 0;
      margin: 0;
    }

    .note-list li {
      font-family: var(--font-serif);
      font-size: 1.06rem;
      font-weight: 500;
      color: var(--color-charcoal);
      line-height: 1.35;
    }

    .specs-list {
      margin-top: 2.25rem;
    }

    .specs-title {
      font-family: var(--font-serif);
      font-size: 1.5rem;
      font-weight: 400;
      margin-bottom: 1rem;
    }

    .spec-row {
      display: grid;
      grid-template-columns: 160px 1fr;
      gap: 1rem;
      padding: 0.8rem 0;
      border-bottom: 1px solid var(--color-border-light);
      font-size: 0.86rem;
    }

    .spec-row dt {
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .spec-row dd {
      color: var(--color-charcoal);
    }

    .spec-row dd.is-placeholder {
      color: var(--color-subtle);
      font-style: italic;
    }

    .related-section {
      border-top: 1px solid var(--color-border-light);
    }

    .related-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    @media (max-width: 960px) {
      .pd-grid {
        grid-template-columns: 1fr;
      }

      .pd-gallery-col {
        position: static;
      }

      .related-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }
    }

    @media (max-width: 640px) {
      .size-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 0.5rem;
      }

      .size-btn {
        padding: 0.7rem 0.35rem;
      }

      .size-btn strong {
        font-size: 0.78rem;
      }

      .size-btn span {
        font-size: 0.7rem;
      }

      .notes-grid {
        grid-template-columns: 1fr;
        gap: 0.6rem;
      }

      .note-tier {
        display: grid;
        grid-template-columns: 92px 1fr;
        align-items: baseline;
        gap: 0.5rem;
        padding: 0.75rem 0.85rem;
      }

      .note-list {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 0.2rem 0.6rem;
      }

      .note-list li {
        font-size: 0.96rem;
      }

      .note-list li:not(:last-child)::after {
        content: '·';
        margin-left: 0.6rem;
        color: var(--color-gold);
      }

      .note-label {
        margin-bottom: 0;
      }

      .related-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.7rem;
      }

      .pd-buy-row {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 0.65rem;
      }

      .qty-control {
        height: 48px;
      }

      .qty-control button {
        width: 34px;
      }

      .pd-add-btn {
        height: 48px;
        padding: 0.75rem 0.65rem;
        font-size: 0.62rem;
        letter-spacing: 0.12em;
      }

      .spec-row {
        grid-template-columns: 120px 1fr;
        gap: 0.6rem;
        font-size: 0.8rem;
      }
    }
  `],
})
export class ProductDetailComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;

  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  readonly cart = inject(CartService);

  private cleanup?: () => void;

  readonly ArrowLeftIcon = ArrowLeft;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly StarIcon = Star;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly ShieldIcon = ShieldCheck;
  readonly InfoIcon = Info;

  readonly brand = BRAND_IDENTITY;
  readonly product = signal<Product>(PRODUCTS[0]);
  readonly selectedSize = signal<ProductSize>(PRODUCTS[0].sizes[0]);
  readonly quantity = signal<number>(1);

  readonly whatsAppOrderUrl = computed(() => {
    const p = this.product();
    const s = this.selectedSize();
    const q = this.quantity();
    const total = this.cart.formatInr(s.priceInr * q);
    const msg = `Assalamu Alaikum AL-MOHAMMAD PERFUME, I would like to order:\n\n• Perfume: ${p.name}\n• Size: ${s.label}\n• Quantity: ${q}\n• Est. Price: ${total}\n\nPlease confirm availability and delivery details.`;
    return `https://wa.me/${this.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  });

  readonly relatedProducts = computed(() =>
    PRODUCTS.filter((p) => p.id !== this.product().id).slice(0, 4)
  );

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      const found = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
      this.product.set(found);
      this.selectedSize.set(found.sizes[0]);
      this.quantity.set(1);
      this.seo.updateMeta(found.name, found.shortDescription);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  selectSize(size: ProductSize): void {
    this.selectedSize.set(size);
  }

  changeQty(delta: number): void {
    this.quantity.update((q) => Math.max(1, Math.min(20, q + delta)));
  }

  addToBag(): void {
    this.cart.addToBag(this.product(), this.selectedSize(), this.quantity());
    this.cart.openDrawer();
  }
}
