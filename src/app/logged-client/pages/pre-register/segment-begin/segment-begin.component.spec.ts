import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SegmentBeginComponent } from './segment-begin.component';

describe('SegmentBeginComponent', () => {
  let component: SegmentBeginComponent;
  let fixture: ComponentFixture<SegmentBeginComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SegmentBeginComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SegmentBeginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
