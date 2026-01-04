import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseItbiSpComponent } from './choose-itbi-sp.component';

describe('ChooseItbiSpComponent', () => {
  let component: ChooseItbiSpComponent;
  let fixture: ComponentFixture<ChooseItbiSpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChooseItbiSpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChooseItbiSpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
