import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, Compass, Gem, LucideAngularModule, Package, Sparkles, Star } from 'lucide-angular';
import { CollectionCardComponent } from '../../components/collection-card/collection-card.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { InstagramShowcaseComponent } from '../../components/instagram-showcase/instagram-showcase.component';
import { NewsletterComponent } from '../../components/newsletter/newsletter.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ScentFinderComponent } from '../../components/scent-finder/scent-finder.component';
import { ScentRitualComponent } from '../../components/scent-ritual/scent-ritual.component';
import { SignatureMarqueeComponent } from '../../components/signature-marquee/signature-marquee.component';
import {
  BRAND_IDENTITY,
  BRAND_PILLARS,
  COLLECTIONS,
  DEMO_TESTIMONIALS,
  PRODUCTS,
} from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';
import { CartService } from '../../services/cart.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule,
    HeroComponent,
    SignatureMarqueeComponent,
    ScentRitualComponent,
    ScentFinderComponent,
    InstagramShowcaseComponent,
    CollectionCardComponent,
    ProductCardComponent,
    NewsletterComponent,
  ],
  template: `
    <div #pageRoot class="home-page">
      <!-- 1. Cinematic Hero -->
      <app-hero />

      <!-- 1b. Signature Champagne-Gold Marquee Ribbon -->
      <app-signature-marquee />

      <!-- 2. Brand Introduction -->
      <section class="section section--white intro-section">
        <div class="container">
          <div class="intro-grid">
            <div class="intro-copy" data-reveal>
              <span class="eyebrow eyebrow--left">The House of Al-Mohammad</span>
              <h2 class="heading-lg intro-title">
                More Than a Fragrance.<br />
                <em>It’s an Identity.</em>
              </h2>
              <div class="gold-divider gold-divider--left" data-gold-line>
                <span class="gold-divider__line"></span>
                <span class="gold-divider__diamond"></span>
                <span class="gold-divider__line"></span>
              </div>
              <p class="lead">
                Founded on quiet Arabian refinement, AL-MOHAMMAD PERFUME pairs crisp white architecture, champagne-gold geometric craft, and evocative fragrance design. Every bottle is created to feel poised in the hand and unforgettable in presence.
              </p>
              <p class="intro-body">
                From the crowned gold monogram embossed on each cap to the diamond-lattice presentation box, every detail expresses our promise: <em>“{{ brand.tagline }}.”</em>
              </p>
              <a routerLink="/about" class="btn btn--ghost intro-cta">
                Read Our Philosophy
                <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.5"></lucide-icon>
              </a>
            </div>

            <div class="intro-media" data-image-reveal>
              <div class="intro-media__frame">
                <img
                  src="images/products/purple-oud-box.webp"
                  alt="Al-Mohammad Perfume white packaging box with champagne-gold geometric diamond lattice"
                  loading="lazy"
                />
              </div>
              <div class="intro-media__secondary">
                <img
                  src="images/products/purple-oud-cap.webp"
                  alt="Close-up of knurled matte-black bottle cap embossed with Al-Mohammad monogram"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Signature Featured Product — PURPLE OUD -->
      <section class="section diamond-lattice-lavender featured-section">
        <div class="container">
          <div class="featured-grid">
            <div class="featured-visual" data-image-reveal>
              <div class="featured-visual__card">
                <img
                  src="images/perfumes/purple-oud.webp"
                  alt="Purple Oud Eau de Parfum bottle beside white-gold diamond box"
                  loading="lazy"
                />
              </div>
              <div class="featured-visual__inset">
                <img
                  src="images/products/purple-oud-cap.webp"
                  alt="Knurled matte-black cap embossed with Al-Mohammad gold monogram"
                  loading="lazy"
                />
              </div>
            </div>

            <div class="featured-copy" data-reveal>
              <span class="badge badge--verified">Our Best Perfumes · Spotlight</span>
              <h2 class="heading-xl featured-title">Purple Oud</h2>
              <p class="featured-sub">Eau de Parfum · {{ purpleOud.category }}</p>

              <div class="gold-divider gold-divider--left" data-gold-line>
                <span class="gold-divider__line"></span>
                <span class="gold-divider__diamond"></span>
                <span class="gold-divider__line"></span>
              </div>

              <p class="lead">{{ purpleOud.shortDescription }}</p>

              <div class="featured-specs">
                <div class="spec-item">
                  <span class="spec-label">Standard Volume</span>
                  <span class="spec-value">20ml · 0.68 FL.OZ</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Also Available</span>
                  <span class="spec-value">50ml · 100ml</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Indicative Price</span>
                  <span class="spec-value price-gold">{{ cart.formatInr(purpleOud.priceInr) }}*</span>
                </div>
              </div>

              <p class="featured-disclaimer">
                *Retail pricing and olfactory notes can be updated with final confirmed specifications.
              </p>

              <div class="featured-actions">
                <a [routerLink]="['/product', purpleOud.slug]" class="btn btn--primary">
                  View Product
                  <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                </a>
                <button type="button" class="btn btn--outline" (click)="addPurpleOud()">
                  Add 20ml to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3b. Interactive Unboxing & Wearing Ritual -->
      <app-scent-ritual />

      <!-- 4. Our Collections -->
      <section class="section section--white">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">Curated Wardrobe</span>
            <h2 class="heading-lg">Our Collections</h2>
            <p class="lead">
              Six refined fragrance universes designed to guide you from signature oud expressions to luminous everyday elegance.
            </p>
          </header>

          <div class="collections-grid" data-stagger-group>
            @for (col of collections; track col.slug) {
              <div data-stagger-item>
                <app-collection-card [collection]="col" />
              </div>
            }
          </div>
        </div>
      </section>

      <!-- 5. Official 18-Perfume Master Menu (Exact Brand List) -->
      <section class="section section--white menu-section">
        <div class="container container--narrow">
          <div class="menu-board diamond-lattice-bg" data-reveal>
            <div class="menu-board__head">
              <span class="menu-pill">Our Premium Perfumes</span>
              <span class="menu-pill menu-pill--best">Our Best Perfumes</span>
            </div>

            <div class="menu-columns">
              <div class="menu-col">
                @for (item of menuCol1; track item.slug) {
                  <a [routerLink]="['/product', item.slug]" class="menu-item">
                    <span class="menu-crown" aria-hidden="true">♛</span>
                    <span class="menu-name">{{ item.name }}</span>
                  </a>
                }
              </div>

              <div class="menu-col menu-col--bordered">
                @for (item of menuCol2; track item.slug) {
                  <a [routerLink]="['/product', item.slug]" class="menu-item">
                    <span class="menu-crown" aria-hidden="true">♛</span>
                    <span class="menu-name">{{ item.name }}</span>
                  </a>
                }
              </div>

              <div class="menu-col menu-col--best">
                <div class="menu-col-tag">Our Best Perfumes</div>
                @for (item of menuCol3; track item.slug) {
                  <a [routerLink]="['/product', item.slug]" class="menu-item menu-item--gold">
                    <span class="menu-crown" aria-hidden="true">♛</span>
                    <span class="menu-name">{{ item.name }}</span>
                  </a>
                }
              </div>
            </div>

            <div class="menu-board__foot">
              <a routerLink="/collections" class="btn btn--primary btn--sm">
                View All 18 Branded Bottles
                <lucide-icon [img]="ArrowRightIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 5b. Best Sellers Grid -->
      <section class="section section--ivory">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">Our Best Perfumes</span>
            <h2 class="heading-lg">Signature Best Sellers</h2>
            <p class="lead">
              Featuring all six favorites from our official lineup — <strong>F1, CR 7, G Forza, Purple Oud, Jaguar Black,</strong> and <strong>Gucci Oud</strong>.
            </p>
          </header>

          <div class="products-grid" data-stagger-group>
            @for (product of bestSellers; track product.id) {
              <div data-stagger-item>
                <app-product-card [product]="product" />
              </div>
            }
          </div>

          <div class="section-cta" data-reveal>
            <a routerLink="/best-sellers" class="btn btn--outline">
              Explore All Best Sellers
              <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
            </a>
          </div>
        </div>
      </section>

      <!-- 5b. Interactive Fragrance Matchmaker -->
      <app-scent-finder />

      <!-- 6. Why Choose Al-Mohammad -->
      <section class="section section--white pillars-section">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">The Standard</span>
            <h2 class="heading-lg">Why Choose Al-Mohammad?</h2>
          </header>

          <div class="pillars-grid" data-stagger-group>
            @for (pillar of pillars; track pillar.number) {
              <article class="pillar-card" data-stagger-item>
                <div class="pillar-card__top">
                  <span class="pillar-num">{{ pillar.number }}</span>
                  <span class="pillar-icon">
                    <lucide-icon [img]="getPillarIcon(pillar.icon)" [size]="22" [strokeWidth]="1.4"></lucide-icon>
                  </span>
                </div>
                <h3 class="pillar-title">{{ pillar.title }}</h3>
                <p class="pillar-desc">{{ pillar.description }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- 7. Brand Story Banner -->
      <section class="section story-section diamond-lattice-bg">
        <div class="container">
          <div class="story-grid">
            <div class="story-media" data-image-reveal>
              <img
                [src]="brand.atelierImage"
                alt="Sunlit luxury perfumery atelier table with raw agarwood chips, clear glass flacons, and champagne-gold dropper"
                loading="lazy"
              />
            </div>

            <div class="story-copy" data-reveal>
              <span class="eyebrow eyebrow--left">Craft &amp; Intention</span>
              <h2 class="heading-lg story-title">
                Crafted to Leave a<br />
                <em>Lasting Impression.</em>
              </h2>
              <div class="gold-divider gold-divider--left" data-gold-line>
                <span class="gold-divider__line"></span>
                <span class="gold-divider__diamond"></span>
                <span class="gold-divider__line"></span>
              </div>
              <p class="lead">
                True luxury is rarely loud. It lingers softly in the architecture of a room, in the weight of a glass bottle, in the shimmer of fine gold geometry catching morning light.
              </p>
              <p class="story-body">
                Every Al-Mohammad edition is imagined as an understated ritual — uniting heritage Arabian warmth with serene modern presentation.
              </p>
              <a routerLink="/about" class="btn btn--primary">
                Discover Our Story
                <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Testimonials (Clearly Marked Demo Reviews) -->
      <section class="section section--white">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">Reflections</span>
            <h2 class="heading-lg">Words From Our Guests</h2>
            <p class="lead">
              Preview customer testimonial layout below — sample reviews are clearly marked as demo content.
            </p>
          </header>

          <div class="testimonials-grid" data-stagger-group>
            @for (review of testimonials; track review.id) {
              <article class="review-card" data-stagger-item>
                <div class="review-top">
                  <div class="review-stars" [attr.aria-label]="review.rating + ' out of 5 stars'">
                    @for (s of [1,2,3,4,5]; track s) {
                      <lucide-icon [img]="StarIcon" [size]="13" [strokeWidth]="1.6" class="gold-star"></lucide-icon>
                    }
                  </div>
                  <span class="badge badge--demo">Demo Review</span>
                </div>
                <blockquote class="review-quote">“{{ review.quote }}”</blockquote>
                <div class="review-author">
                  <strong>{{ review.author }}</strong>
                  <span>{{ review.city }} · {{ review.productName }}</span>
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- 8b. Verified Instagram Journal -->
      <app-instagram-showcase />

      <!-- 9. Newsletter -->
      <app-newsletter />
    </div>
  `,
  styles: [`
    /* Intro Section */
    .intro-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: clamp(2.5rem, 6vw, 5.5rem);
    }

    .intro-title {
      margin-top: 0.9rem;
    }

    .intro-title em,
    .story-title em {
      font-style: italic;
      color: var(--color-gold-dark);
      font-weight: 300;
    }

    .intro-body,
    .story-body {
      margin-top: 1rem;
      font-size: 0.95rem;
      line-height: 1.85;
      color: var(--color-muted);
    }

    .intro-body em {
      font-family: var(--font-serif);
      font-size: 1.12rem;
      color: var(--color-gold-dark);
    }

    .intro-cta {
      margin-top: 1.8rem;
    }

    .intro-media {
      position: relative;
      padding-bottom: 3.5rem;
      padding-left: 2.5rem;
    }

    .intro-media__frame {
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.25);
      background-color: var(--color-ivory);
      aspect-ratio: 4 / 5;
      box-shadow: var(--shadow-soft);
    }

    .intro-media__frame img,
    .intro-media__secondary img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .intro-media__secondary {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 44%;
      aspect-ratio: 1 / 1.05;
      overflow: hidden;
      border: 6px solid var(--color-white);
      box-shadow: var(--shadow-float);
    }

    /* Featured Purple Oud */
    .featured-section {
      border-top: 1px solid rgba(184, 149, 75, 0.18);
      border-bottom: 1px solid rgba(184, 149, 75, 0.18);
    }

    .featured-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: clamp(2.5rem, 6vw, 5.5rem);
    }

    .featured-visual {
      position: relative;
      padding-right: 3rem;
      padding-bottom: 2.5rem;
    }

    .featured-visual__card {
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.34);
      background-color: var(--color-white);
      box-shadow: 0 26px 65px rgba(101, 74, 130, 0.15);
    }

    .featured-visual__card img,
    .featured-visual__inset img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .featured-visual__inset {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 42%;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border: 6px solid var(--color-white);
      box-shadow: var(--shadow-float);
    }

    .featured-title {
      margin-top: 1rem;
      color: #3E2B52;
    }

    .featured-sub {
      font-size: 0.78rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-top: 0.45rem;
    }

    .featured-specs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
      margin-top: 2rem;
      padding: 1.35rem 0;
      border-top: 1px solid rgba(184, 149, 75, 0.28);
      border-bottom: 1px solid rgba(184, 149, 75, 0.28);
    }

    .spec-label {
      display: block;
      font-size: 0.6rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 0.3rem;
    }

    .spec-value {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--color-black);
    }

    .price-gold {
      font-family: var(--font-serif);
      font-size: 1.35rem;
      color: var(--color-gold-dark);
    }

    .featured-disclaimer {
      font-size: 0.74rem;
      color: var(--color-subtle);
      margin-top: 0.9rem;
    }

    .featured-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
      margin-top: 2rem;
    }

    /* Official 18-Perfume Master Menu Board */
    .menu-board {
      border: 1.5px solid rgba(184, 149, 75, 0.52);
      padding: clamp(2rem, 4vw, 3.25rem) clamp(1.5rem, 3.5vw, 3rem);
      box-shadow: var(--shadow-card);
      background-color: var(--color-ivory);
    }

    .menu-board__head {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2.25rem;
    }

    .menu-pill {
      padding: 0.65rem 1.85rem;
      background: linear-gradient(135deg, #2C2214 0%, #171717 100%);
      color: #E7D5A8;
      border: 1px solid var(--color-gold);
      font-family: var(--font-display);
      font-size: 0.78rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }

    .menu-pill--best {
      background: linear-gradient(135deg, var(--color-champagne) 0%, var(--color-gold-dark) 100%);
      color: var(--color-white);
      border-color: var(--color-gold-dark);
    }

    .menu-columns {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .menu-col {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      padding: 0.5rem 1rem;
    }

    .menu-col--bordered {
      border-left: 1px solid rgba(184, 149, 75, 0.35);
      border-right: 1px solid rgba(184, 149, 75, 0.35);
    }

    .menu-col-tag {
      display: none;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 0.25rem;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.55rem 0.65rem;
      border-radius: var(--radius-sm);
      transition: background-color var(--transition-fast), transform var(--transition-fast);
    }

    .menu-item:hover {
      background-color: rgba(255, 255, 255, 0.88);
      transform: translateX(4px);
    }

    .menu-crown {
      color: var(--color-gold);
      font-size: 1.05rem;
      line-height: 1;
      flex-shrink: 0;
    }

    .menu-name {
      font-family: var(--font-serif);
      font-size: 1.38rem;
      font-weight: 500;
      color: var(--color-black);
      letter-spacing: 0.02em;
    }

    .menu-item--gold .menu-name {
      color: #3E2B52;
    }

    .menu-board__foot {
      text-align: center;
      margin-top: 2.25rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(184, 149, 75, 0.28);
    }

    /* Grids */
    .collections-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: clamp(1.25rem, 2.5vw, 2rem);
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: clamp(1.25rem, 2.5vw, 2rem);
    }

    .section-cta {
      text-align: center;
      margin-top: 3.25rem;
    }

    /* Pillars */
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .pillar-card {
      padding: 2.2rem 1.75rem;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.2);
      transition: transform var(--transition-med), border-color var(--transition-med), box-shadow var(--transition-med);
    }

    .pillar-card:hover {
      transform: translateY(-5px);
      border-color: var(--color-gold);
      box-shadow: var(--shadow-soft);
      background-color: var(--color-white);
    }

    .pillar-card__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.6rem;
    }

    .pillar-num {
      font-family: var(--font-serif);
      font-size: 1.35rem;
      color: var(--color-champagne);
      letter-spacing: 0.08em;
    }

    .pillar-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gold-dark);
    }

    .pillar-title {
      font-family: var(--font-serif);
      font-size: 1.45rem;
      font-weight: 400;
      line-height: 1.25;
      margin-bottom: 0.7rem;
    }

    .pillar-desc {
      font-size: 0.88rem;
      line-height: 1.75;
      color: var(--color-muted);
    }

    /* Brand Story */
    .story-section {
      border-top: 1px solid rgba(184, 149, 75, 0.2);
      border-bottom: 1px solid rgba(184, 149, 75, 0.2);
    }

    .story-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      align-items: center;
      gap: clamp(2.5rem, 5vw, 4.5rem);
    }

    .story-media {
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.3);
      box-shadow: var(--shadow-card);
    }

    .story-media img {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }

    .story-title {
      margin-top: 0.9rem;
    }

    .story-copy .btn {
      margin-top: 2rem;
    }

    /* Testimonials */
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.75rem;
    }

    .review-card {
      padding: 2.25rem 2rem;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.2);
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .review-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .review-stars {
      display: inline-flex;
      gap: 0.2rem;
    }

    .gold-star {
      color: var(--color-gold);
    }

    .review-quote {
      font-family: var(--font-serif);
      font-size: 1.28rem;
      font-style: italic;
      line-height: 1.6;
      color: var(--color-charcoal);
      flex: 1;
    }

    .review-author strong {
      display: block;
      font-size: 0.88rem;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .review-author span {
      font-size: 0.78rem;
      color: var(--color-muted);
    }

    @media (max-width: 1080px) {
      .pillars-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .collections-grid,
      .products-grid,
      .testimonials-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 900px) {
      .intro-grid,
      .featured-grid,
      .story-grid {
        grid-template-columns: 1fr;
      }

      .intro-media {
        order: -1;
        padding-left: 1.5rem;
        padding-bottom: 2.5rem;
      }

      .featured-visual {
        padding-right: 1.5rem;
      }

      .featured-specs {
        grid-template-columns: repeat(3, 1fr);
        gap: 0.75rem;
      }

      .menu-columns {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.9rem;
      }

      .menu-col {
        padding: 0.25rem 0.4rem;
      }

      .menu-col--bordered {
        border-right: none;
        border-left: 1px solid rgba(184, 149, 75, 0.3);
        padding-left: 0.85rem;
      }

      .menu-col--best {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.5rem 0.9rem;
        border-top: 1px solid rgba(184, 149, 75, 0.35);
        padding-top: 1rem;
        margin-top: 0.25rem;
      }

      .menu-col-tag {
        display: block;
        grid-column: 1 / -1;
        text-align: center;
      }
    }

    @media (max-width: 640px) {
      .intro-media {
        padding-left: 1.1rem;
        padding-bottom: 1.75rem;
      }

      .featured-visual {
        padding-right: 1.1rem;
        padding-bottom: 1.75rem;
      }

      .collections-grid,
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.7rem;
      }

      .pillars-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.7rem;
      }

      .pillar-card {
        padding: 1.25rem 0.95rem;
      }

      .pillar-card__top {
        margin-bottom: 0.85rem;
      }

      .pillar-icon {
        width: 34px;
        height: 34px;
      }

      .pillar-title {
        font-size: 1.12rem;
        margin-bottom: 0.4rem;
      }

      .pillar-desc {
        font-size: 0.76rem;
        line-height: 1.5;
      }

      .menu-board {
        padding: 1.5rem 0.95rem;
      }

      .menu-board__head {
        margin-bottom: 1.4rem;
        gap: 0.5rem;
      }

      .menu-pill {
        padding: 0.48rem 1rem;
        font-size: 0.62rem;
        letter-spacing: 0.16em;
      }

      .menu-item {
        gap: 0.45rem;
        padding: 0.38rem 0.25rem;
      }

      .menu-name {
        font-size: 1.06rem;
      }

      .featured-specs {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.85rem;
        padding: 1rem 0;
      }

      .featured-specs .spec-item:last-child {
        grid-column: 1 / -1;
        padding-top: 0.65rem;
        border-top: 1px solid rgba(184, 149, 75, 0.2);
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }

      .featured-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.65rem;
      }

      .featured-actions .btn {
        width: 100%;
        padding: 0.85rem 0.6rem;
        font-size: 0.6rem;
        letter-spacing: 0.12em;
      }

      .testimonials-grid {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        gap: 0.85rem;
        padding-bottom: 0.5rem;
        margin: 0 -0.95rem;
        padding-left: 0.95rem;
        padding-right: 0.95rem;
        scrollbar-width: none;
      }

      .testimonials-grid::-webkit-scrollbar {
        display: none;
      }

      .testimonials-grid > .review-card {
        flex: 0 0 82%;
        scroll-snap-align: center;
      }

      .review-card {
        padding: 1.5rem 1.25rem;
        height: 100%;
      }

      .review-quote {
        font-size: 1.08rem;
      }

      .section-cta {
        margin-top: 2rem;
      }
    }
  `],
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;

  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  readonly cart = inject(CartService);

  private cleanup?: () => void;

  readonly brand = BRAND_IDENTITY;
  readonly collections = COLLECTIONS;
  readonly purpleOud = PRODUCTS.find((p) => p.id === 'purple-oud') ?? PRODUCTS[0];
  readonly bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);
  readonly menuCol1 = [
    { name: 'French 2000', slug: 'french-2000' },
    { name: 'NooR', slug: 'noor' },
    { name: 'Royal Nadisa', slug: 'royal-nadisa' },
    { name: 'Bvrning Oudh', slug: 'bvrning-oudh' },
    { name: 'Aqva D1 Dzo', slug: 'aqva-d1-dzo' },
    { name: 'CWI', slug: 'cwi' },
  ];
  readonly menuCol2 = [
    { name: 'Real XX', slug: 'real-xx' },
    { name: 'Blue Channel', slug: 'blue-channel' },
    { name: 'Polo Sports', slug: 'polo-sports' },
    { name: 'E Legend', slug: 'e-legend' },
    { name: 'Bright Crystal', slug: 'bright-crystal' },
    { name: 'White Musk', slug: 'white-musk' },
  ];
  readonly menuCol3 = [
    { name: 'F1', slug: 'f1' },
    { name: 'CR 7', slug: 'cr-7' },
    { name: 'G Forza', slug: 'g-forza' },
    { name: 'Purple Oud', slug: 'purple-oud' },
    { name: 'Jaguar Black', slug: 'jaguar-black' },
    { name: 'Gucci Oud', slug: 'gucci-oud' },
  ];
  readonly pillars = BRAND_PILLARS;
  readonly testimonials = DEMO_TESTIMONIALS;

  readonly ArrowRightIcon = ArrowRight;
  readonly StarIcon = Star;

  ngOnInit(): void {
    this.seo.updateMeta(
      'AL-MOHAMMAD PERFUME — The Essence of Elegance',
      'Discover AL-MOHAMMAD PERFUME, a luxury Arabian fragrance house featuring Purple Oud Eau de Parfum in white and champagne-gold geometric packaging.'
    );
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  addPurpleOud(): void {
    this.cart.addToBag(this.purpleOud, this.purpleOud.sizes[0], 1);
  }

  getPillarIcon(name: 'sparkles' | 'gem' | 'package' | 'compass') {
    switch (name) {
      case 'sparkles': return Sparkles;
      case 'gem': return Gem;
      case 'package': return Package;
      case 'compass': return Compass;
    }
  }
}
