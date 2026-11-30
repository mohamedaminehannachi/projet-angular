import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  readonly list: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Présentation des composants et du data binding avec Angular 21.',
      date: '2027-11-15',
      place: 'Tunis',
      nbrMax: 50,
      nbrReservation: 25,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals dans Angular.',
      date: '2027-11-30',
      place: 'Ariana',
      nbrMax: 30,
      nbrReservation: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Rencontre autour du développement web.',
      date: '2027-11-20',
      place: 'Sousse',
      nbrMax: 20,
      nbrReservation: 20,
    },
  ];

  inscrire(id: number): void {
    const conference = this.list.find(conference => conference.id === id);
    if (conference && conference.nbrReservation < conference.nbrMax) {
      conference.nbrReservation++;
    }
  }
}
