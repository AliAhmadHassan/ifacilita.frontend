import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EprotocoloPageComponent } from './eprotocolo-page.component';

describe('EprotocoloPageComponent', () => {
  let component: EprotocoloPageComponent;
  let fixture: ComponentFixture<EprotocoloPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EprotocoloPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EprotocoloPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
