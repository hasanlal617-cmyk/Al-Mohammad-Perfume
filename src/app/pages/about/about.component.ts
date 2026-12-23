import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, Compass, Gem, LucideAngularModule, Package, Sparkles } from 'lucide-angular';
import { NewsletterComponent } from '../../components/newsletter/newsletter.component';
import { BRAND_IDENTITY, BRAND_PILLARS } from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule, NewsletterComponent],
  template: `
    <div #pageRoot>
      <section class="page-hero diamond-lattice-bg">
        <div class="container">
          <span class="eyebrow">Our Heritage &amp; Vision</span>
          <h1 class="heading-lg">About Al-Mohammad Perfume</h1>
          <div class="gold-divider" data-gold-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead">
            A modern Arabian fragrance house anchored in restraint, radiance, and the belief that luxury lives in every quiet detail.
          </p>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          <div class="about-grid">
            <div class="about-copy" data-reveal>
              <span class="eyebrow eyebrow--left">The Brand Ethos</span>
              <h2 class="heading-lg about-title">“{{ brand.tagline }}”</h2>
              <p class="lead">
                Created with an editorial sensibility rarely found in everyday perfumery, AL-MOHAMMAD PERFUME celebrates clean luminous aesthetics: crisp white boxes, intricate champagne-gold diamond geometry, a crowned gold monogram, and honest rectangular glass flacons.
              </p>
              <p class="about-p">
                Our signature release — <strong>Purple Oud</strong> — sets the tone for the house. Subtle lavender translucency paired against a textured matte-black monogram cap creates an immediate visual harmony that feels effortlessly modern while honoring timeless Arabian presence.
              </p>
              <div class="about-actions">
                <a routerLink="/product/purple-oud" class="btn btn--primary">
                  Discover Purple Oud
                  <lucide-icon [img]="ArrowRightIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
                </a>
                <a routerLink="/collections" class="btn btn--outline">View Collections</a>
              </div>
            </div>

            <div class="about-visual" data-image-reveal>
              <img [src]="brand.atelierImage" alt="Al-Mohammad Perfume atelier craftsmanship scene" />
            </div>
          </div>
        </div>
      </section>

      <section class="section diamond-lattice-lavender craft-section">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">Signature Design Language</span>
            <h2 class="heading-lg">Details From the Packaging</h2>
            <p class="lead">Every visual element on our website reflects the real Purple Oud bottle and outer box presented by Al-Mohammad Perfume.</p>
          </header>

          <div class="craft-gallery" data-stagger-group>
            <article class="craft-card" data-stagger-item>
              <img src="images/products/purple-oud-box.webp" alt="White box with champagne-gold geometric diamond pattern" loading="lazy" />
              <div class="craft-card__info">
                <h3>White &amp; Gold Geometry</h3>
                <p>Clean white cardstock framed by fine metallic gold lines and repeating diamond star motifs.</p>
              </div>
            </article>

            <article class="craft-card" data-stagger-item>
              <img src="images/products/purple-oud-cap.webp" alt="Textured black cylindrical cap with embossed gold monogram" loading="lazy" />
              <div class="craft-card__info">
                <h3>Knurled Monogram Cap</h3>
                <p>Matte-black precision knurling topped with the recessed Al-Mohammad crowned “A” crest.</p>
              </div>
            </article>

            <article class="craft-card" data-stagger-item>
              <img src="images/products/purple-oud-macro.webp" alt="Transparent rectangular glass bottle showing lavender fragrance liquid" loading="lazy" />
              <div class="craft-card__info">
                <h3>Luminous Glass &amp; Tint</h3>
                <p>Thick transparent rectangular glass letting the signature pale purple hue catch natural light.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          <header class="section-header" data-reveal>
            <span class="eyebrow">Our Pillars</span>
            <h2 class="heading-lg">What Defines Our House</h2>
          </header>

          <div class="pillars-grid" data-stagger-group>
            @for (p of pillars; track p.number) {
              <div class="pillar-item" data-stagger-item>
                <span class="pillar-item__num">{{ p.number }}</span>
                <lucide-icon [img]="getIcon(p.icon)" [size]="22" [strokeWidth]="1.4" class="pillar-item__icon"></lucide-icon>
                <h3>{{ p.title }}</h3>
                <p>{{ p.description }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <app-newsletter />
    </div>
  `,
  styles: [`
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.05fr;
      align-items: center;
      gap: clamp(2.5rem, 6vw, 5rem);
    }

    .about-title {
      margin: 0.9rem 0 1.25rem;
      font-style: italic;
      color: var(--color-gold-dark);
    }

    .about-p {
      margin-top: 1.1rem;
      font-size: 0.96rem;
      line-height: 1.85;
      color: var(--color-muted);
    }

    .about-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 2rem;
    }

    .about-visual {
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.28);
      box-shadow: var(--shadow-card);
    }

    .about-visual img {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }

    .craft-section {
      border-top: 1px solid rgba(184, 149, 75, 0.18);
      border-bottom: 1px solid rgba(184, 149, 75, 0.18);
    }

    .craft-gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .craft-card {
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.24);
      overflow: hidden;
      box-shadow: var(--shadow-soft);
    }

    .craft-card img {
      width: 100%;
      aspect-ratio: 4 / 5;
      object-fit: cover;
    }

    .craft-card__info {
      padding: 1.6rem;
    }

    .craft-card__info h3 {
      font-family: var(--font-serif);
      font-size: 1.5rem;
      font-weight: 400;
      margin-bottom: 0.5rem;
    }

    .craft-card__info p {
      font-size: 0.88rem;
      color: var(--color-muted);
      line-height: 1.7;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .pillar-item {
      padding: 2rem 1.75rem;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.2);
    }

    .pillar-item__num {
      display: block;
      font-family: var(--font-serif);
      font-size: 1.3rem;
      color: var(--color-champagne);
      margin-bottom: 1rem;
    }

    .pillar-item__icon {
      color: var(--color-gold-dark);
      margin-bottom: 1rem;
    }

    .pillar-item h3 {
      font-family: var(--font-serif);
      font-size: 1.4rem;
      font-weight: 400;
      margin-bottom: 0.5rem;
    }

    .pillar-item p {
      font-size: 0.86rem;
      color: var(--color-muted);
      line-height: 1.7;
    }

    @media (max-width: 960px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
      .craft-gallery {
        grid-template-columns: repeat(2, 1fr);
      }
      .pillars-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .craft-gallery {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.7rem;
      }

      .craft-gallery .craft-card:last-child {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: 0.44fr 0.56fr;
        align-items: center;
      }

      .craft-card__info {
        padding: 0.9rem 0.8rem;
      }

      .craft-card__info h3 {
        font-size: 1.15rem;
        margin-bottom: 0.3rem;
      }

      .craft-card__info p {
        font-size: 0.76rem;
        line-height: 1.5;
      }

      .pillars-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.7rem;
      }

      .pillar-item {
        padding: 1.2rem 0.9rem;
      }

      .pillar-item h3 {
        font-size: 1.12rem;
      }

      .pillar-item p {
        font-size: 0.76rem;
        line-height: 1.5;
      }

      .about-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.6rem;
      }

      .about-actions .btn {
        width: 100%;
        padding: 0.82rem 0.5rem;
        font-size: 0.58rem;
      }
    }
  `],
})
export class AboutComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  private cleanup?: () => void;

  readonly brand = BRAND_IDENTITY;
  readonly pillars = BRAND_PILLARS;
  readonly ArrowRightIcon = ArrowRight;

  ngOnInit(): void {
    this.seo.updateMeta(
      'About Us',
      'Learn about the heritage, luxury design language, and white-and-gold craftsmanship behind AL-MOHAMMAD PERFUME.'
    );
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  getIcon(name: 'sparkles' | 'gem' | 'package' | 'compass') {
    switch (name) {
      case 'sparkles': return Sparkles;
      case 'gem': return Gem;
      case 'package': return Package;
      case 'compass': return Compass;
    }
  }
}
