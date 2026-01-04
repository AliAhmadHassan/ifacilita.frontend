import { TestBed } from '@angular/core/testing';

import { PatrimonyIPTUService } from './patrimony-i-p-t-u.service';

describe('PatrimonyIPTUService', () => {
  let service: PatrimonyIPTUService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatrimonyIPTUService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
