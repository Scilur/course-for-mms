import { inject, Injectable, signal } from '@angular/core';

import { Place } from './place.model';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/internal/operators/map';
import { catchError } from 'rxjs/internal/operators/catchError';
import { throwError } from 'rxjs/internal/observable/throwError';
import { tap } from 'rxjs/internal/operators/tap';
import { ErrorService } from '../shared/error.service';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private httpClient = inject(HttpClient);
  private errorService = inject(ErrorService);

  private userPlaces = signal<Place[]>([]);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces('http://localhost:3000/places');
  }

  loadUserPlaces() {
    return this.fetchPlaces('http://localhost:3000/user-places')
    .pipe(tap({
      next: (userPlaces) => { this.userPlaces.set(userPlaces); }
    }));
  }

  addPlaceToUserPlaces(place: Place) {
    const prevUserPlaces = this.userPlaces();

    if (!prevUserPlaces.some(p => p.id === place.id)) {
      this.userPlaces.update((prevPlaces) => [...prevUserPlaces, place]);
    }

    return this.httpClient.put('http://localhost:3000/user-places', {
      placeId: place.id
    }).pipe(
      catchError((err) => {
        this.userPlaces.set(prevUserPlaces);
        this.errorService.showError('Something went wrong.');
        return throwError(() => new Error('Something went wrong.'));
      })
    );
  }

  removeUserPlace(place: Place) {
    const prevUserPlaces = this.userPlaces();

    if (prevUserPlaces.some(p => p.id === place.id)) {
      this.userPlaces.update((prevPlaces) => prevPlaces.filter(p => p.id !== place.id));
    }

    return this.httpClient.delete(`http://localhost:3000/user-places/${place.id}`)
    .pipe(
      catchError((err) => {
        this.userPlaces.set(prevUserPlaces);
        this.errorService.showError('Something went wrong.');
        return throwError(() => new Error('Something went wrong.'))
      })
    );
  }


  private fetchPlaces(url: string) {
    return this.httpClient
      .get<{ places: Place[] }>(url)
      .pipe(
        map((resp) => resp.places),
        catchError((err) => {
          this.errorService.showError('Something went wrong.');
          return throwError(() => new Error('Something went wrong.'))
        })
      );
  }
}
