import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  imports: [DatePipe, RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;

  constructor(
    private readonly conferenceService: ConferenceService,
    private readonly currentRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.conference = this.conferenceService.list.find(conference => conference.id === id);
  }
}
