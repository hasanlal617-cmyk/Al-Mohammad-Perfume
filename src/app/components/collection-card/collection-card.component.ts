import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { CollectionCategory } from '../../models/product.model';

@Component({
  selector: 'app-collection-card',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <a [routerLink]="['/collections', collection.slug]" class="collection-card">
      <div class="collection-card__media" [style.background-color]="collection.accentColor">
        <img [src]="collection.image" [alt]="collection.name" loading="lazy" />
      </div>

      <div class="collection-card__content">
        <h3 class="collection-card__title">{{ collection.name }}</h3>
        <span class="collection-card__tagline">{{ collection.tagline }}</span>
        <span class="collection-card__cta">
          Explore
          <lucide-icon [img]="ArrowRightIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
        </span>
      </div>
    </a>
  `,
  styles: [`
    .collection-card {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      border: 1px solid rgba(184, 149, 75, 0.22);
      background-color: var(--color-ivory);
      transition: transform var(--transition-med), box-shadow var(--transition-med), border-color var(--transition-med);
    }

    .collection-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-card);
      border-color: rgba(184, 149, 75, 0.55);
    }

    .collection-card__media {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
    }

    .collection-card__media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.95s var(--ease-luxury);
    }

    .collection-card:hover .collection-card__media img {
      transform: scale(1.05);
    }

    .collection-card__content {
      padding: 1.45rem 1.4rem 1.55rem;
      background-color: var(--color-white);
      border-top: 1px solid rgba(184, 149, 75, 0.22);
      color: var(--color-black);
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 0.3rem;
    }

    .collection-card__tagline {
      display: block;
      font-size: 0.72rem;
      font-weight: 400;
      letter-spacing: 0.04em;
      color: var(--color-muted);
      line-height: 1.45;
    }

    .collection-card__title {
      font-family: var(--font-serif);
      font-size: clamp(1.5rem, 2.2vw, 1.8rem);
      font-weight: 400;
      line-height: 1.15;
      letter-spacing: 0.03em;
      color: var(--color-black);
    }

    .collection-card__cta {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin-top: auto;
      padding-top: 0.65rem;
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      border-bottom: 1px solid rgba(184, 149, 75, 0.55);
      padding-bottom: 3px;
      align-self: flex-start;
      transition: gap var(--transition-fast), color var(--transition-fast);
    }

    .collection-card:hover .collection-card__cta {
      gap: 0.75rem;
      color: var(--color-black);
    }

    @media (max-width: 640px) {
      .collection-card__content {
        padding: 0.85rem 0.75rem 0.95rem;
        gap: 0.2rem;
      }

      .collection-card__title {
        font-size: 1.12rem;
        letter-spacing: 0.01em;
      }

      .collection-card__tagline {
        font-size: 0.64rem;
        line-height: 1.35;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 0.45rem;
      }

      .collection-card__cta {
        font-size: 0.56rem;
        letter-spacing: 0.14em;
        gap: 0.3rem;
        padding-top: 0;
      }
    }
  `],
})
export class CollectionCardComponent {
  @Input({ required: true }) collection!: CollectionCategory;
  readonly ArrowRightIcon = ArrowRight;
}
