import { AfterViewInit, Component, ElementRef, OnInit, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { positivePrice } from './price.validator';
import { TextFieldComponent } from '../../../shared/components/text-field/text-field.component';
type Field = 'title' | 'category' | 'price' | 'stock' | 'description';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink, TextFieldComponent],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent implements OnInit, AfterViewInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  titleField = viewChild<TextFieldComponent>('titleField')
  categories = signal<string[]>([]);
  saving = signal(false);
  errorMessage = signal('');

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    category: ['', Validators.required],
    price: [null as number | null, [Validators.required, Validators.max(100000), positivePrice]],
    stock: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10000)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
  });

  ngOnInit(): void {
    this.productService.getCategories().subscribe({
      next: (list) => this.categories.set(list),
    });
  }


  ngAfterViewInit(): void {
   this.titleField()?.focus();
  }

 
  hasError(field: Field, error: string): boolean {
    const control = this.form.controls[field];
    return control.touched && control.hasError(error);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saving.set(true);
    this.errorMessage.set('');

    this.productService
      .addProduct({
        title: value.title,
        category: value.category,
        description: value.description,
        price: Number(value.price),
        stock: Number(value.stock),
      })
      .subscribe({
        next: () => this.router.navigateByUrl('/products'),
        error: () => {
          this.errorMessage.set('Could not save the product');
          this.saving.set(false);
        },
      });
  }
}