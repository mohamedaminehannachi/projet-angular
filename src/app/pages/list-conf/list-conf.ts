import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './list-conf.html',
})
export class ConferenceList implements OnInit {
  recherche = '';
  conferences: Conference[] = [];

  constructor(private readonly conferenceService: ConferenceService) {}

  ngOnInit(): void {
    this.conferences = this.conferenceService.list;
  }

  conferencesFiltrees() {
    const titre = this.recherche.trim().toLowerCase();
    return this.conferences.filter(conference => conference.title.toLowerCase().includes(titre));
  }

  inscrire(id: number): void {
    this.conferenceService.inscrire(id);
  }
}
