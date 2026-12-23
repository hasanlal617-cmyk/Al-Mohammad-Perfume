import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-angular';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-bag-drawer',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <div class="drawer-backdrop" [class.is-open]="cart.drawerOpen()" (click)="cart.closeDrawer()">
      <aside
        class="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        (click)="$event.stopPropagation()"
      >
        <div class="drawer-head">
          <div>
            <span class="drawer-eyebrow">Your Selection</span>
            <h2 class="drawer-title">Shopping Bag ({{ cart.totalCount() }})</h2>
          </div>
          <button type="button" class="drawer-close" (click)="cart.closeDrawer()" aria-label="Close shopping bag">
            <lucide-icon [img]="XIcon" [size]="20" [strokeWidth]="1.5"></lucide-icon>
          </button>
        </div>

        <div class="drawer-body">
          @if (cart.isEmpty()) {
            <div class="drawer-empty">
              <div class="empty-icon">
                <lucide-icon [img]="ShoppingBagIcon" [size]="30" [strokeWidth]="1.2"></lucide-icon>
              </div>
              <h3>Your bag is currently empty</h3>
              <p>Discover Purple Oud and our curated fragrance collections crafted for lasting presence.</p>
              <a routerLink="/collections" class="btn btn--outline btn--sm" (click)="cart.closeDrawer()">
                Explore Collection
              </a>
            </div>
          } @else {
            <ul class="bag-list">
              @for (item of cart.items(); track item.productId + '-' + item.sizeLabel) {
                <li class="bag-item">
                  <a [routerLink]="['/product', item.slug]" class="bag-item__img" (click)="cart.closeDrawer()">
                    <img [src]="item.image" [alt]="item.name" />
                  </a>
                  <div class="bag-item__info">
                    <div class="bag-item__top">
                      <div>
                        <a [routerLink]="['/product', item.slug]" class="bag-item__name" (click)="cart.closeDrawer()">
                          {{ item.name }}
                        </a>
                        <p class="bag-item__meta">{{ item.sizeLabel }} · {{ item.category }}</p>
                      </div>
                      <button
                        type="button"
                        class="bag-item__remove"
                        (click)="cart.removeItem(item.productId, item.sizeLabel)"
                        [attr.aria-label]="'Remove ' + item.name"
                      >
                        <lucide-icon [img]="TrashIcon" [size]="15" [strokeWidth]="1.5"></lucide-icon>
                      </button>
                    </div>

                    <div class="bag-item__bottom">
                      <div class="qty-pill">
                        <button
                          type="button"
                          (click)="cart.updateQuantity(item.productId, item.sizeLabel, -1)"
                          aria-label="Decrease quantity"
                        >
                          <lucide-icon [img]="MinusIcon" [size]="13" [strokeWidth]="1.6"></lucide-icon>
                        </button>
                        <span>{{ item.quantity }}</span>
                        <button
                          type="button"
                          (click)="cart.updateQuantity(item.productId, item.sizeLabel, 1)"
                          aria-label="Increase quantity"
                        >
                          <lucide-icon [img]="PlusIcon" [size]="13" [strokeWidth]="1.6"></lucide-icon>
                        </button>
                      </div>
                      <span class="bag-item__price">{{ cart.formatInr(item.priceInr * item.quantity) }}</span>
                    </div>
                  </div>
                </li>
              }
            </ul>
          }
        </div>

        @if (!cart.isEmpty()) {
          <div class="drawer-foot">
            <div class="subtotal-row">
              <span>Estimated Subtotal</span>
              <strong>{{ cart.formatInr(cart.subtotalInr()) }}</strong>
            </div>
            <p class="drawer-disclaimer">
              Official INR pricing · Order directly via WhatsApp from the full bag page.
            </p>
            <div class="drawer-actions">
              <a routerLink="/bag" class="btn btn--primary btn--full" (click)="cart.closeDrawer()">
                View Full Bag
              </a>
              <button type="button" class="btn btn--outline btn--full" (click)="cart.closeDrawer()">
                Continue Browsing
              </button>
            </div>
          </div>
        }
      </aside>
    </div>

    <!-- Subtle Luxury Toast Notification -->
    @if (cart.toast(); as message) {
      <div class="bag-toast" role="status" aria-live="polite">
        <span class="bag-toast__dot"></span>
        <span>{{ message }}</span>
      </div>
    }
  `,
  styles: [`
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      z-index: 200;
      background-color: rgba(23, 23, 23, 0.36);
      backdrop-filter: blur(4px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.35s var(--ease-luxury);
    }

    .drawer-backdrop.is-open {
      opacity: 1;
      pointer-events: auto;
    }

    .drawer-panel {
      width: min(92vw, 430px);
      height: 100%;
      margin-left: auto;
      background-color: var(--color-white);
      border-left: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      transform: translateX(100%);
      transition: transform 0.45s var(--ease-luxury);
      box-shadow: -20px 0 60px rgba(23, 23, 23, 0.1);
    }

    .drawer-backdrop.is-open .drawer-panel {
      transform: translateX(0);
    }

    .drawer-head {
      padding: 1.75rem 1.75rem 1.4rem;
      border-bottom: 1px solid var(--color-border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: var(--color-ivory);
    }

    .drawer-eyebrow {
      display: block;
      font-size: 0.62rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .drawer-title {
      font-family: var(--font-serif);
      font-size: 1.6rem;
      font-weight: 400;
      margin-top: 0.15rem;
    }

    .drawer-close {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--transition-fast);
    }

    .drawer-close:hover {
      background-color: rgba(184, 149, 75, 0.14);
    }

    .drawer-body {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem 1.75rem;
    }

    .drawer-empty {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 0.9rem;
      padding: 2rem 1rem;
    }

    .empty-icon {
      width: 68px;
      height: 68px;
      border-radius: 50%;
      background-color: var(--color-ivory);
      border: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-gold-dark);
    }

    .drawer-empty h3 {
      font-family: var(--font-serif);
      font-size: 1.55rem;
      font-weight: 400;
    }

    .drawer-empty p {
      font-size: 0.88rem;
      color: var(--color-muted);
      max-width: 260px;
      margin-bottom: 0.5rem;
    }

    .bag-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .bag-item {
      display: grid;
      grid-template-columns: 78px 1fr;
      gap: 1rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--color-border-light);
    }

    .bag-item__img {
      width: 78px;
      height: 98px;
      overflow: hidden;
      background-color: var(--color-ivory);
      border: 1px solid var(--color-border-light);
    }

    .bag-item__img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .bag-item__info {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .bag-item__top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .bag-item__name {
      font-family: var(--font-serif);
      font-size: 1.25rem;
      line-height: 1.15;
      color: var(--color-black);
    }

    .bag-item__name:hover {
      color: var(--color-gold-dark);
    }

    .bag-item__meta {
      font-size: 0.76rem;
      color: var(--color-muted);
      margin-top: 0.25rem;
    }

    .bag-item__remove {
      color: var(--color-subtle);
      padding: 0.2rem;
      transition: color var(--transition-fast);
    }

    .bag-item__remove:hover {
      color: #A14A4A;
    }

    .bag-item__bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.75rem;
    }

    .qty-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      border: 1px solid var(--color-border);
      padding: 0.3rem 0.65rem;
      font-size: 0.8rem;
      background-color: var(--color-ivory);
    }

    .qty-pill button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-charcoal);
    }

    .bag-item__price {
      font-size: 0.92rem;
      font-weight: 500;
      color: var(--color-black);
    }

    .drawer-foot {
      padding: 1.5rem 1.75rem 1.75rem;
      background-color: var(--color-ivory);
      border-top: 1px solid var(--color-border);
    }

    .subtotal-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      font-size: 0.88rem;
      color: var(--color-muted);
    }

    .subtotal-row strong {
      font-family: var(--font-serif);
      font-size: 1.5rem;
      font-weight: 500;
      color: var(--color-black);
    }

    .drawer-disclaimer {
      font-size: 0.72rem;
      color: var(--color-subtle);
      margin-top: 0.45rem;
      margin-bottom: 1.25rem;
    }

    .drawer-actions {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .btn--full {
      width: 100%;
    }

    .bag-toast {
      position: fixed;
      bottom: 1.75rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 300;
      background-color: var(--color-black);
      color: var(--color-white);
      padding: 0.85rem 1.5rem;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(214, 189, 130, 0.45);
      box-shadow: var(--shadow-float);
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      font-size: 0.8rem;
      letter-spacing: 0.04em;
      animation: toastSlide 0.35s var(--ease-luxury) both;
      white-space: nowrap;
      max-width: 92vw;
    }

    .bag-toast__dot {
      width: 7px;
      height: 7px;
      transform: rotate(45deg);
      background-color: var(--color-champagne);
      flex-shrink: 0;
    }

    @keyframes toastSlide {
      from { opacity: 0; transform: translate(-50%, 14px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
  `],
})
export class BagDrawerComponent {
  readonly cart = inject(CartService);
  readonly XIcon = X;
  readonly ShoppingBagIcon = ShoppingBag;
  readonly TrashIcon = Trash2;
  readonly PlusIcon = Plus;
  readonly MinusIcon = Minus;
}
