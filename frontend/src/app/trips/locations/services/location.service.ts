import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Location } from '../models/location';

@Injectable({ providedIn: 'root'})
export class LocationService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8000/api/trips/locations/';

  getTrips(): Observable<Location[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(trips => trips.map(trip => ({
        id: trip.id,
        name: trip.name,
        description: trip.description,
        latitude: trip.latitude,
        longitude: trip.longitude,
      })))
    );
}
}
