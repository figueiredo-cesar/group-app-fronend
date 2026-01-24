import { TestBed } from '@angular/core/testing';

import { GroupsStore } from './groups-store';

describe('GroupsStore', () => {
  let service: GroupsStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GroupsStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
