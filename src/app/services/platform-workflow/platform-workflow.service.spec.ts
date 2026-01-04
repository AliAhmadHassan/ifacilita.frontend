import { TestBed } from '@angular/core/testing';

import { PlatformWorkflowService } from './platform-workflow.service';

describe('PlatformWorkflowService', () => {
  let service: PlatformWorkflowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformWorkflowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
