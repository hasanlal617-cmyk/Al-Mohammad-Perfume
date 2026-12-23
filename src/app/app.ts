import { CommonModule } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BagDrawerComponent } from './components/bag-drawer/bag-drawer.component';
import { FooterComponent } from './components/footer/footer.component';
import { IntroCurtainComponent } from './components/intro-curtain/intro-curtain.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { BRAND_IDENTITY } from './data/catalog.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    BagDrawerComponent,
    IntroCurtainComponent,
  ],
  template: `
    <app-intro-curtain />

    <!-- Subtle Champagne-Gold Scroll Progress Hairline -->
    <div class="scroll-progress" [style.width.%]="scrollProgress()" aria-hidden="true"></div>

    <app-navbar />
    <main class="main-shell">
      <router-outlet />
    </main>
    <app-footer />
    <app-bag-drawer />

    <!-- Floating Verified Instagram Pill -->
    <a
      [href]="brand.instagramUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="float-ig"
      [attr.aria-label]="'Follow ' + brand.instagramHandle + ' on Instagram'"
    >
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
      <span>{{ brand.instagramHandle }}</span>
    </a>
  `,
  styles: [`
    .main-shell {
      min-height: 75vh;
    }

    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 2px;
      z-index: 150;
      background: linear-gradient(90deg, var(--color-champagne), var(--color-gold-dark), #7B6096);
      transition: width 0.08s linear;
      pointer-events: none;
    }

    .float-ig {
      position: fixed;
      right: 1.4rem;
      bottom: 1.4rem;
      z-index: 90;
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.7rem 1.05rem;
      border-radius: 999px;
      background-color: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(184, 149, 75, 0.45);
      color: var(--color-gold-dark);
      box-shadow: 0 10px 30px rgba(23, 23, 23, 0.1);
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.08em;
      transition: transform var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .float-ig:hover {
      background-color: var(--color-black);
      border-color: var(--color-gold);
      color: var(--color-champagne);
      transform: translateY(-3px);
      box-shadow: 0 16px 36px rgba(23, 23, 23, 0.18);
    }

    @media (max-width: 600px) {
      .float-ig {
        right: 1rem;
        bottom: 1rem;
        padding: 0.75rem;
      }

      .float-ig span {
        display: none;
      }
    }
  `],
})
export class App {
  readonly brand = BRAND_IDENTITY;
  readonly scrollProgress = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    if (typeof window === 'undefined') return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    this.scrollProgress.set(pct);
  }
}
