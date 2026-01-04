import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldHelpComponent } from './field-help.component';

describe('FieldHelpComponent', () => {
  let component: FieldHelpComponent;
  let fixture: ComponentFixture<FieldHelpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FieldHelpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FieldHelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
