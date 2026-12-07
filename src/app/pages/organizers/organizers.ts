import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import type { Organizer } from '../../models/Organizer';
import { OrganizerService } from '../../services/organizer-service';

@Component({
  selector: 'app-organizers',
  standalone: true,
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizers implements OnInit {
  listOrganizers: Organizer[] = [];

  constructor(private orgService: OrganizerService, private changeDetector: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.orgService.getAll().subscribe((data) => {
      this.listOrganizers = data;
      this.changeDetector.markForCheck();
    });
  }

  delete(id: number): void {
    this.orgService.deleteOrganizer(id).subscribe(() => {
      this.listOrganizers = this.listOrganizers.filter((organizer) => organizer.id !== id);
      this.changeDetector.markForCheck();
    });
  }
}
