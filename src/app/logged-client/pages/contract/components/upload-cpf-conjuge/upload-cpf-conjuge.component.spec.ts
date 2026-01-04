import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadCpfConjugeComponent } from './upload-cpf-conjuge.component';

describe('UploadCpfConjugeComponent', () => {
  let component: UploadCpfConjugeComponent;
  let fixture: ComponentFixture<UploadCpfConjugeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadCpfConjugeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadCpfConjugeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
