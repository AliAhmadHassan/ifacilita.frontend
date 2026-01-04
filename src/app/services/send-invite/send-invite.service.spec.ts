import { TestBed } from '@angular/core/testing';

import { SendInviteService } from './send-invite.service';

describe('SendInviteService', () => {
  let service: SendInviteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SendInviteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
