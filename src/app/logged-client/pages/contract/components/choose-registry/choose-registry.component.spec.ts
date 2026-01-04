import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseRegistryComponent } from './choose-registry.component';

describe('ChooseRegistryComponent', () => {
  let component: ChooseRegistryComponent;
  let fixture: ComponentFixture<ChooseRegistryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChooseRegistryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChooseRegistryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
