import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventsState } from '../../shared/data/events.state';
import { FavoritesState } from '../../shared/data/favorites.state';
import { EventCard } from '../../shared/ui/event-card';

@Component({
  imports: [EventCard, RouterLink],
  selector: 'app-event-details-page',
  styleUrl: './event-details-page.css',
  templateUrl: './event-details-page.html',
})
export class EventDetailsPage {
  readonly id = input.required<string>();
  readonly events = inject(EventsState);
  readonly favorites = inject(FavoritesState);

  readonly event = computed(() =>
    this.events.events().find((event) => event.id === Number(this.id()))
  );
}
