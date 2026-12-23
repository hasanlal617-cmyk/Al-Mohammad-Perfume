import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ShoppingBag, Star } from 'lucide-angular';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <article class="product-card" [class.product-card--lavender]="product.accentTheme === 'lavender'">
      <div class="product-card__media">
        <a [routerLink]="['/product', product.slug]" class="product-card__img-link">
          <img [src]="product.images[0]" [alt]="product.name + ' by Al-Mohammad Perfume'" loading="lazy" />
        </a>

        <button
          type="button"
          class="product-card__quick-add"
          (click)="addToBag($event)"
          [attr.aria-label]="'Add ' + product.name + ' to shopping bag'"
        >
          <lucide-icon [img]="ShoppingBagIcon" [size]="15" [strokeWidth]="1.6"></lucide-icon>
          <span>Add to Bag</span>
        </button>
      </div>

      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="product-card__category">{{ product.category }}</span>
          @if (product.isBestSeller) {
            <span class="badge-best">Best Seller</span>
          } @else {
            <span class="product-card__rating" [attr.aria-label]="'Rated ' + product.rating + ' out of 5'">
              <lucide-icon [img]="StarIcon" [size]="12" [strokeWidth]="1.6" class="star-fill"></lucide-icon>
              {{ product.rating.toFixed(1) }}
            </span>
          }
        </div>

        <h3 class="product-card__title">
          <a [routerLink]="['/product', product.slug]">{{ product.name }}</a>
        </h3>

        <p class="product-card__sub">{{ product.sizes[0].label }} · {{ product.concentration }}</p>

        <div class="product-card__footer">
          <span class="product-card__price">{{ cart.formatInr(product.priceInr) }}</span>
          <a [routerLink]="['/product', product.slug]" class="product-card__link">
            View Details
          </a>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .product-card {
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.16);
      display: flex;
      flex-direction: column;
      height: 100%;
      transition: transform var(--transition-med), box-shadow var(--transition-med), border-color var(--transition-med);
    }

    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-card);
      border-color: rgba(184, 149, 75, 0.42);
    }

    .product-card__media {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      background-color: var(--color-ivory);
    }

    .product-card--lavender .product-card__media {
      background: linear-gradient(180deg, #FBF9FD 0%, var(--color-lavender-soft) 100%);
    }

    .product-card__img-link {
      display: block;
      width: 100%;
      height: 100%;
    }

    .product-card__media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transition: transform 0.9s var(--ease-luxury);
    }

    .badge-best {
      display: inline-flex;
      align-items: center;
      padding: 0.16rem 0.55rem;
      font-size: 0.56rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      background-color: var(--color-ivory);
      color: var(--color-gold-dark);
      border: 1px solid rgba(184, 149, 75, 0.45);
    }

    .product-card:hover .product-card__media img {
      transform: scale(1.06);
    }

    .product-card__quick-add {
      position: absolute;
      left: 0.9rem;
      right: 0.9rem;
      bottom: 0.9rem;
      z-index: 2;
      background-color: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(8px);
      color: var(--color-black);
      border: 1px solid rgba(184, 149, 75, 0.4);
      padding: 0.72rem 1rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      transform: translateY(10px);
      opacity: 0;
      transition: transform var(--transition-fast), opacity var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast);
    }

    .product-card:hover .product-card__quick-add,
    .product-card__quick-add:focus-visible {
      transform: translateY(0);
      opacity: 1;
    }

    .product-card__quick-add:hover {
      background-color: var(--color-black);
      border-color: var(--color-black);
      color: var(--color-white);
    }

    .product-card__body {
      padding: 1.3rem 1.35rem 1.45rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .product-card__meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .product-card__category {
      font-size: 0.63rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .product-card__rating {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.75rem;
      color: var(--color-charcoal);
    }

    .star-fill {
      color: var(--color-gold);
    }

    .product-card__title {
      font-family: var(--font-serif);
      font-size: 1.5rem;
      font-weight: 400;
      line-height: 1.2;
      margin-top: 0.45rem;
    }

    .product-card__title a:hover {
      color: var(--color-gold-dark);
    }

    .product-card__sub {
      font-size: 0.78rem;
      color: var(--color-muted);
      margin-top: 0.25rem;
    }

    .product-card__footer {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .product-card__price {
      font-family: var(--font-sans);
      font-size: 0.96rem;
      font-weight: 500;
      color: var(--color-black);
    }

    .product-card__link {
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      border-bottom: 1px solid transparent;
      padding-bottom: 2px;
      transition: border-color var(--transition-fast);
    }

    .product-card__link:hover {
      border-bottom-color: var(--color-gold-dark);
    }

    @media (hover: none) {
      .product-card__quick-add {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 640px) {
      .product-card__quick-add {
        left: 0.45rem;
        right: 0.45rem;
        bottom: 0.45rem;
        padding: 0.5rem 0.4rem;
        font-size: 0.56rem;
        letter-spacing: 0.12em;
        gap: 0.3rem;
      }

      .product-card__body {
        padding: 0.85rem 0.72rem 0.9rem;
      }

      .product-card__meta {
        flex-wrap: wrap;
        gap: 0.25rem;
      }

      .product-card__category {
        font-size: 0.54rem;
        letter-spacing: 0.12em;
      }

      .badge-best {
        font-size: 0.48rem;
        padding: 0.12rem 0.35rem;
        letter-spacing: 0.1em;
      }

      .product-card__rating {
        font-size: 0.66rem;
      }

      .product-card__title {
        font-size: 1.12rem;
        margin-top: 0.35rem;
      }

      .product-card__sub {
        font-size: 0.68rem;
        margin-bottom: 0.55rem;
      }

      .product-card__footer {
        padding-top: 0.65rem;
        gap: 0.3rem;
      }

      .product-card__price {
        font-size: 0.86rem;
      }

      .product-card__link {
        font-size: 0.56rem;
        letter-spacing: 0.12em;
      }
    }
  `],
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  readonly cart = inject(CartService);

  readonly ShoppingBagIcon = ShoppingBag;
  readonly StarIcon = Star;

  addToBag(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.addToBag(this.product, this.product.sizes[0], 1);
  }
}
