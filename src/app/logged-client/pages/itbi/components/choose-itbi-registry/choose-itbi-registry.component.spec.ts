import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseItbiRegistryComponent } from './choose-itbi-registry.component';

describe('ChooseRegistryComponent', () => {
  let component: ChooseItbiRegistryComponent;
  let fixture: ComponentFixture<ChooseItbiRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChooseItbiRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChooseItbiRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
