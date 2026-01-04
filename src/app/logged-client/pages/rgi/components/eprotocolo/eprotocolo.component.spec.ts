import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EprotocoloComponent } from './eprotocolo.component';

describe('EprotocoloComponent', () => {
  let component: EprotocoloComponent;
  let fixture: ComponentFixture<EprotocoloComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EprotocoloComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EprotocoloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
