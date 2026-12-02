import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { FavoritesState } from './favorites.state';
import { MOCK_EVENTS } from './event.model';

describe('FavoritesState', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  async function loadFavorites(): Promise<FavoritesState> {
    const favorites = TestBed.inject(FavoritesState);
    favorites.count();
    TestBed.tick();
    http.expectOne('/api/events.json').flush(MOCK_EVENTS);
    await TestBed.inject(ApplicationRef).whenStable();
    return favorites;
  }

  it('restores valid IDs and counts only events that still exist', async () => {
    localStorage.setItem('campus.favorites', JSON.stringify([1, 999]));

    const favorites = await loadFavorites();

    expect(favorites.favoriteIds()).toEqual([1, 999]);
    expect(favorites.favoriteEvents().map((event) => event.id)).toEqual([1]);
    expect(favorites.count()).toBe(1);
  });

  it('toggles and persists an event as a favorite', async () => {
    const favorites = await loadFavorites();

    favorites.toggle(2);
    TestBed.tick();

    expect(favorites.favoriteIds()).toEqual([2]);
    expect(JSON.parse(localStorage.getItem('campus.favorites') ?? '[]')).toEqual([2]);
    expect(favorites.count()).toBe(1);
  });

  it('uses an empty list when stored data does not match the Zod schema', async () => {
    localStorage.setItem('campus.favorites', JSON.stringify({ id: 1 }));

    const favorites = await loadFavorites();

    expect(favorites.favoriteIds()).toEqual([]);
    expect(favorites.count()).toBe(0);
  });
});
