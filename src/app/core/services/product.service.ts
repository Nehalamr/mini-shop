import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Product, ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  getProducts(limit: number, skip: number, category = '') {
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    }

    return this.http.get<ProductsResponse>(url);
  }

  searchProducts(text: string, limit: number, skip: number) {
    return this.http.get<ProductsResponse>(
      `https://dummyjson.com/products/search?q=${text}&limit=${limit}&skip=${skip}`
    );
  }
  
  getCategories() {
    return this.http.get<string[]>('https://dummyjson.com/products/category-list');
  }
    getProduct(id: string) {
    return this.http.get<Product>(`https://dummyjson.com/products/${id}`);
  }
    addProduct(product: Partial<Product>) {
    return this.http.post<Product>('https://dummyjson.com/products/add', product);
  }
}