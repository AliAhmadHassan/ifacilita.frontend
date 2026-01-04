import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ItbiRegistrySpComponent } from './itbi-registry-sp.component';

describe('ItbiRegistrySpComponent', () => {
  let component: ItbiRegistrySpComponent;
  let fixture: ComponentFixture<ItbiRegistrySpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ItbiRegistrySpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItbiRegistrySpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
