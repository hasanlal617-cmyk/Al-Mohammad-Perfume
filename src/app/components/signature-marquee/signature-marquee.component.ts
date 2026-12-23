import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BRAND_IDENTITY } from '../../data/catalog.data';

@Component({
  selector: 'app-signature-marquee',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="marquee-band" aria-label="Brand signature highlights">
      <div class="marquee-track">
        @for (pass of [1, 2]; track pass) {
          <div class="marquee-group" [attr.aria-hidden]="pass === 2">
            @for (phrase of phrases; track phrase) {
              <span class="marquee-item">{{ phrase }}</span>
              <span class="marquee-diamond" aria-hidden="true"></span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .marquee-band {
      position: relative;
      width: 100%;
      max-width: 100%;
      overflow: hidden;
      background-color: var(--color-black);
      color: var(--color-champagne);
      border-top: 1px solid rgba(214, 189, 130, 0.38);
      border-bottom: 1px solid rgba(214, 189, 130, 0.38);
      padding: 0.9rem 0;
      user-select: none;
    }

    .marquee-track {
      display: flex;
      width: max-content;
      animation: marqueeScroll 34s linear infinite;
    }

    .marquee-band:hover .marquee-track {
      animation-play-state: paused;
    }

    .marquee-group {
      display: flex;
      align-items: center;
      gap: 2.25rem;
      padding-right: 2.25rem;
    }

    .marquee-item {
      font-family: var(--font-display);
      font-size: 0.7rem;
      font-weight: 400;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      white-space: nowrap;
      color: #E7D5A8;
    }

    .marquee-diamond {
      width: 6px;
      height: 6px;
      transform: rotate(45deg);
      background-color: var(--color-champagne);
      flex-shrink: 0;
      opacity: 0.8;
    }

    @keyframes marqueeScroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    @media (prefers-reduced-motion: reduce) {
      .marquee-track {
        animation: none;
      }
    }
  `],
})
export class SignatureMarqueeComponent {
  readonly phrases = [
    BRAND_IDENTITY.name,
    BRAND_IDENTITY.tagline,
    '18 Premium Perfumes · 20ml EDP',
    'Purple Oud · Bvrning Oudh · Gucci Oud',
    'Blue Channel · Bright Crystal · White Musk',
    `Instagram ${BRAND_IDENTITY.instagramHandle}`,
  ];
}
