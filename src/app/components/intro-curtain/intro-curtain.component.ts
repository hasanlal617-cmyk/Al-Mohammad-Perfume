import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { BRAND_IDENTITY } from '../../data/catalog.data';

@Component({
  selector: 'app-intro-curtain',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <div class="curtain" [class.is-leaving]="leaving()" aria-hidden="true">
        <div class="curtain-inner">
          <img [src]="brand.monogram" alt="" class="curtain-logo" />
          <span class="curtain-name">Al-Mohammad</span>
          <span class="curtain-line"></span>
          <span class="curtain-tag">{{ brand.tagline }}</span>
        </div>
      </div>
    }
  `,
  styles: [`
    .curtain {
      position: fixed;
      inset: 0;
      z-index: 999;
      background: linear-gradient(160deg, #FFFFFF 0%, #F8F6F0 60%, #F4EEFA 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.65s var(--ease-luxury), transform 0.75s var(--ease-luxury);
    }

    .curtain.is-leaving {
      opacity: 0;
      transform: translateY(-24px);
      pointer-events: none;
    }

    .curtain-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      animation: crestArrive 0.8s var(--ease-luxury) both;
    }

    @keyframes crestArrive {
      from { opacity: 0; transform: scale(0.92); }
      to { opacity: 1; transform: scale(1); }
    }

    .curtain-logo {
      height: 82px;
      width: auto;
    }

    .curtain-name {
      font-family: var(--font-serif);
      font-size: 1.85rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .curtain-line {
      width: 110px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
      animation: expandLine 0.9s var(--ease-luxury) both;
    }

    @keyframes expandLine {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    .curtain-tag {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.05rem;
      color: var(--color-muted);
    }
  `],
})
export class IntroCurtainComponent implements OnInit {
  readonly brand = BRAND_IDENTITY;
  readonly visible = signal(false);
  readonly leaving = signal(false);

  ngOnInit(): void {
    if (typeof window === 'undefined' || typeof sessionStorage === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('am_curtain_seen')) return;

    sessionStorage.setItem('am_curtain_seen', '1');
    this.visible.set(true);

    setTimeout(() => this.leaving.set(true), 950);
    setTimeout(() => this.visible.set(false), 1650);
  }
}
