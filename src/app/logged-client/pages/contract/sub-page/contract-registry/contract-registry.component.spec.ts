import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractRegistryComponent } from './contract-registry.component';

describe('ContractRegistryComponent', () => {
  let component: ContractRegistryComponent;
  let fixture: ComponentFixture<ContractRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ContractRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ContractRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
