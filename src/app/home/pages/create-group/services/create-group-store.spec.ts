import { TestBed } from '@angular/core/testing';

import { CreateGroupStore } from './create-group-store';

describe('CreateGroupStore', () => {
  let service: CreateGroupStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreateGroupStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
