import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IntoToRgiPageComponent } from './into-to-rgi-page.component';

describe('IntoToRgiPageComponent', () => {
  let component: IntoToRgiPageComponent;
  let fixture: ComponentFixture<IntoToRgiPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IntoToRgiPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IntoToRgiPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
