import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OtherMembersComponent } from './other-members.component';

describe('OtherMembersComponent', () => {
  let component: OtherMembersComponent;
  let fixture: ComponentFixture<OtherMembersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OtherMembersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OtherMembersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
