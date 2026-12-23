import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { LucideAngularModule, Mail, MapPin, MessageCircle, Phone } from 'lucide-angular';
import { ContactFormComponent } from '../../components/contact-form/contact-form.component';
import { BRAND_IDENTITY } from '../../data/catalog.data';
import { AnimationService } from '../../services/animation.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, ContactFormComponent],
  template: `
    <div #pageRoot>
      <section class="page-hero diamond-lattice-bg">
        <div class="container">
          <span class="eyebrow">Concierge Desk</span>
          <h1 class="heading-lg">Contact Us</h1>
          <div class="gold-divider" data-gold-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead">
            For Purple Oud inquiries, gifting consultations, or retail collaborations, reach out to the AL-MOHAMMAD PERFUME concierge.
          </p>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          <div class="contact-layout">
            <aside class="contact-info" data-reveal>
              <span class="eyebrow eyebrow--left">Direct Channels</span>
              <h2 class="heading-md info-title">We’d Love to Hear From You</h2>
              <p class="info-lead">
                Reach us directly on WhatsApp or Instagram for perfume orders, gifting consultations, and availability — or send a message using the form.
              </p>

              <div class="info-list">
                <a
                  [href]="brand.whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="info-item info-item--link"
                >
                  <span class="info-icon">
                    <lucide-icon [img]="PhoneIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
                  </span>
                  <div>
                    <span class="info-label">WhatsApp · Official</span>
                    <strong>{{ brand.whatsappDisplay }}</strong>
                    <span class="info-sub info-sub--verified">Tap to chat &amp; order on WhatsApp →</span>
                  </div>
                </a>

                <div class="info-item">
                  <span class="info-icon">
                    <lucide-icon [img]="MailIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
                  </span>
                  <div>
                    <span class="info-label">Email</span>
                    <strong>{{ brand.contactEmailPlaceholder }}</strong>
                    <span class="info-sub">Placeholder — update before launch</span>
                  </div>
                </div>

                <a
                  [href]="brand.instagramUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="info-item info-item--link"
                >
                  <span class="info-icon">
                    <lucide-icon [img]="MessageIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
                  </span>
                  <div>
                    <span class="info-label">Instagram · Official</span>
                    <strong>{{ brand.instagramHandle }}</strong>
                    <span class="info-sub info-sub--verified">Tap to open official Instagram profile →</span>
                  </div>
                </a>

                <div class="info-item">
                  <span class="info-icon">
                    <lucide-icon [img]="MapPinIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
                  </span>
                  <div>
                    <span class="info-label">Location</span>
                    <strong>{{ brand.locationPlaceholder }}</strong>
                  </div>
                </div>
              </div>
            </aside>

            <div data-reveal>
              <app-contact-form />
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-layout {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: clamp(2.5rem, 5vw, 5rem);
      align-items: start;
    }

    .info-title {
      margin: 0.8rem 0 1rem;
    }

    .info-lead {
      font-size: 0.92rem;
      line-height: 1.75;
      color: var(--color-muted);
      margin-bottom: 2rem;
    }

    .info-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .info-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.25rem;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.2);
      min-width: 0;
    }

    .info-item > div {
      min-width: 0;
    }

    .info-icon {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gold-dark);
      flex-shrink: 0;
    }

    .info-label {
      display: block;
      font-size: 0.62rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 0.2rem;
    }

    .info-item strong {
      display: block;
      font-size: 0.94rem;
      font-weight: 500;
      word-break: break-word;
    }

    .info-sub {
      display: block;
      font-size: 0.72rem;
      color: var(--color-subtle);
      margin-top: 0.15rem;
    }

    .info-item--link {
      transition: transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .info-item--link:hover {
      transform: translateY(-3px);
      border-color: var(--color-gold);
      box-shadow: var(--shadow-soft);
    }

    .info-sub--verified {
      color: #533A6E;
      font-weight: 500;
    }

    @media (max-width: 900px) {
      .contact-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .info-list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.7rem;
      }

      .info-item {
        padding: 0.9rem 0.75rem;
        flex-direction: column;
        gap: 0.55rem;
      }

      .info-icon {
        width: 34px;
        height: 34px;
      }

      .info-item strong {
        font-size: 0.8rem;
      }

      .info-sub {
        font-size: 0.64rem;
      }
    }
  `],
})
export class ContactComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('pageRoot', { static: true }) pageRoot!: ElementRef<HTMLElement>;
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  private cleanup?: () => void;

  readonly brand = BRAND_IDENTITY;
  readonly PhoneIcon = Phone;
  readonly MailIcon = Mail;
  readonly MessageIcon = MessageCircle;
  readonly MapPinIcon = MapPin;

  ngOnInit(): void {
    this.seo.updateMeta(
      'Contact Us',
      'Connect with the AL-MOHAMMAD PERFUME concierge for inquiries regarding Purple Oud, gifting, and retail partnerships.'
    );
  }

  ngAfterViewInit(): void {
    this.cleanup = this.anim.animateScope(this.pageRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}
