import { UserFrom } from "./../../../models/chat/user-from.model";
import { FormBuilder, FormGroup } from "@angular/forms";
import { ToastService } from "./../../../toast.service";
import {
  AfterViewChecked,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  Renderer2,
  ViewChild,
} from "@angular/core";
import { NgxSpinnerService } from "ngx-spinner";
import { ChatService } from "src/app/services/chat/chat.service";
import { ModalService } from "src/app/services/modal/modal.service";
import { SharedService } from "../../shared.service";
import { environment } from "src/environments/environment";
import { Message } from "src/app/models/chat/chat-message.model";
import { UserTo } from "src/app/models/chat/user-to.model";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-ichat-message",
  templateUrl: "./ichat-message.component.html",
  styleUrls: ["./ichat-message.component.scss"],
})
export class IchatMessageComponent implements OnInit, AfterViewChecked {
  public form: FormGroup;

  @Output()
  onCloseClick = new EventEmitter();

  @Input()
  typeOfChat: string = "0";

  @Input()
  idtransaction: number = 0;

  @Input()
  userTo: number;

  @ViewChild("bodymessages")
  private divMessages: ElementRef;

  @ViewChild("btnSend")
  private btnSend: ElementRef;

  messages: Message[] = [];
  message: string;
  countMessages: number = 0;

  sellerName: String;
  buyerName: String;

  isSeller: boolean;

  nMessage = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });

  constructor(
    private chatService: ChatService,
    private spinner: NgxSpinnerService,
    private modal: ModalService,
    private toastService: ToastService,
    private fb: FormBuilder,
    private el: ElementRef,
    private sharedService: SharedService,
    private renderer: Renderer2
  ) {
    this.form = this.fb.group({
      message: this.nMessage,
    });
  }

  ngOnInit(): void {
    this.idtransaction = this.sharedService.transaction.id;
    this.buyerName = this.sharedService.transaction.user.name;
    this.sellerName = this.sharedService.transaction.user_Seller.name;

    switch (this.sharedService.getUserType()) {
      case "Buyer":
        this.isSeller = false;
        break;
      case "Seller":
        this.isSeller = true;
        break;
    }

    this.chatService.getMessages(this.typeOfChat, this.idtransaction).subscribe(
      (message: any) => {
        this.messages = message.messages;
        this.countMessages = this.messages.length;
      },
      (error: any) => {
        this.spinner.hide();
        this.modal.errorAlertMenssage(
          "Tivemos um problema ao processar esta solicitação, favor contatar " +
            environment.suporteEmail
        );
        console.log("error: " + JSON.stringify(error));
      }
    );

    this.chatService.messageReceived.subscribe((message: any) => {
      console.log("Chat Aberto:" + this.sharedService.chatIsOpen);

      if (this.sharedService.chatIsOpen) {
        this.addNewMessage(message);
      } else {
        this.toastService.showInfo(
          "Você recebeu uma nova mensagem",
          "Nova Mensagem"
        );
      }
    });
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  SendedOrRecived(message) {
    if (Array.isArray(message)) {
      return;
    }

    if (message.userFrom.userId == this.sharedService.getUser().id) {
      return "recived";
    } else {
      return "sended";
    }
  }

  getName(message) {
    var recived = false;
    var name = "";

    if (message.userFrom.userId == this.sharedService.getUser().id) {
      recived = true;
      name = message.userFrom.nome;
    } else {
      name = message.userFrom.nome;
    }

    return name;
  }

  closeClicked() {
    this.onCloseClick.emit();
  }

  saidaMessage() {
    console.log();
  }

  scroll(el: HTMLElement) {
    el.scrollIntoView();
  }

  send() {
    this.el.nativeElement.querySelector("#btnSend").focus();
    if (this.nMessage.value == null) return;

    let message = new Message();
    message.transactionId = this.sharedService.transaction.id;
    message.messageText = this.nMessage.value;

    message.userTo = new UserTo();
    message.userFrom = new UserFrom();

    if (this.isSeller) {
      message.userFrom.userId = this.sharedService.transaction.user_Seller.id;
      message.userFrom.nome = <string>(
        this.sharedService.transaction.user_Seller.name
      );

      message.userTo.userId = this.sharedService.transaction.user.id;
      message.userTo.nome = <string>this.sharedService.transaction.user.name;
    } else {
      message.userFrom.userId = this.sharedService.transaction.user.id;
      message.userFrom.nome = <string>this.sharedService.transaction.user.name;

      message.userTo.userId = this.sharedService.transaction.user_Seller.id;
      message.userTo.nome = <string>(
        this.sharedService.transaction.user_Seller.name
      );
    }

    this.chatService.sendMessage(message);

    this.nMessage.reset();
    this.el.nativeElement.querySelector("#inputMessage").focus();
  }

  addNewMessage(message: Message) {
    try {
      var datePipe = new DatePipe("pt-br");

      this.countMessages++;

      var classReceived = this.SendedOrRecived(message);
      var name = this.getName(message);
      var date = message.massageDate;

      let divHidden = this.renderer.createElement("hidden");

      let divBody = this.renderer.createElement("div");
      this.renderer.addClass(divBody, "message");
      this.renderer.addClass(divBody, classReceived);

      let divName = this.renderer.createElement("div");
      this.renderer.addClass(divName, "name");
      this.renderer.setProperty(divName, "innerText", name);

      let divDate = this.renderer.createElement("div");
      this.renderer.addClass(divDate, "date");
      this.renderer.setProperty(
        divDate,
        "innerText",
        datePipe.transform(message.massageDate, "HH:mm")
      );

      let divText = this.renderer.createElement("div");
      this.renderer.addClass(divText, "text");
      this.renderer.setProperty(
        divText,
        "innerText",
        <string>message.messageText
      );
      this.renderer.setProperty(
        divText,
        "id",
        `message-item-${this.countMessages}`
      );

      this.renderer.appendChild(divBody, divName);
      this.renderer.appendChild(divBody, divDate);
      this.renderer.appendChild(divBody, divText);

      /*
      var append = `<div class='message ${classReceived}'> <div class='name'>${name}</div><div class='date'>${date}</div><div class='text' id='${
        "message-item-" + this.messages.length + 1
      }'>${message.messageText}</div></div>`;
      */

      this.messages.push(message);

      //this.d1.nativeElement.appendChild(append);
      this.renderer.appendChild(this.divMessages.nativeElement, divHidden);
      this.divMessages.nativeElement.scrollTop =
        this.divMessages.nativeElement.scrollHeight;
    } catch (e) {
      console.log("Falha: " + e);
    }
  }

  scrollToBottom(): void {
    try {
      this.divMessages.nativeElement.scrollTop =
        this.divMessages.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
