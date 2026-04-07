import { Injectable } from '@angular/core'; 
// Marks this class as injectable (can be provided via DI)

import { HttpClient } from '@angular/common/http'; 
// HttpClient is Angular’s service for making HTTP requests

import { Observable } from 'rxjs'; 
// Import Observable type from RxJS

@Injectable({ providedIn: 'root' }) 
// Makes this service available app-wide without needing to register it manually
export class ProductService {
  constructor(private http: HttpClient) {} 
  // Inject HttpClient to perform API calls

  getProducts(): Observable<any[]> {
    // Method returns an Observable of product array
    return this.http.get<any[]>('https://fakestoreapi.com/products');
    // HttpClient.get() makes a GET request to the dummy API and returns an Observable
  }
}
