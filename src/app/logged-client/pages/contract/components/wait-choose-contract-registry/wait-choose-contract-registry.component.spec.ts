import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitChooseContractRegistryComponent } from './wait-choose-contract-registry.component';

describe('WaitChooseContractRegistryComponent', () => {
  let component: WaitChooseContractRegistryComponent;
  let fixture: ComponentFixture<WaitChooseContractRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WaitChooseContractRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitChooseContractRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
