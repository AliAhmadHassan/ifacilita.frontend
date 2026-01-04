import { NgxSpinnerService } from "ngx-spinner";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../services/modal/modal.service";
import { Message } from "./../../../models/chat/chat-message.model";
import { ChatService } from "./../../../services/chat/chat.service";
import { SharedService } from "./../../shared.service";
import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { UserFrom } from "src/app/models/chat/user-from.model";
import { UserTo } from "src/app/models/chat/user-to.model";

@Component({
  selector: "app-chat-buyer",
  templateUrl: "./chat-buyer.component.html",
  styleUrls: ["./chat-buyer.component.scss"],
})
export class ChatBuyerComponent implements OnInit {
  @Output()
  onCloseClick = new EventEmitter();

  @Input()
  typeOfChat: string = "0";

  @Input()
  idtransaction: number = 3036;

  messages: any;
  message: string;
  sharedService: SharedService;
  constructor(
    private chatService: ChatService,
    private spinner: NgxSpinnerService,
    private modal: ModalService
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.chatService.getMessages(this.typeOfChat, this.idtransaction).subscribe(
      (message: any) => {
        this.messages = message.messages;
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
  }

  SendedOrRecived(message) {
    if (message.userTo.userId == this.sharedService.getUser().id) {
      return "recived";
    } else {
      return "sended";
    }
  }

  getName(message) {
    if (message.userTo.userId == this.sharedService.getUser().id) {
      return message.userFrom.nome;
    } else {
      return message.userTo.nome;
    }
  }

  closeClicked() {
    this.onCloseClick.emit();
  }

  send() {
    let message = new Message();
    message.massageDate = new Date();
    message.messageText = this.message;
    message.userFrom = new UserFrom();
    message.userFrom.userId = this.sharedService.getUser().id;

    message.userTo = new UserTo();

    if (
      this.sharedService.getTransaction().idUser ===
      this.sharedService.getUser().id
    )
      message.userTo.userId = this.sharedService.getTransaction().seller;
    else message.userTo.userId = this.sharedService.getTransaction().idUser;

    this.chatService.sendMessage(message);
  }
}
