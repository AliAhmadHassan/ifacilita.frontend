import { TestBed } from '@angular/core/testing';

import { TransactionCertificationService } from './transaction-certification.service';

describe('TransactionCertificationService', () => {
  let service: TransactionCertificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionCertificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
