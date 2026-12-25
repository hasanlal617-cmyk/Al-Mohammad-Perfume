import { CommonModule } from '@angular/common';
import { Component, NgZone, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { BRAND_IDENTITY } from '../../data/catalog.data';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header
      class="nav-header"
      [class.nav-header--scrolled]="isScrolled() || !isHomePage()"
      [class.nav-header--menu-open]="mobileMenuOpen()"
    >
      <div class="container nav-inner">
        <a routerLink="/" class="nav-brand" (click)="closeMobileMenu()" aria-label="AL-MOHAMMAD PERFUME Home">
          <img
            [src]="brand.monogram"
            alt="Al-Mohammad gold monogram crest"
            class="nav-brand__crest"
          />
          <span class="nav-brand__text">
            <span class="nav-brand__name">Al-Mohammad</span>
            <span class="nav-brand__sub">Perfume</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/about" routerLinkActive="is-active">About Us</a>
          <a routerLink="/collections" routerLinkActive="is-active">Our Collection</a>
          <a routerLink="/best-sellers" routerLinkActive="is-active">Best Sellers</a>
          <a routerLink="/contact" routerLinkActive="is-active">Contact</a>
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="nav-bag-btn"
            (click)="cart.toggleDrawer()"
            [attr.aria-label]="'Open shopping bag with ' + cart.totalCount() + ' items'"
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <path d="M3 6h18"></path>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            @if (cart.totalCount() > 0) {
              <span class="nav-bag-btn__badge">{{ cart.totalCount() }}</span>
            }
          </button>

          <button
            type="button"
            class="nav-mobile-toggle"
            (click)="toggleMobileMenu()"
            [attr.aria-label]="mobileMenuOpen() ? 'Close menu' : 'Open menu'"
            [attr.aria-expanded]="mobileMenuOpen()"
          >
            @if (mobileMenuOpen()) {
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            }
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" [class.is-open]="mobileMenuOpen()" (click)="closeMobileMenu()">
        <nav class="mobile-drawer__panel" aria-label="Mobile navigation" (click)="$event.stopPropagation()">
          <div class="mobile-drawer__head">
            <img [src]="brand.monogram" alt="Al-Mohammad logo" class="mobile-drawer__crest" />
            <span class="mobile-drawer__brand">Al-Mohammad Perfume</span>
          </div>

          <div class="mobile-drawer__links">
            <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMobileMenu()">Home</a>
            <a routerLink="/about" routerLinkActive="is-active" (click)="closeMobileMenu()">About Us</a>
            <a routerLink="/collections" routerLinkActive="is-active" (click)="closeMobileMenu()">Our Collection</a>
            <a routerLink="/best-sellers" routerLinkActive="is-active" (click)="closeMobileMenu()">Best Sellers</a>
            <a routerLink="/bag" routerLinkActive="is-active" (click)="closeMobileMenu()">
              Shopping Bag
              @if (cart.totalCount() > 0) {
                <span class="mobile-count">({{ cart.totalCount() }})</span>
              }
            </a>
            <a routerLink="/contact" routerLinkActive="is-active" (click)="closeMobileMenu()">Contact</a>
          </div>

          <p class="mobile-drawer__tagline">{{ brand.tagline }}</p>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .nav-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      width: 100%;
      max-width: 100%;
      z-index: 100;
      height: var(--nav-height);
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 100%);
      transition: background-color 0.4s var(--ease-luxury), border-color 0.4s var(--ease-luxury), box-shadow 0.4s var(--ease-luxury);
      border-bottom: 1px solid transparent;
    }

    .nav-header--scrolled {
      background-color: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom-color: rgba(184, 149, 75, 0.22);
      box-shadow: 0 6px 30px rgba(23, 23, 23, 0.04);
    }

    .nav-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      min-width: 0;
    }

    .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      flex-shrink: 1;
      min-width: 0;
      animation: logoFadeIn 0.9s var(--ease-luxury) both;
    }

    @keyframes logoFadeIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .nav-brand__crest {
      height: 44px;
      width: auto;
      object-fit: contain;
    }

    .nav-brand__text {
      display: flex;
      flex-direction: column;
      line-height: 1.05;
    }

    .nav-brand__name {
      font-family: var(--font-serif);
      font-size: 1.28rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--color-gold-dark);
    }

    .nav-brand__sub {
      font-family: var(--font-sans);
      font-size: 0.56rem;
      font-weight: 500;
      letter-spacing: 0.34em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-top: 2px;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: clamp(1.2rem, 2.4vw, 2.35rem);
    }

    .nav-links a {
      position: relative;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-charcoal);
      padding: 0.4rem 0;
      transition: color var(--transition-fast);
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 1px;
      background: linear-gradient(90deg, var(--color-champagne), var(--color-gold));
      transform: scaleX(0);
      transform-origin: center;
      transition: transform var(--transition-fast);
    }

    .nav-links a:hover,
    .nav-links a.is-active {
      color: var(--color-gold-dark);
    }

    .nav-links a:hover::after,
    .nav-links a.is-active::after {
      transform: scaleX(1);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      flex-shrink: 0;
      margin-left: auto;
    }

    .nav-bag-btn {
      position: relative;
      width: 42px;
      height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: var(--color-black);
      flex-shrink: 0;
      transition: background-color var(--transition-fast), color var(--transition-fast);
    }

    .nav-bag-btn svg,
    .nav-mobile-toggle svg {
      display: block;
      flex-shrink: 0;
      stroke: currentColor;
    }

    .nav-bag-btn:hover {
      background-color: var(--color-ivory);
      color: var(--color-gold-dark);
    }

    .nav-bag-btn__badge {
      position: absolute;
      top: 4px;
      right: 3px;
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      border-radius: 999px;
      background-color: var(--color-gold-dark);
      color: var(--color-white);
      font-size: 0.62rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }

    .nav-mobile-toggle {
      display: none;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      color: var(--color-black);
    }

    .mobile-drawer {
      display: none;
    }

    @media (max-width: 960px) {
      .nav-links {
        display: none;
      }

      .nav-mobile-toggle {
        display: inline-flex;
      }

      .nav-brand__crest {
        height: 36px;
        flex-shrink: 0;
      }

      .nav-brand__name {
        font-size: 1.08rem;
        white-space: nowrap;
      }

      .nav-bag-btn,
      .nav-mobile-toggle {
        width: 38px;
        height: 38px;
        color: var(--color-black);
      }

      .mobile-drawer {
        display: block;
        position: fixed;
        inset: var(--nav-height) 0 0 0;
        background-color: rgba(23, 23, 23, 0.35);
        backdrop-filter: blur(4px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.35s var(--ease-luxury);
      }

      .mobile-drawer.is-open {
        opacity: 1;
        pointer-events: auto;
      }

      .mobile-drawer__panel {
        width: min(86vw, 360px);
        height: 100%;
        margin-left: auto;
        background-color: var(--color-ivory);
        border-left: 1px solid var(--color-border);
        padding: 2.25rem 2rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transform: translateX(100%);
        transition: transform 0.4s var(--ease-luxury);
      }

      .mobile-drawer.is-open .mobile-drawer__panel {
        transform: translateX(0);
      }

      .mobile-drawer__head {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--color-border);
      }

      .mobile-drawer__crest {
        height: 40px;
      }

      .mobile-drawer__brand {
        font-family: var(--font-serif);
        font-size: 1.15rem;
        letter-spacing: 0.08em;
        color: var(--color-gold-dark);
      }

      .mobile-drawer__links {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        margin: 2rem 0 auto;
      }

      .mobile-drawer__links a {
        padding: 0.9rem 0;
        border-bottom: 1px solid rgba(184, 149, 75, 0.14);
        font-family: var(--font-serif);
        font-size: 1.5rem;
        font-weight: 400;
        letter-spacing: 0.04em;
        color: var(--color-black);
        transition: color var(--transition-fast), padding-left var(--transition-fast);
      }

      .mobile-drawer__links a.is-active,
      .mobile-drawer__links a:hover {
        color: var(--color-gold-dark);
        padding-left: 0.45rem;
      }

      .mobile-count {
        font-family: var(--font-sans);
        font-size: 0.85rem;
        color: var(--color-gold-dark);
        margin-left: 0.25rem;
      }

      .mobile-drawer__tagline {
        font-family: var(--font-serif);
        font-style: italic;
        font-size: 1.1rem;
        color: var(--color-gold-dark);
        text-align: center;
        padding-top: 1.25rem;
        border-top: 1px solid var(--color-border);
      }
    }
  `],
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly zone = inject(NgZone);
  readonly cart = inject(CartService);
  readonly brand = BRAND_IDENTITY;

  readonly isScrolled = signal(false);
  readonly isHomePage = signal(true);
  readonly mobileMenuOpen = signal(false);

  private readonly onScrollBound = () => {
    const next = window.scrollY > 40;
    if (next !== this.isScrolled()) {
      this.zone.run(() => this.isScrolled.set(next));
    }
  };

  ngOnInit(): void {
    this.isHomePage.set(this.router.url === '/' || this.router.url.startsWith('/#'));
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.isHomePage.set(e.urlAfterRedirects === '/');
        this.closeMobileMenu();
      });

    if (typeof window !== 'undefined') {
      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.onScrollBound, { passive: true });
        this.onScrollBound();
      });
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScrollBound);
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = this.mobileMenuOpen() ? 'hidden' : '';
    }
  }

  closeMobileMenu(): void {
    if (this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    }
  }
}
