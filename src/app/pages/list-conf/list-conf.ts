import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './list-conf.html',
})
export class ConferenceList {
  readonly recherche = signal('');
  readonly conferences = signal<Conference[]>([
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
  ]);

  readonly conferencesFiltrees = computed(() => {
    const titre = this.recherche().trim().toLowerCase();
    return this.conferences().filter(conference => conference.title.toLowerCase().includes(titre));
  });

  inscrire(id: number): void {
    this.conferences.update(conferences =>
      conferences.map(conference =>
        conference.id === id && conference.nbrReservation < conference.nbrMax
          ? { ...conference, nbrReservation: conference.nbrReservation + 1 }
          : conference,
      ),
    );
  }
}
