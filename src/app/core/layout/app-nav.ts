import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritesState } from '../../shared/data/favorites.state';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav',
  styleUrl: './app-nav.css',
  templateUrl: './app-nav.html',
})
export class AppNav {
  readonly favorites = inject(FavoritesState);
}
