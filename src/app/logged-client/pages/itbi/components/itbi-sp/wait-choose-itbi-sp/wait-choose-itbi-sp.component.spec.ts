import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitChooseItbiSpComponent } from './wait-choose-itbi-sp.component';

describe('WaitChooseItbiSpComponent', () => {
  let component: WaitChooseItbiSpComponent;
  let fixture: ComponentFixture<WaitChooseItbiSpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WaitChooseItbiSpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitChooseItbiSpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
