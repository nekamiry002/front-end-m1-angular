import { Component, computed, effect, signal } from '@angular/core';
import {
  CategoryFilter,
  CampusEvent,
  filterEvents,
  isCategoryFilter,
  MOCK_EVENTS
} from './event.model';
import { SearchBar } from './search-bar';
import { EventList } from './event-list';

function readStoredCategory(): CategoryFilter {
  const stored = localStorage.getItem('campus.category');
  return isCategoryFilter(stored) ? stored : 'all';
}

@Component({
  imports: [SearchBar, EventList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly events = signal<readonly CampusEvent[]>(MOCK_EVENTS);
  readonly query = signal('');
  readonly category = signal<CategoryFilter>(readStoredCategory());
  readonly favorites = signal<readonly number[]>([]);

  readonly visibleEvents = computed(() =>
    filterEvents(this.events(), this.query(), this.category())
  );

  readonly resultCount = computed(() => this.visibleEvents().length);

  constructor() {
    effect(() => {
      localStorage.setItem('campus.category', this.category());
    });

    effect(() => {
      document.title = `Campus (${this.resultCount()})`;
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

  onFavoriteToggled(id: number): void {
    const current = this.favorites();
    this.favorites.set(
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }
}
