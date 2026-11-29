import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  private router = inject(Router);


  order = {
    name: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    payment: 'cash',
  };

  success = signal(false);

  placeOrder(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.cartService.clearCart();   
    this.success.set(true);      

    
    setTimeout(() => {
      this.router.navigateByUrl('/products');
    }, 2000);
  }
}