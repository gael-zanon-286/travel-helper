import { Component, OnInit, inject } from '@angular/core';
import { TripService } from '../services/trip.service';
import { Trip } from '../models/trip';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-trips',
  imports: [DatePipe],
  templateUrl: './trips.html',
  styleUrl: './trips.scss',
})
export class Trips implements OnInit {
  trips: Trip[] = [];

  private tripService = inject(TripService);

  ngOnInit() {
    console.log('Trips component initialized');
    this.loadTrips();
  }

  loadTrips() {
    this.tripService.getTrips().subscribe({
      next: (trips: Trip[]) => {
        this.trips = trips;
        console.log('Trips loaded:', this.trips);
      },
      error: (error) => {
        console.error('Error loading trips:', error);
      }
    });
  }

}
