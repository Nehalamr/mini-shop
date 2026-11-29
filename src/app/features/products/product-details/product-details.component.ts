import { CurrencyPipe } from '@angular/common';
import { Component, Input, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';
@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink, LoaderComponent, HighlightDirective],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  @Input() id = '';

  product = signal<Product | null>(null);
  loading = signal(true);
  error = signal(false);
  selectedImage = signal(''); 


  stockStatus = computed(() => {
    const product = this.product();

    if (!product || product.stock === 0) {
      return 'out';
    }
    if (product.stock <= 10) {
      return 'low';
    }
    return 'in';
  });

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    this.loading.set(true);
    this.error.set(false);

    this.productService.getProduct(this.id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.selectedImage.set(product.thumbnail);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  selectImage(image: string): void {
    this.selectedImage.set(image);
  }

  stars(rating: number): string {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  addToCart(): void {
    const product = this.product();

    if (product) {
      this.cartService.addToCart(product);
    }
  }
}
