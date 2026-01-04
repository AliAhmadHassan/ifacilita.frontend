import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadCpfComponent } from './upload-cpf.component';

describe('UploadCpfComponent', () => {
  let component: UploadCpfComponent;
  let fixture: ComponentFixture<UploadCpfComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadCpfComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadCpfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
