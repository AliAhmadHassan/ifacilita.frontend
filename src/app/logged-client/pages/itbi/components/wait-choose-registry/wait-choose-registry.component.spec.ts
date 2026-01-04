import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitChooseRegistryComponent } from './wait-choose-registry.component';

describe('WaitChooseRegistryComponent', () => {
  let component: WaitChooseRegistryComponent;
  let fixture: ComponentFixture<WaitChooseRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WaitChooseRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitChooseRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
