import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Organizer } from '../models/Organizer';

@Injectable({ providedIn: 'root' })
export class OrganizerService {
  private readonly urlBackend = 'http://localhost:8080/api/organizers';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Organizer[]>(this.urlBackend);
  }

  deleteOrganizer(id: number) {
    return this.http.delete<void>(`${this.urlBackend}/${id}`);
  }

  getById(id: number) {
    return this.http.get<Organizer>(`${this.urlBackend}/${id}`);
  }

  addOrganizer(organizer: Organizer) {
    return this.http.post<Organizer>(this.urlBackend, organizer);
  }

  updateOrganizer(organizer: Organizer) {
    return this.http.put<Organizer>(`${this.urlBackend}/${organizer.id}`, organizer);
  }
}
