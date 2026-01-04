import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IchatMessageComponent } from './ichat-message.component';

describe('IchatMessageComponent', () => {
  let component: IchatMessageComponent;
  let fixture: ComponentFixture<IchatMessageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IchatMessageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IchatMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
