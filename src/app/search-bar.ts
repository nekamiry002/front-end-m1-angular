import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  template: `
    <input
      #search
      type="search"
      placeholder="Rechercher un événement"
      [value]="query()"
      (input)="queryChange.emit(search.value)"
    />
  `,
  styles: `
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 0.75rem 1rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      font-size: 1rem;
    }
  `,
})
export class SearchBar {
  readonly query = input('');
  readonly queryChange = output<string>();
}
