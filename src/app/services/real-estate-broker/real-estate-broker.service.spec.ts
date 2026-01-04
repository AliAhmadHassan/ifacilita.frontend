import { TestBed } from '@angular/core/testing';

import { RealEstateBrokerService } from './real-estate-broker.service';

describe('RealEstateBrokerService', () => {
  let service: RealEstateBrokerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RealEstateBrokerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
