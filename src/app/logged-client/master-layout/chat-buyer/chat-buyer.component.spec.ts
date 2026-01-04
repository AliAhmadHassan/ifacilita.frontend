import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatBuyerComponent } from './chat-buyer.component';

describe('ChatBuyerComponent', () => {
  let component: ChatBuyerComponent;
  let fixture: ComponentFixture<ChatBuyerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChatBuyerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChatBuyerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
