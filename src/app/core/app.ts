import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppNav } from './layout/app-nav';
import { EventsState } from '../shared/data/events.state';

@Component({
  imports: [AppNav, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  readonly events = inject(EventsState);

  constructor() {
    effect(() => {
      document.title = `Campus (${this.events.events().length})`;
    });
  }
}
