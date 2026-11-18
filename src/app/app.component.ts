// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampusEvent, MOCK_EVENTS } from './event.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  events: CampusEvent[] = MOCK_EVENTS;
  selectedEvent: CampusEvent | null = null;

  selectEvent(event: CampusEvent): void {
    this.selectedEvent = event;
  }
}
