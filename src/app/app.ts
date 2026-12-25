import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, inject } from '@angular/core';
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
    <div #progressBar class="scroll-progress" aria-hidden="true"></div>

    <app-navbar />
    <main class="main-shell">
      <router-outlet />
    </main>
    <app-footer />
    <app-bag-drawer />

    <!-- Floating Social Stack: WhatsApp & Verified Instagram -->
    <div class="float-actions">
      <a
        [href]="whatsAppQuickUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="float-wa"
        [attr.aria-label]="'Chat on WhatsApp ' + brand.whatsappDisplay"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
        <span>WhatsApp</span>
      </a>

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
    </div>
  `,
  styles: [`
    .main-shell {
      min-height: 75vh;
      width: 100%;
      max-width: 100%;
      overflow-x: clip;
    }

    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      z-index: 150;
      background: linear-gradient(90deg, var(--color-champagne), var(--color-gold-dark), #7B6096);
      transform-origin: left center;
      transform: scaleX(0);
      pointer-events: none;
    }

    .float-actions {
      position: fixed;
      right: 1.4rem;
      bottom: 1.4rem;
      z-index: 90;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.65rem;
    }

    .float-wa,
    .float-ig {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.68rem 1.05rem;
      border-radius: 999px;
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.08em;
      transition: transform var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .float-wa {
      background-color: #1F7A4D;
      border: 1px solid #1F7A4D;
      color: var(--color-white);
      box-shadow: 0 10px 28px rgba(31, 122, 77, 0.3);
    }

    .float-wa:hover {
      background-color: #18623E;
      transform: translateY(-3px);
      box-shadow: 0 14px 32px rgba(31, 122, 77, 0.4);
    }

    .float-ig {
      background-color: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(184, 149, 75, 0.45);
      color: var(--color-gold-dark);
      box-shadow: 0 10px 30px rgba(23, 23, 23, 0.1);
    }

    .float-ig:hover {
      background-color: var(--color-black);
      border-color: var(--color-gold);
      color: var(--color-champagne);
      transform: translateY(-3px);
      box-shadow: 0 16px 36px rgba(23, 23, 23, 0.18);
    }

    @media (max-width: 600px) {
      .float-actions {
        right: 0.9rem;
        bottom: 0.9rem;
        gap: 0.55rem;
      }

      .float-wa,
      .float-ig {
        padding: 0.72rem;
      }

      .float-wa span,
      .float-ig span {
        display: none;
      }
    }
  `],
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('progressBar', { static: true }) progressBar!: ElementRef<HTMLElement>;
  private readonly zone = inject(NgZone);
  private rafId = 0;
  private onScrollBound = () => this.scheduleProgressUpdate();

  readonly brand = BRAND_IDENTITY;
  readonly whatsAppQuickUrl = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent('Assalamu Alaikum AL-MOHAMMAD PERFUME, I would like to inquire about your perfume collection.')}`;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollBound, { passive: true });
      this.scheduleProgressUpdate();
    });
  }

  private scheduleProgressUpdate(): void {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      this.progressBar.nativeElement.style.transform = `scaleX(${ratio})`;
    });
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScrollBound);
    }
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }
}
