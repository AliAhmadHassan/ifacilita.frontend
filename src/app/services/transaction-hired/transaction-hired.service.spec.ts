import { TestBed } from '@angular/core/testing';

import { TransactionHiredService } from './transaction-hired.service';

describe('TransactionHiredService', () => {
  let service: TransactionHiredService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionHiredService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
