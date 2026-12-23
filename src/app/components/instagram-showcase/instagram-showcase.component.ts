import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BRAND_IDENTITY } from '../../data/catalog.data';

@Component({
  selector: 'app-instagram-showcase',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section section--ivory ig-section">
      <div class="container">
        <header class="section-header" data-reveal>
          <span class="eyebrow">Follow Our Journal</span>
          <h2 class="heading-lg">On Instagram</h2>
          <p class="lead">
            Discover behind-the-scenes launches, Purple Oud reels, and white-gold packaging moments at
            <a [href]="brand.instagramUrl" target="_blank" rel="noopener noreferrer" class="ig-inline-link">
              {{ brand.instagramHandle }}
            </a>.
          </p>
        </header>

        <div class="ig-grid" data-stagger-group>
          @for (post of posts; track post.caption) {
            <a
              [href]="brand.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ig-tile"
              data-stagger-item
            >
              <img [src]="post.image" [alt]="post.caption" loading="lazy" />
              <div class="ig-tile__overlay">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span>{{ post.caption }}</span>
              </div>
            </a>
          }
        </div>

        <div class="ig-cta" data-reveal>
          <a
            [href]="brand.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--gold"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Follow {{ brand.instagramHandle }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .ig-section {
      border-top: 1px solid rgba(184, 149, 75, 0.16);
    }

    .ig-inline-link {
      font-weight: 500;
      color: var(--color-gold-dark);
      border-bottom: 1px solid var(--color-champagne);
      transition: border-color var(--transition-fast);
    }

    .ig-inline-link:hover {
      border-bottom-color: var(--color-gold-dark);
    }

    .ig-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.15rem;
    }

    .ig-tile {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.22);
      background-color: var(--color-white);
      display: block;
    }

    .ig-tile img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.9s var(--ease-luxury);
    }

    .ig-tile:hover img {
      transform: scale(1.08);
    }

    .ig-tile__overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(23, 23, 23, 0.18), rgba(23, 23, 23, 0.65));
      color: var(--color-white);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.65rem;
      padding: 1.25rem;
      text-align: center;
      opacity: 0;
      transition: opacity 0.35s var(--ease-luxury);
    }

    .ig-tile:hover .ig-tile__overlay {
      opacity: 1;
    }

    .ig-tile__overlay span {
      font-family: var(--font-serif);
      font-size: 1.15rem;
      letter-spacing: 0.03em;
    }

    .ig-cta {
      text-align: center;
      margin-top: 2.75rem;
    }

    @media (hover: none) {
      .ig-tile__overlay {
        opacity: 1;
        inset: auto 0 0 0;
        flex-direction: row;
        padding: 0.65rem 0.5rem;
        gap: 0.35rem;
        background: linear-gradient(180deg, rgba(23, 23, 23, 0), rgba(23, 23, 23, 0.72));
      }

      .ig-tile__overlay svg {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }

      .ig-tile__overlay span {
        font-size: 0.85rem;
      }
    }

    @media (max-width: 900px) {
      .ig-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 520px) {
      .ig-grid {
        gap: 0.65rem;
      }
      .ig-cta .btn {
        width: 100%;
      }
    }
  `],
})
export class InstagramShowcaseComponent {
  readonly brand = BRAND_IDENTITY;
  readonly posts = [
    { image: 'images/perfumes/purple-oud.webp', caption: 'Purple Oud · 20ml' },
    { image: 'images/perfumes/blue-channel.webp', caption: 'Blue Channel · 20ml' },
    { image: 'images/perfumes/bvrning-oudh.webp', caption: 'Bvrning Oudh · 20ml' },
    { image: 'images/perfumes/bright-crystal.webp', caption: 'Bright Crystal · 20ml' },
  ];
}
