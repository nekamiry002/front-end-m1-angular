import { Component, inject } from '@angular/core';
import { EventsState } from '../../shared/data/events.state';
import { FavoritesState } from '../../shared/data/favorites.state';
import { EventCard } from '../../shared/ui/event-card';

@Component({
  imports: [EventCard],
  selector: 'app-favorites-page',
  styleUrl: './favorites-page.css',
  templateUrl: './favorites-page.html',
})
export class FavoritesPage {
  readonly events = inject(EventsState);
  readonly favorites = inject(FavoritesState);
}
