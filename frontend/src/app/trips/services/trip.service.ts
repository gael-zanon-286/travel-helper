import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { Trip } from '../models/trip';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root'})
export class TripService {

  private http = inject(HttpClient);
  private tripsChanged = new Subject<void>();
  private apiUrl = 'http://localhost:8000/api/trips/';

  getTrips(): Observable<Trip[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(trips => trips.map(trip => ({
        id: trip.id,
        name: trip.name,
        startDate: new Date(trip.start_date),
        endDate: new Date(trip.end_date),
        previewImages: trip.preview_images?.map((image: any) => ({
          id: image.id,
          image: image.image
        })) || []
      })))
    );
  }

  createTrip(trip: Trip): Observable<Trip> {
    const payload = {
      name: trip.name,
      start_date: trip.startDate
        ? trip.startDate.toISOString().split('T')[0]
        : null,
      end_date: trip.endDate
        ? trip.endDate.toISOString().split('T')[0]
        : null
    };

    return this.http.post<Trip>(this.apiUrl, payload).pipe(
      tap(() => this.tripsChanged.next())
    );
  }

  deleteTrip(tripId: number): Observable<void> {
    const url = `${this.apiUrl}${tripId}/`;
    return this.http.delete<void>(url);
  }

  tripsChanged$ = this.tripsChanged.asObservable();
}
