import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SegmentCompletedComponent } from './segment-completed.component';

describe('SegmentCompletedComponent', () => {
  let component: SegmentCompletedComponent;
  let fixture: ComponentFixture<SegmentCompletedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SegmentCompletedComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SegmentCompletedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
