import { TestBed } from '@angular/core/testing';

import { PlatformBilletService } from './platform-billet.service';

describe('PlatformBilletService', () => {
  let service: PlatformBilletService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformBilletService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
