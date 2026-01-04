import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RgiImportContractComponent } from './rgi-import-contract.component';

describe('RgiImportContractComponent', () => {
  let component: RgiImportContractComponent;
  let fixture: ComponentFixture<RgiImportContractComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RgiImportContractComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RgiImportContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
