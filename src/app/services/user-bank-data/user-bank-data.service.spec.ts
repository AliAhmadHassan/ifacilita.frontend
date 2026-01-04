import { TestBed } from '@angular/core/testing';

import { UserBankDataService } from './user-bank-data.service';

describe('UserBankDataService', () => {
  let service: UserBankDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserBankDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
