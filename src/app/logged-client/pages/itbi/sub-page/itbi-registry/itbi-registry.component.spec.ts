import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ItbiRegistryComponent } from './itbi-registry.component';

describe('ItbiRegistryComponent', () => {
  let component: ItbiRegistryComponent;
  let fixture: ComponentFixture<ItbiRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ItbiRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItbiRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
