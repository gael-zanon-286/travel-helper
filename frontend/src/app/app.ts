import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Trips } from './trips/component/trips';
import { CreateTrip } from './trips/components/create-trip/create-trip';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Trips, CreateTrip],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
