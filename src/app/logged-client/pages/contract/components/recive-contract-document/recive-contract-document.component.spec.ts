import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReciveContractDocumentComponent } from './recive-contract-document.component';

describe('ReciveContractDocumentComponent', () => {
  let component: ReciveContractDocumentComponent;
  let fixture: ComponentFixture<ReciveContractDocumentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReciveContractDocumentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReciveContractDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
