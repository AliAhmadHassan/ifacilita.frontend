import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadAcceptComponent } from './read-accept.component';

describe('ReadAcceptComponent', () => {
  let component: ReadAcceptComponent;
  let fixture: ComponentFixture<ReadAcceptComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReadAcceptComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadAcceptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
