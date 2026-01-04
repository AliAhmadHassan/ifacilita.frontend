import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RealtorListPageComponent } from './realtor-list-page.component';

describe('RealtorListPageComponent', () => {
  let component: RealtorListPageComponent;
  let fixture: ComponentFixture<RealtorListPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RealtorListPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RealtorListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
