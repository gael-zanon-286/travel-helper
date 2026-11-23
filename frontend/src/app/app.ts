import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Trips } from './trips/component/trips';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Trips],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
