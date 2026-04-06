import { Routes } from '@angular/router';
import { App } from './app';
import { HomeComponent } from './home/home';
import { SignalsRectangleComponent } from './signals-rectangle/signals-rectangle';

export const routes: Routes = [
    {path: 'link1', component:HomeComponent},
    {path: 'link2', component:SignalsRectangleComponent},
    {path: '', redirectTo:'/link1', pathMatch: 'full'}
];
