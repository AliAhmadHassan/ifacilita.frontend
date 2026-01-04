import { TestBed } from '@angular/core/testing';

import { UserNaturgyService } from './user-naturgy.service';

describe('UserNaturgyService', () => {
  let service: UserNaturgyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserNaturgyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
