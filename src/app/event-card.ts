import { Component, input, output } from '@angular/core';
import { CampusEvent } from './event.model';

@Component({
  selector: 'app-event-card',
  template: `
    <article>
      <div class="event-heading">
        <h3>{{ event().title }}</h3>
        <span>{{ event().type }}</span>
      </div>
      <p>{{ event().date }}</p>
      <p class="description">{{ event().description }}</p>
      <p>{{ event().capacity ? event().capacity + ' places' : 'Places illimitées ou non spécifiées' }}</p>
      <button type="button" (click)="favoriteToggled.emit(event().id)">
        Ajouter aux favoris
      </button>
    </article>
  `,
  styles: `
    article { border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; background: white; }
    .event-heading { display: flex; justify-content: space-between; gap: 1rem; align-items: start; }
    h3 { margin: 0; }
    span { color: #2563eb; background: #eff6ff; border-radius: 999px; padding: 0.25rem 0.6rem; font-size: 0.75rem; }
    p { margin: 0.5rem 0; }
    .description { color: #4b5563; }
    button { margin-top: 0.5rem; border: 0; border-radius: 0.5rem; padding: 0.5rem 0.75rem; background: #2563eb; color: white; cursor: pointer; }
  `,
})
export class EventCard {
  readonly event = input.required<CampusEvent>();
  readonly favoriteToggled = output<number>();
}
