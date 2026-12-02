import { computed, effect, inject, Service, signal } from '@angular/core';
import * as z from 'zod/mini';
import { EventsState } from './events.state';

const FAVORITES_KEY = 'campus.favorites';
const FavoriteIdsSchema = z.array(z.int().check(z.positive()));

function readFavoriteIds(): readonly number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]');
    const result = FavoriteIdsSchema.safeParse(raw);
    return result.success ? [...new Set(result.data)] : [];
  } catch {
    return [];
  }
}

@Service()
export class FavoritesState {
  private readonly events = inject(EventsState);
  private readonly ids = signal<readonly number[]>(readFavoriteIds());

  readonly favoriteIds = this.ids.asReadonly();
  readonly favoriteEvents = computed(() => {
    const ids = new Set(this.favoriteIds());
    return this.events.events().filter((event) => ids.has(event.id));
  });
  readonly count = computed(() =>
    this.events.isLoading() || this.events.error()
      ? null
      : this.favoriteEvents().length
  );

  constructor() {
    effect(() => {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
    });
  }

  isFavorite(id: number): boolean {
    return this.favoriteIds().includes(id);
  }

  toggle(id: number): void {
    const current = this.favoriteIds();
    this.ids.set(
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }
}
