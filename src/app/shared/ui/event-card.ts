import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CampusEvent } from '../data/event.model';

@Component({
  imports: [RouterLink],
  selector: 'app-event-card',
  template: `
    <article>
      <a class="details" [routerLink]="['/events', event().id]">
        <div class="event-heading">
          <h2>{{ event().title }}</h2>
          <span>{{ event().type }}</span>
        </div>
        <p>{{ event().date }}</p>
        <p class="description">{{ event().description }}</p>
        <p>{{ event().capacity ? event().capacity + ' places' : 'Places illimitées ou non spécifiées' }}</p>
      </a>
      <button
        type="button"
        [attr.aria-pressed]="isFavorite()"
        (click)="favoriteToggled.emit(event().id)"
      >
        {{ isFavorite() ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
      </button>
    </article>
  `,
  styles: `
    article { border: 1px solid #e5e7eb; border-radius: 0.75rem; padding: 1rem; background: white; }
    .details { color: inherit; text-decoration: none; }
    .event-heading { display: flex; justify-content: space-between; gap: 1rem; align-items: start; }
    h2 { margin: 0; font-size: 1.1rem; }
    span { color: #2563eb; background: #eff6ff; border-radius: 999px; padding: 0.25rem 0.6rem; font-size: 0.75rem; }
    p { margin: 0.5rem 0; }
    .description { color: #4b5563; }
    button { margin-top: 0.5rem; border: 0; border-radius: 0.5rem; padding: 0.5rem 0.75rem; background: #2563eb; color: white; cursor: pointer; }
  `,
})
export class EventCard {
  readonly event = input.required<CampusEvent>();
  readonly isFavorite = input(false);
  readonly favoriteToggled = output<number>();
}
