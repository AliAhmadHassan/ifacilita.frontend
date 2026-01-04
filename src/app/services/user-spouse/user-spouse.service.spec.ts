import { TestBed } from '@angular/core/testing';

import { UserSpouseService } from './user-spouse.service';

describe('UserSpouseService', () => {
  let service: UserSpouseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserSpouseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
