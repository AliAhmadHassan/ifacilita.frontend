import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StepHelpComponent } from './step-help.component';

describe('StepHelpComponent', () => {
  let component: StepHelpComponent;
  let fixture: ComponentFixture<StepHelpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StepHelpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StepHelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
