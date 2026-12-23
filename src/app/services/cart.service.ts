import { Injectable, computed, effect, signal } from '@angular/core';
import { CartItem, Product, ProductSize } from '../models/product.model';

const STORAGE_KEY = 'al_mohammad_shopping_bag_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.loadFromStorage());
  private readonly _drawerOpen = signal<boolean>(false);
  private readonly _toast = signal<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly items = this._items.asReadonly();
  readonly drawerOpen = this._drawerOpen.asReadonly();
  readonly toast = this._toast.asReadonly();

  readonly totalCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly subtotalInr = computed(() =>
    this._items().reduce((sum, item) => sum + item.priceInr * item.quantity, 0)
  );

  readonly isEmpty = computed(() => this._items().length === 0);

  constructor() {
    effect(() => {
      this.saveToStorage(this._items());
    });
  }

  addToBag(product: Product, size?: ProductSize, quantity = 1): void {
    const selectedSize = size ?? product.sizes[0];
    if (!selectedSize) return;

    this._items.update((current) => {
      const idx = current.findIndex(
        (i) => i.productId === product.id && i.sizeLabel === selectedSize.label
      );
      if (idx > -1) {
        const updated = [...current];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...current,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          image: product.images[0],
          sizeLabel: selectedSize.label,
          priceInr: selectedSize.priceInr,
          quantity,
          isBestSeller: product.isBestSeller,
        },
      ];
    });

    this.showToast(`Added ${product.name} (${selectedSize.label}) to your bag`);
  }

  updateQuantity(productId: string, sizeLabel: string, delta: number): void {
    this._items.update((current) =>
      current
        .map((item) => {
          if (item.productId === productId && item.sizeLabel === sizeLabel) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  }

  setQuantity(productId: string, sizeLabel: string, quantity: number): void {
    const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
    this._items.update((current) =>
      current.map((item) =>
        item.productId === productId && item.sizeLabel === sizeLabel
          ? { ...item, quantity: safeQty }
          : item
      )
    );
  }

  removeItem(productId: string, sizeLabel: string): void {
    this._items.update((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.sizeLabel === sizeLabel)
      )
    );
  }

  clearBag(): void {
    this._items.set([]);
  }

  openDrawer(): void {
    this._drawerOpen.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeDrawer(): void {
    this._drawerOpen.set(false);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  toggleDrawer(): void {
    if (this._drawerOpen()) {
      this.closeDrawer();
    } else {
      this.openDrawer();
    }
  }

  formatInr(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  private showToast(message: string): void {
    this._toast.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this._toast.set(null);
    }, 3200);
  }

  private loadFromStorage(): CartItem[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or unavailable
    }
  }
}
