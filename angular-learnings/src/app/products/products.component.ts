/* 
📌 What is an Observable?
Definition: An Observable is a core concept from RxJS (Reactive Extensions for JavaScript). It represents a stream of values that can arrive over time.
How it works: You subscribe to an Observable to react when new data is emitted (like an API response, user input, or real‑time updates).

Key features:
====================
Lazy: Nothing happens until you subscribe.
Multiple emissions: Unlike Promises, Observables can emit many values over time.
Operators: You can transform, filter, retry, or combine streams using RxJS operators.
In Angular: HttpClient returns Observables by default, so you can handle API calls reactively.
*/


import { Component, OnInit } from '@angular/core'; 
// Import Angular core decorators and lifecycle hooks

import { CommonModule } from '@angular/common';   
// Import CommonModule to use built-in directives like *ngFor and *ngIf

import { ProductService } from '../services/product.service'; 
// Import the ProductService that fetches product data

@Component({
  selector: 'app-products',          // Custom HTML tag for this component
  standalone: true,                  // Marks this as a standalone component (no NgModule needed)
  imports: [CommonModule],           // Enables Angular directives like *ngFor
  templateUrl: './products.component.html', // External HTML template
  styleUrls: ['./products.component.css']   // External CSS stylesheet
})
export class ProductsComponent implements OnInit {
  products: any[] = [];              // Local array to hold product data

  constructor(private productService: ProductService) {} 
  // Inject ProductService via dependency injection

  ngOnInit() {
    // Lifecycle hook runs when component initializes
    this.productService.getProducts().subscribe(data => {
      // Subscribe to the Observable returned by ProductService
      this.products = data;          // Assign API response to local array
    });
  }
}
