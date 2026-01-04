import { TestBed } from '@angular/core/testing';

import { TransactionRgiService } from './transaction-rgi.service';

describe('TransactionRgiService', () => {
  let service: TransactionRgiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionRgiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
