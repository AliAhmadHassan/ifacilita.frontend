import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitCertificatesComponent } from './wait-certificates.component';

describe('WaitCertificatesComponent', () => {
  let component: WaitCertificatesComponent;
  let fixture: ComponentFixture<WaitCertificatesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WaitCertificatesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitCertificatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
