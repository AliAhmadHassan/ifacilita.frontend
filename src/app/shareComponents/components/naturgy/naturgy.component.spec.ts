import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NaturgyComponent } from './naturgy.component';

describe('NaturgyComponent', () => {
  let component: NaturgyComponent;
  let fixture: ComponentFixture<NaturgyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NaturgyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NaturgyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
