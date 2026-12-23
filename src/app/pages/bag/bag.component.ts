import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Check, LucideAngularModule, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-angular';
import { BRAND_IDENTITY } from '../../data/catalog.data';
import { CartService } from '../../services/cart.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-bag',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <div>
      <section class="page-hero diamond-lattice-bg">
        <div class="container">
          <span class="eyebrow">Your Selection</span>
          <h1 class="heading-lg">Shopping Bag</h1>
          <div class="gold-divider">
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead">
            Saved locally in your browser · Send your full order directly on WhatsApp (+91 82914 29231).
          </p>
        </div>
      </section>

      <section class="section section--white">
        <div class="container">
          @if (orderConfirmed()) {
            <div class="order-confirm">
              <span class="confirm-icon">
                <lucide-icon [img]="CheckIcon" [size]="28" [strokeWidth]="1.8"></lucide-icon>
              </span>
              <h2 class="heading-lg">Demo Order Preview Confirmed</h2>
              <p class="lead">
                Thank you for experiencing the AL-MOHAMMAD PERFUME storefront. No real payment or shipment has been triggered.
              </p>
              <a routerLink="/collections" class="btn btn--primary">Explore More Fragrances</a>
            </div>
          } @else if (cart.isEmpty()) {
            <div class="empty-bag">
              <div class="empty-bag__icon">
                <lucide-icon [img]="ShoppingBagIcon" [size]="34" [strokeWidth]="1.2"></lucide-icon>
              </div>
              <h2 class="heading-md">Your shopping bag is empty</h2>
              <p class="lead">Begin with our signature Purple Oud Eau de Parfum or explore all six collections.</p>
              <div class="empty-actions">
                <a routerLink="/product/purple-oud" class="btn btn--primary">Discover Purple Oud</a>
                <a routerLink="/collections" class="btn btn--outline">Browse Collections</a>
              </div>
            </div>
          } @else {
            <div class="bag-layout">
              <!-- Items List -->
              <div class="bag-items">
                <div class="bag-head">
                  <span>Product</span>
                  <span>Quantity</span>
                  <span>Total</span>
                </div>

                @for (item of cart.items(); track item.productId + '-' + item.sizeLabel) {
                  <div class="bag-row">
                    <div class="bag-product">
                      <a [routerLink]="['/product', item.slug]" class="bag-thumb">
                        <img [src]="item.image" [alt]="item.name" />
                      </a>
                      <div>
                        <span class="bag-cat">{{ item.category }}</span>
                        <h3>
                          <a [routerLink]="['/product', item.slug]">{{ item.name }}</a>
                        </h3>
                        <p class="bag-meta">{{ item.sizeLabel }} · {{ cart.formatInr(item.priceInr) }} each</p>
                        @if (item.isBestSeller) {
                          <span class="badge badge--demo">Best Seller</span>
                        }
                      </div>
                    </div>

                    <div class="bag-qty">
                      <div class="qty-box">
                        <button
                          type="button"
                          (click)="cart.updateQuantity(item.productId, item.sizeLabel, -1)"
                          aria-label="Decrease quantity"
                        >
                          <lucide-icon [img]="MinusIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
                        </button>
                        <span>{{ item.quantity }}</span>
                        <button
                          type="button"
                          (click)="cart.updateQuantity(item.productId, item.sizeLabel, 1)"
                          aria-label="Increase quantity"
                        >
                          <lucide-icon [img]="PlusIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
                        </button>
                      </div>
                      <button
                        type="button"
                        class="remove-link"
                        (click)="cart.removeItem(item.productId, item.sizeLabel)"
                      >
                        <lucide-icon [img]="TrashIcon" [size]="13" [strokeWidth]="1.5"></lucide-icon>
                        Remove
                      </button>
                    </div>

                    <div class="bag-total">
                      {{ cart.formatInr(item.priceInr * item.quantity) }}
                    </div>
                  </div>
                }

                <div class="bag-foot-links">
                  <a routerLink="/collections" class="btn btn--ghost">← Continue Shopping</a>
                  <button type="button" class="clear-btn" (click)="cart.clearBag()">Clear Bag</button>
                </div>
              </div>

              <!-- Order Summary -->
              <aside class="bag-summary diamond-lattice-lavender">
                <h2 class="heading-md summary-title">Order Summary</h2>

                <div class="summary-rows">
                  <div class="s-row">
                    <span>Items ({{ cart.totalCount() }})</span>
                    <span>{{ cart.formatInr(cart.subtotalInr()) }}</span>
                  </div>
                  <div class="s-row">
                    <span>Signature Gift Box</span>
                    <span class="complimentary">Complimentary</span>
                  </div>
                  <div class="s-row">
                    <span>Shipping</span>
                    <span>Calculated at launch</span>
                  </div>
                </div>

                <div class="summary-total">
                  <span>Estimated Total</span>
                  <strong>{{ cart.formatInr(cart.subtotalInr()) }}</strong>
                </div>

                <p class="summary-note">
                  Frontend demonstration — no real payment gateway, database, or order processing is connected.
                </p>

                <a
                  [href]="whatsAppBagUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--whatsapp btn--full"
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  Order Bag on WhatsApp
                </a>

                <button type="button" class="btn btn--primary btn--full" (click)="completeDemoCheckout()">
                  Request Demo Order Preview
                </button>

                <a routerLink="/contact" class="btn btn--outline btn--full">
                  Inquire via Concierge
                </a>
              </aside>
            </div>
          }
        </div>
      </section>
    </div>
  `,
  styles: [`
    .order-confirm,
    .empty-bag {
      text-align: center;
      max-width: 540px;
      margin: 2rem auto;
      padding: 3rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.15rem;
    }

    .confirm-icon,
    .empty-bag__icon {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background-color: var(--color-lavender-soft);
      border: 1px solid rgba(123, 96, 150, 0.25);
      color: var(--color-gold-dark);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .empty-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.9rem;
      margin-top: 0.5rem;
    }

    .bag-layout {
      display: grid;
      grid-template-columns: 1.45fr 0.85fr;
      gap: clamp(2rem, 4vw, 4rem);
      align-items: start;
    }

    .bag-layout > * {
      min-width: 0;
    }

    .bag-head {
      display: grid;
      grid-template-columns: 1fr 160px 120px;
      padding-bottom: 0.9rem;
      border-bottom: 1px solid rgba(184, 149, 75, 0.35);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .bag-head span:last-child {
      text-align: right;
    }

    .bag-row {
      display: grid;
      grid-template-columns: 1fr 160px 120px;
      align-items: center;
      gap: 1.25rem;
      padding: 1.65rem 0;
      border-bottom: 1px solid var(--color-border-light);
    }

    .bag-product {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    .bag-thumb {
      width: 92px;
      height: 116px;
      overflow: hidden;
      background-color: var(--color-ivory);
      border: 1px solid var(--color-border-light);
      flex-shrink: 0;
    }

    .bag-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .bag-cat {
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .bag-product h3 {
      font-family: var(--font-serif);
      font-size: 1.45rem;
      font-weight: 400;
      margin: 0.15rem 0 0.25rem;
    }

    .bag-meta {
      font-size: 0.8rem;
      color: var(--color-muted);
      margin-bottom: 0.55rem;
    }

    .bag-qty {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .qty-box {
      display: inline-flex;
      align-items: center;
      border: 1px solid rgba(184, 149, 75, 0.35);
      background-color: var(--color-ivory);
    }

    .qty-box button {
      width: 34px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .qty-box span {
      min-width: 28px;
      text-align: center;
      font-size: 0.86rem;
    }

    .remove-link {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.72rem;
      color: var(--color-subtle);
      transition: color var(--transition-fast);
    }

    .remove-link:hover {
      color: #A14A4A;
    }

    .bag-total {
      text-align: right;
      font-size: 1rem;
      font-weight: 500;
    }

    .bag-foot-links {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 1.5rem;
    }

    .clear-btn {
      font-size: 0.72rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--color-subtle);
      transition: color var(--transition-fast);
    }

    .clear-btn:hover {
      color: #A14A4A;
    }

    .bag-summary {
      position: sticky;
      top: calc(var(--nav-height) + 1.5rem);
      padding: 2.25rem;
      border: 1px solid rgba(184, 149, 75, 0.32);
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }

    .summary-title {
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(184, 149, 75, 0.28);
    }

    .summary-rows {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      font-size: 0.88rem;
      color: var(--color-muted);
    }

    .s-row {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }

    .complimentary {
      color: #533A6E;
      font-weight: 500;
    }

    .summary-total {
      padding: 1.2rem 0;
      border-top: 1px solid rgba(184, 149, 75, 0.32);
      border-bottom: 1px solid rgba(184, 149, 75, 0.32);
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }

    .summary-total strong {
      font-family: var(--font-serif);
      font-size: 1.85rem;
      font-weight: 500;
      color: var(--color-gold-dark);
    }

    .summary-note {
      font-size: 0.74rem;
      color: var(--color-muted);
      line-height: 1.6;
    }

    .btn--full {
      width: 100%;
    }

    .btn--whatsapp {
      background-color: #1F7A4D;
      border: 1px solid #1F7A4D;
      color: var(--color-white);
    }

    .btn--whatsapp:hover {
      background-color: #18623E;
      border-color: #18623E;
      transform: translateY(-2px);
    }

    @media (max-width: 960px) {
      .bag-layout {
        grid-template-columns: 1fr;
      }
      .bag-summary {
        position: static;
      }
    }

    @media (max-width: 640px) {
      .bag-head {
        display: none;
      }
      .bag-row {
        grid-template-columns: 1fr auto;
        gap: 0.85rem;
        padding: 1.25rem 0;
      }
      .bag-product {
        grid-column: 1 / -1;
        gap: 0.9rem;
      }
      .bag-thumb {
        width: 72px;
        height: 90px;
      }
      .bag-product h3 {
        font-size: 1.2rem;
      }
      .bag-summary {
        padding: 1.5rem 1.2rem;
      }
    }
  `],
})
export class BagComponent implements OnInit {
  readonly cart = inject(CartService);
  private readonly seo = inject(SeoService);

  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
  readonly TrashIcon = Trash2;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly CheckIcon = Check;

  readonly orderConfirmed = signal(false);

  whatsAppBagUrl(): string {
    const lines = this.cart.items().map(
      (i) => `• ${i.name} (${i.sizeLabel}) × ${i.quantity} = ${this.cart.formatInr(i.priceInr * i.quantity)}`
    );
    const total = this.cart.formatInr(this.cart.subtotalInr());
    const msg = `Assalamu Alaikum AL-MOHAMMAD PERFUME, I would like to order:\n\n${lines.join('\n')}\n\nEstimated Total: ${total}\nPlease confirm availability and delivery.`;
    return `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  ngOnInit(): void {
    this.seo.updateMeta('Shopping Bag', 'Review your AL-MOHAMMAD PERFUME selections.');
  }

  completeDemoCheckout(): void {
    this.cart.clearBag();
    this.orderConfirmed.set(true);
  }
}
