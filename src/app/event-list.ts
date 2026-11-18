import { Component, input, output } from '@angular/core';
import { CampusEvent } from './event.model';
import { EventCard } from './event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  template: `
    <div class="events">
      @for (event of events(); track event.id) {
        <app-event-card
          [event]="event"
          (favoriteToggled)="favoriteToggled.emit($event)"
        />
      } @empty {
        <p class="empty">Aucun événement ne correspond à cette recherche.</p>
      }
    </div>
  `,
  styles: `
    .events { display: grid; gap: 1rem; }
    .empty { text-align: center; color: #6b7280; border: 1px dashed #d1d5db; border-radius: 0.75rem; padding: 2rem; }
  `,
})
export class EventList {
  readonly events = input.required<readonly CampusEvent[]>();
  readonly favoriteToggled = output<number>();
}
