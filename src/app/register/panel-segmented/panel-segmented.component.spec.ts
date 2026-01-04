import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelSegmentedComponent } from './panel-segmented.component';

describe('PanelSegmentedComponent', () => {
  let component: PanelSegmentedComponent;
  let fixture: ComponentFixture<PanelSegmentedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PanelSegmentedComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PanelSegmentedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
