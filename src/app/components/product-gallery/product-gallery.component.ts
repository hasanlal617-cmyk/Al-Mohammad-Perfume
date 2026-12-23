import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, signal } from '@angular/core';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-product-gallery',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="gallery" [class.gallery--lavender]="accentTheme === 'lavender'">
      <div class="gallery-stage">
        <img
          [src]="images[activeIndex()]"
          [alt]="altText + ' — view ' + (activeIndex() + 1)"
          class="gallery-stage__img"
        />

        @if (images.length > 1) {
          <button
            type="button"
            class="gallery-arrow gallery-arrow--prev"
            (click)="prev()"
            aria-label="Previous product image"
          >
            <lucide-icon [img]="ChevronLeftIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
          </button>
          <button
            type="button"
            class="gallery-arrow gallery-arrow--next"
            (click)="next()"
            aria-label="Next product image"
          >
            <lucide-icon [img]="ChevronRightIcon" [size]="18" [strokeWidth]="1.5"></lucide-icon>
          </button>
        }

        <span class="gallery-counter">{{ activeIndex() + 1 }} / {{ images.length }}</span>
      </div>

      @if (images.length > 1) {
        <div class="gallery-thumbs" role="tablist" aria-label="Product images">
          @for (img of images; track img; let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="i === activeIndex()"
              class="gallery-thumb"
              [class.is-active]="i === activeIndex()"
              (click)="select(i)"
            >
              <img [src]="img" [alt]="altText + ' thumbnail ' + (i + 1)" />
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .gallery {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .gallery-stage {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.22);
    }

    .gallery--lavender .gallery-stage {
      background: linear-gradient(180deg, #FBF9FD 0%, var(--color-lavender-soft) 100%);
    }

    .gallery-stage__img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.8s var(--ease-luxury);
    }

    .gallery-stage:hover .gallery-stage__img {
      transform: scale(1.04);
    }

    .gallery-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.9);
      border: 1px solid rgba(184, 149, 75, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-black);
      transition: all var(--transition-fast);
    }

    .gallery-arrow:hover {
      background-color: var(--color-black);
      border-color: var(--color-black);
      color: var(--color-white);
    }

    .gallery-arrow--prev { left: 1rem; }
    .gallery-arrow--next { right: 1rem; }

    .gallery-counter {
      position: absolute;
      right: 1rem;
      bottom: 1rem;
      background-color: rgba(255, 255, 255, 0.88);
      border: 1px solid rgba(184, 149, 75, 0.28);
      padding: 0.28rem 0.65rem;
      font-size: 0.66rem;
      letter-spacing: 0.16em;
      color: var(--color-charcoal);
    }

    .gallery-thumbs {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
      gap: 0.65rem;
    }

    .gallery-thumb {
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border: 1px solid rgba(23, 23, 23, 0.1);
      background-color: var(--color-ivory);
      opacity: 0.65;
      transition: opacity var(--transition-fast), border-color var(--transition-fast);
    }

    .gallery-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .gallery-thumb:hover,
    .gallery-thumb.is-active {
      opacity: 1;
      border-color: var(--color-gold);
    }

    .gallery-thumb.is-active {
      box-shadow: 0 0 0 1px var(--color-gold);
    }
  `],
})
export class ProductGalleryComponent implements OnChanges {
  @Input({ required: true }) images: string[] = [];
  @Input() altText = 'Al-Mohammad Perfume';
  @Input() accentTheme: 'lavender' | 'champagne' | 'ivory' = 'ivory';

  readonly activeIndex = signal(0);
  readonly ChevronLeftIcon = ChevronLeft;
  readonly ChevronRightIcon = ChevronRight;

  ngOnChanges(): void {
    this.activeIndex.set(0);
  }

  select(idx: number): void {
    this.activeIndex.set(idx);
  }

  next(): void {
    if (!this.images.length) return;
    this.activeIndex.update((i) => (i + 1) % this.images.length);
  }

  prev(): void {
    if (!this.images.length) return;
    this.activeIndex.update((i) => (i - 1 + this.images.length) % this.images.length);
  }
}
