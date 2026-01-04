import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterLayoutFooterComponent } from './master-layout-footer.component';

describe('MasterLayoutFooterComponent', () => {
  let component: MasterLayoutFooterComponent;
  let fixture: ComponentFixture<MasterLayoutFooterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MasterLayoutFooterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MasterLayoutFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
