import { Component, computed, effect, inject, signal } from '@angular/core';
import {
  CategoryFilter,
  filterEvents,
  isCategoryFilter,
} from '../../shared/data/event.model';
import { EventsState } from '../../shared/data/events.state';
import { FavoritesState } from '../../shared/data/favorites.state';
import { EventCard } from '../../shared/ui/event-card';
import { SearchBar } from '../../shared/ui/search-bar';

function readStoredCategory(): CategoryFilter {
  const stored = localStorage.getItem('campus.category');
  return isCategoryFilter(stored) ? stored : 'all';
}

@Component({
  imports: [EventCard, SearchBar],
  selector: 'app-events-page',
  styleUrl: './events-page.css',
  templateUrl: './events-page.html',
})
export class EventsPage {
  readonly events = inject(EventsState);
  readonly favorites = inject(FavoritesState);
  readonly query = signal('');
  readonly category = signal<CategoryFilter>(readStoredCategory());

  readonly visibleEvents = computed(() =>
    filterEvents(this.events.events(), this.query(), this.category())
  );

  constructor() {
    effect(() => {
      localStorage.setItem('campus.category', this.category());
    });
  }

  onSearch(query: string): void {
    this.query.set(query);
  }

  onCategoryChange(category: string): void {
    if (isCategoryFilter(category)) {
      this.category.set(category);
    }
  }
}
