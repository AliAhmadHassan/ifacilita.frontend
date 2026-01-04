import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AcquisitionTitleComponent } from './acquisition-title.component';

describe('AcquisitionTitleComponent', () => {
  let component: AcquisitionTitleComponent;
  let fixture: ComponentFixture<AcquisitionTitleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AcquisitionTitleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AcquisitionTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
