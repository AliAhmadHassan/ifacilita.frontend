import { TestBed } from '@angular/core/testing';

import { PlatformBilletBankDataService } from './platform-billet-bank-data.service';

describe('PlatformBilletBankDataService', () => {
  let service: PlatformBilletBankDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformBilletBankDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
