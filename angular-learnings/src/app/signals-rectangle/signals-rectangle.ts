// 📌 What is a Signal in Angular?
//=========================================================================================
/*
A signal is a new reactivity primitive introduced in Angular v16+.
It’s a special variable that holds a value and notifies Angular when that value changes.
Unlike traditional change detection with zone.js, signals provide fine‑grained reactivity:

You can call a signal to read its value. You call a signal like a function (height()).
  //height = signal(20); //Define the value for height
  //console.log(height()); // prints 20 ==> Reads the value from height


You update it with .set() or .update().
//====================.set()
// Signals are immutable — you don’t assign directly (height = 30). Instead, you use methods:
.set(newValue) → replaces the value completely.

  //height.set(50); 
  //console.log(height()); // prints 50

//======================.update()
  .update(fn) → applies a function to the current value and stores the result.
  //height.update(h => h + 10); 
  //console.log(height()); // prints 60 (if it was 50 before)

Any computed signals or effects that depend on it automatically re‑run.
*/


//⚡ Why Use Signals?
//=========================================================================================
/* 
Simpler state management: No need for manual subscriptions or ChangeDetectorRef.
Predictable updates: Only the parts of the UI that depend on a signal re‑render.
Integration with RxJS/NgRx: Signals can bridge local component state with global state or streams.
Performance: Signals avoid unnecessary re‑rendering, making Angular apps faster and more efficient.
*/


import { Component, signal, computed, effect } from '@angular/core';
// Import Angular core decorators and reactivity APIs: 
// - Component: defines an Angular component
// - signal: creates reactive state variables
// - computed: derives values based on signals
// - effect: runs side effects whenever signals change

@Component({
  selector: 'app-signals-rectangle',   // The custom HTML tag for this component
  standalone: true,                    // Marks this as a standalone component (no NgModule needed)
  templateUrl: './signals-rectangle.html', // External HTML template file
  styleUrls: ['./signals-rectangle.css']   // External CSS stylesheet file
})
export class SignalsRectangleComponent {
  // Define reactive state variables using signals
  height = signal(20);   // A signal holding the rectangle's height, initial value = 20
  width = signal(30);    // A signal holding the rectangle's width, initial value = 30

  // Define a computed signal that automatically recalculates when height or width changes
  area = computed(() => this.height() * this.width());

  constructor() {
    // Define an effect that runs whenever height, width, or area changes
    effect(() => {
      console.log(
        `Height: ${this.height()}, Width: ${this.width()}, Area: ${this.area()}`
      );
    });
  }

  // Method to increase height by 10
  increaseHeight() {
    this.height.update(h => h + 10);
  }

  // Method to increase width by 10
  increaseWidth() {
    this.width.update(w => w + 10);
  }
}

