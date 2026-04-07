import { Routes } from '@angular/router';
import { App } from './app';
import { HomeComponent } from './home/home';
import { SignalsRectangleComponent } from './signals-rectangle/signals-rectangle';
import { ProductsComponent } from './products/products.component';

export const routes: Routes = [
    {path: 'home', component:HomeComponent},
    {path: 'signalsExample', component:SignalsRectangleComponent},
    {path: 'observableExample', component:ProductsComponent}
];
