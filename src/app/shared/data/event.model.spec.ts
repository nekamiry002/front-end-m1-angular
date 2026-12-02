import {
  CampusEventListSchema,
  filterEvents,
  MOCK_EVENTS,
} from './event.model';

describe('CampusEventListSchema', () => {
  it('accepts the mock event list', () => {
    expect(CampusEventListSchema.safeParse(MOCK_EVENTS).success).toBe(true);
  });

  it('rejects events with an unknown type', () => {
    const invalidEvents = [{ ...MOCK_EVENTS[0], type: 'Concert' }];
    expect(CampusEventListSchema.safeParse(invalidEvents).success).toBe(false);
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
