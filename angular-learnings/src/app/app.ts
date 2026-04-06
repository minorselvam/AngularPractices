import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,              // mark as standalone
  imports: [RouterOutlet, RouterLink],       // import RouterOutlet for routing
  templateUrl: './app.html',
  styleUrls: ['./app.css']       // plural: styleUrls
})
export class App {
  protected readonly title = signal('angular-learnings');
}
