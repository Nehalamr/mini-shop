import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

const CART_KEY = 'cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));


  items = signal<CartItem[]>(this.loadCart());


  count = computed(() => {
    let total = 0;
    for (const item of this.items()) {
      total += item.quantity;
    }
    return total;
  });


  totalPrice = computed(() => {
    let total = 0;
    for (const item of this.items()) {
      total += item.product.price * item.quantity;
    }
    return total;
  });

  constructor() {
  
    effect(() => {
      const items = this.items();

      if (this.isBrowser) {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
      }
    });
  }

  addToCart(product: Product): void {
    const items = this.items();
    const existing = items.find((i) => i.product.id === product.id);

    if (existing) {
      existing.quantity++;
      this.items.set([...items]);
    } else {
      this.items.set([...items, { product, quantity: 1 }]);
    }
  }

  increase(productId: number): void {
    const items = this.items();
    const item = items.find((i) => i.product.id === productId);

    if (item) {
      item.quantity++;
      this.items.set([...items]);
    }
  }

  decrease(productId: number): void {
    const items = this.items();
    const item = items.find((i) => i.product.id === productId);

    if (item && item.quantity > 1) {
      item.quantity--;
      this.items.set([...items]);
    }
  }

  removeFromCart(productId: number): void {
    this.items.set(this.items().filter((i) => i.product.id !== productId));
  }

  clearCart(): void {
    this.items.set([]);
  }


  private loadCart(): CartItem[] {
    if (!this.isBrowser) {
      return [];
    }

    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  }
}