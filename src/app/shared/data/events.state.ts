import { httpResource } from '@angular/common/http';
import { computed, Service } from '@angular/core';
import { CampusEvent, CampusEventListSchema } from './event.model';

@Service()
export class EventsState {
  private readonly resource = httpResource<readonly CampusEvent[]>(
    () => '/api/events.json',
    { parse: (raw: unknown) => CampusEventListSchema.parse(raw) },
  );

  readonly events = computed(() =>
    this.resource.hasValue() ? this.resource.value() : []
  );
  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;

  reload(): void {
    this.resource.reload();
  }
}
