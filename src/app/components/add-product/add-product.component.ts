import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {

  product: Product = {
    name: '',
    price: 0,
    category: '',
    description: ''
  };

  constructor(
    private productService: ProductService,
    private router: Router   // ✅ inject Router
  ) {}

  save() {
    this.productService.addProduct(this.product).subscribe({
      next: () => {
        alert('Product saved successfully');

        // ✅ NAVIGATE TO PRODUCT LIST
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error(err);
        alert('Error saving product');
      }
    });
  }
}
