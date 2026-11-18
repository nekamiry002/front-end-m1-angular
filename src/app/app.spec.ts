import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { filterEvents, MOCK_EVENTS } from './event.model';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});

describe('filterEvents', () => {
  it('returns every event for an empty search', () => {
    expect(filterEvents(MOCK_EVENTS, '', 'all')).toHaveLength(MOCK_EVENTS.length);
  });

  it('searches without taking letter case into account', () => {
    const result = filterEvents(MOCK_EVENTS, 'JAZZ', 'all');
    expect(result.some((event) => event.title.includes('Jazz'))).toBe(true);
  });
});
