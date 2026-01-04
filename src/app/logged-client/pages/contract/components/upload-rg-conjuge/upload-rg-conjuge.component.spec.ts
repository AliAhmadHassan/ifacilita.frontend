import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadRgConjugeComponent } from './upload-rg-conjuge.component';

describe('UploadRgConjugeComponent', () => {
  let component: UploadRgConjugeComponent;
  let fixture: ComponentFixture<UploadRgConjugeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadRgConjugeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadRgConjugeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
