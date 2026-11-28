import { Component, OnInit, inject } from '@angular/core';
import { TripService } from '../services/trip.service';
import { Trip } from '../models/trip';
import { DatePipe, AsyncPipe } from '@angular/common';
import { map, merge, startWith, Subject, switchMap } from 'rxjs';
import { Times } from '@primeicons/angular/times';
import { CardModule } from 'primeng/card';
import { Calendar } from '@primeicons/angular/calendar';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-trips',
  imports: [DatePipe, AsyncPipe, Times, CardModule, Calendar, ConfirmDialog],
  providers: [ConfirmationService],
  templateUrl: './trips.html',
  styleUrl: './trips.scss',
})
export class Trips {
  trips: Trip[] = [];
  loading: boolean = true;

  private tripService = inject(TripService);
  private confirmationService = inject(ConfirmationService);

  private refreshTrips$ = new Subject<void>();

  trips$ = merge(this.refreshTrips$, this.tripService.tripsChanged$).pipe(startWith(void 0), switchMap(() => this.tripService.getTrips()));

  ngOnInit() {
    this.loadTrips();

    this.tripService.tripsChanged$
      .subscribe(() => {
        this.loadTrips();
      });
  }

  loadTrips() {
    this.tripService.getTrips().subscribe({
      next: trips => this.trips = trips,
      error: error => console.error(error)
    });
  }

  deleteTrip(tripId: number) {
  this.confirmationService.confirm({
    message: 'Are you sure you want to delete this trip?',
    header: 'Delete Trip',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Delete',
    rejectLabel: 'Cancel',
    acceptButtonStyleClass: 'p-button-danger',
    rejectButtonStyleClass: 'p-button-secondary',
    accept: () => {
      this.tripService.deleteTrip(tripId).subscribe({
        next: () => {
          this.refreshTrips$.next();
        },
        error: error => console.error('Error deleting trip:', error)
      });
    }
  });
}

}
