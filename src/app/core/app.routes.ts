import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'events' },
  {
    path: 'events',
    loadComponent: () =>
      import('../features/events/events-page').then((module) => module.EventsPage),
  },
  {
    path: 'events/:id',
    loadComponent: () =>
      import('../features/events/event-details-page').then((module) => module.EventDetailsPage),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('../features/favorites/favorites-page').then((module) => module.FavoritesPage),
  },
  { path: '**', redirectTo: 'events' },
];
