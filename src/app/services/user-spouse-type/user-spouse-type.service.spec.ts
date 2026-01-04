import { TestBed } from '@angular/core/testing';

import { UserSpouseTypeService } from './user-spouse-type.service';

describe('UserSpouseTypeService', () => {
  let service: UserSpouseTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserSpouseTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
