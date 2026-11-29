import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DecimalPipe, LoaderComponent, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal(false);

    categories = signal<string[]>([]);     
   selectedCategory = signal('');
    searchText = '';
  
  pageSize = 12;           
  page = signal(1);         
  total = signal(0);       


  totalPages = computed(() => Math.ceil(this.total() / this.pageSize));


  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit(): void {
  
    this.loadCategories();
    this.loadProducts();
  }
    loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (list) => this.categories.set(list),
    });
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(false);

    const skip = (this.page() - 1) * this.pageSize;

     let request;
    if (this.searchText) {
      request = this.productService.searchProducts(this.searchText, this.pageSize, skip);
    } else {
      request = this.productService.getProducts(this.pageSize, skip, this.selectedCategory());
    }

    request.subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
    onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.searchText = '';
    this.page.set(1);
    this.loadProducts();
  }
    onSearch(text: string): void {
    this.searchText = text;
    this.selectedCategory.set('');
    this.page.set(1);
    this.loadProducts();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) {
      return;
    }
    this.page.set(page);
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}