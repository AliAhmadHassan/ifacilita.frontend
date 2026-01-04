import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadRgComponent } from './upload-rg.component';

describe('UploadRgComponent', () => {
  let component: UploadRgComponent;
  let fixture: ComponentFixture<UploadRgComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadRgComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadRgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
