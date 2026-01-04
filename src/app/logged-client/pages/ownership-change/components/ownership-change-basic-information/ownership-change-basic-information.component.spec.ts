import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnershipChangeBasicInformationComponent } from './ownership-change-basic-information.component';

describe('OwnershipChangeBasicInformationComponent', () => {
  let component: OwnershipChangeBasicInformationComponent;
  let fixture: ComponentFixture<OwnershipChangeBasicInformationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OwnershipChangeBasicInformationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OwnershipChangeBasicInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
