import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WeddingCertificateComponent } from './wedding-certificate.component';

describe('WeddingCertificateComponent', () => {
  let component: WeddingCertificateComponent;
  let fixture: ComponentFixture<WeddingCertificateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WeddingCertificateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WeddingCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
