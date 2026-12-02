import { ApplicationRef } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { EventsState } from './events.state';

describe('EventsState', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('exposes an error when the API response does not match the schema', async () => {
    const events = TestBed.inject(EventsState);
    events.events();
    TestBed.tick();
    http.expectOne('/api/events.json').flush([{ id: 'invalid' }]);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(events.error()).toBeInstanceOf(Error);
    expect(events.events()).toEqual([]);
  });
});
