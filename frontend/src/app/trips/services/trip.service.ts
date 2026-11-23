import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({ providedIn: 'root'})
export class TripService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8000/api/trips/';

  getTrips(): Observable<Trip[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
    map(trips => trips.map(trip => ({
      id: trip.id,
      name: trip.name,
      startDate: new Date(trip.start_date),
      endDate: new Date(trip.end_date)
    })))
  );
}
}
