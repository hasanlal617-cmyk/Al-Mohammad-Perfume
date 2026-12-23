import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRAND_IDENTITY, COLLECTIONS } from '../../data/catalog.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer diamond-lattice-bg">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a routerLink="/" class="footer-logo" aria-label="AL-MOHAMMAD PERFUME Home">
              <img [src]="brand.logoFull" alt="AL-MOHAMMAD PERFUME official gold logo" />
            </a>
            <p class="footer-desc">
              A contemporary Arabian fragrance house shaped by minimalist elegance, champagne-gold craftsmanship, and our signature motto — <em>“{{ brand.tagline }}.”</em>
            </p>
            <div class="footer-socials">
              <a
                [href]="brand.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                class="social-btn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                [href]="brand.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                class="social-btn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Quick Links</h4>
            <ul>
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/about">About Us</a></li>
              <li><a routerLink="/product/purple-oud">Purple Oud</a></li>
              <li><a routerLink="/best-sellers">Best Sellers</a></li>
              <li><a routerLink="/bag">Shopping Bag</a></li>
              <li><a routerLink="/contact">Contact Us</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Collections</h4>
            <ul>
              @for (col of collections; track col.slug) {
                <li><a [routerLink]="['/collections', col.slug]">{{ col.name }}</a></li>
              }
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Concierge</h4>
            <ul class="footer-contact">
              <li>
                <span class="label">Instagram (Verified)</span>
                <a [href]="brand.instagramUrl" target="_blank" rel="noopener noreferrer" class="ig-footer-link">
                  {{ brand.instagramHandle }}
                </a>
              </li>
              <li>
                <span class="label">WhatsApp</span>
                <span>{{ brand.whatsappDisplay }}</span>
              </li>
              <li>
                <span class="label">Email</span>
                <span>{{ brand.contactEmailPlaceholder }}</span>
              </li>
              <li>
                <span class="label">Note</span>
                <span class="placeholder-note">Placeholder contact fields — update with verified business details before publishing.</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="gold-divider footer-divider">
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <div class="footer-legal">
            <p>&copy; {{ currentYear }} {{ brand.name }}. All rights reserved.</p>
            <p class="footer-note">{{ brand.tagline }} · 18 Premium Perfumes</p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid var(--color-border);
      padding: clamp(4rem, 7vw, 6rem) 0 2.5rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.5fr 0.85fr 1fr 1.15fr;
      gap: clamp(2rem, 4vw, 3.5rem);
    }

    .footer-logo img {
      height: 112px;
      width: auto;
      object-fit: contain;
    }

    .footer-desc {
      margin-top: 1.25rem;
      font-size: 0.9rem;
      line-height: 1.75;
      color: var(--color-muted);
      max-width: 310px;
    }

    .footer-desc em {
      font-family: var(--font-serif);
      font-size: 1.05rem;
      color: var(--color-gold-dark);
    }

    .footer-socials {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }

    .social-btn {
      width: 40px;
      height: 40px;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gold-dark);
      background-color: var(--color-white);
      transition: all var(--transition-fast);
    }

    .social-btn:hover {
      background-color: var(--color-gold-dark);
      border-color: var(--color-gold-dark);
      color: var(--color-white);
      transform: translateY(-2px);
    }

    .footer-heading {
      font-family: var(--font-display);
      font-size: 0.78rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 1.35rem;
    }

    .footer-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.72rem;
    }

    .footer-col a {
      font-size: 0.88rem;
      color: var(--color-charcoal);
      transition: color var(--transition-fast), padding-left var(--transition-fast);
    }

    .footer-col a:hover {
      color: var(--color-gold-dark);
      padding-left: 4px;
    }

    .footer-contact li {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      font-size: 0.86rem;
      color: var(--color-charcoal);
    }

    .footer-contact .label {
      font-size: 0.64rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .placeholder-note {
      font-size: 0.76rem;
      color: var(--color-muted);
      line-height: 1.5;
    }

    .ig-footer-link {
      font-weight: 500;
      color: var(--color-gold-dark) !important;
    }

    .ig-footer-link:hover {
      text-decoration: underline;
    }

    .footer-bottom {
      margin-top: clamp(3rem, 5vw, 4rem);
    }

    .footer-divider {
      max-width: 100%;
      margin-bottom: 1.75rem;
    }

    .footer-legal {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      font-size: 0.78rem;
      color: var(--color-muted);
      letter-spacing: 0.04em;
    }

    .footer-note {
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-subtle);
    }

    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .footer {
        padding: 3rem 0 2rem;
      }

      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem 1.25rem;
      }

      .footer-brand,
      .footer-grid > .footer-col:last-child {
        grid-column: 1 / -1;
      }

      .footer-brand {
        text-align: center;
      }

      .footer-logo img {
        height: 86px;
        margin: 0 auto;
      }

      .footer-desc {
        margin: 1rem auto 0;
      }

      .footer-socials {
        justify-content: center;
      }

      .footer-col a {
        font-size: 0.84rem;
      }

      .footer-heading {
        margin-bottom: 0.9rem;
        font-size: 0.72rem;
      }

      .footer-legal {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.4rem;
      }
    }
  `],
})
export class FooterComponent {
  readonly brand = BRAND_IDENTITY;
  readonly collections = COLLECTIONS;
  readonly currentYear = new Date().getFullYear();
}
