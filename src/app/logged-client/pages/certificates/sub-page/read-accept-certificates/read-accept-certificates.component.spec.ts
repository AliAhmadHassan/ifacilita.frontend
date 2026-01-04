import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadAcceptCertificatesComponent } from './read-accept-certificates.component';

describe('ReadAcceptCertificatesComponent', () => {
  let component: ReadAcceptCertificatesComponent;
  let fixture: ComponentFixture<ReadAcceptCertificatesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReadAcceptCertificatesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadAcceptCertificatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
