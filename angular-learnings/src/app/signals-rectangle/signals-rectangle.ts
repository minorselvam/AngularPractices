import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-signals-rectangle',
  standalone: true,              // mark as standalone
  templateUrl: './signals-rectangle.html',
  styleUrls: ['./signals-rectangle.css']
})
export class SignalsRectangleComponent {
  height = signal(20);
  width = signal(30);

  area = computed(() => this.height() * this.width());

  constructor() {
    effect(() => {
      console.log(
        `Height: ${this.height()}, Width: ${this.width()}, Area: ${this.area()}`
      );
    });
  }

  increaseHeight() {
    this.height.update(h => h + 10);
  }

  increaseWidth() {
    this.width.update(w => w + 10);
  }
}
