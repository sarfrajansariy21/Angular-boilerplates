import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/all.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  products: Product[] = [
    { name: 'Phone XL', price: 799, description: 'A large phone with one of the best screens' },
    { name: 'Phone Mini', price: 699, description: 'A great phone with one of the best cameras' },
    { name: 'Phone Standard', price: 299, description: '' }
  ];
}
