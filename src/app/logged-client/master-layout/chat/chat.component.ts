import { NgxSpinnerService } from "ngx-spinner";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../services/modal/modal.service";
import { Message } from "./../../../models/chat/chat-message.model";
import { SharedService } from "src/app/logged-client/shared.service";
import { ChatService } from "./../../../services/chat/chat.service";
import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ElementRef,
} from "@angular/core";
import { UserFrom } from "src/app/models/chat/user-from.model";
import { UserTo } from "src/app/models/chat/user-to.model";
import { FormBuilder, FormGroup } from "@angular/forms";
import { ToastService } from "src/app/toast.service";

@Component({
  selector: "app-chat",
  templateUrl: "./chat.component.html",
  styleUrls: ["./chat.component.scss"],
})
export class ChatComponent implements OnInit {
  public form: FormGroup;

  @Output()
  onCloseClick = new EventEmitter();

  @Input()
  typeOfChat: string = "0";

  @Input()
  idtransaction: number = 3036;

  messages: any;
  message: string;
  sharedService: SharedService;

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
    private el: ElementRef
  ) {
    this.sharedService = SharedService.getInstance();

    this.form = this.fb.group({
      message: this.nMessage,
    });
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

    this.chatService.messageReceived.subscribe((message: any) => {
      this.toastService.showInfo(
        "Você recebeu uma nova mensagem",
        "Nova Mensagem"
      );
    });
  }

  SendedOrRecived(message) {
    if (Array.isArray(message)) {
      console.log("é um array");
      return;
    }

    console.info(message);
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

  saidaMessage() {
    console.log();
  }

  send() {
    let message = new Message();
    message.massageDate = new Date();
    message.messageText = this.nMessage.value;
    message.userFrom = new UserFrom();
    message.userFrom.userId = this.sharedService.getUser().id;

    message.userTo = new UserTo();
    message.userTo.userId = this.sharedService.transaction.user_Seller.id;

    console.info("Mensagem: " + this.message);
    console.info(JSON.stringify(message));
    this.chatService.sendMessage(message);

    this.nMessage.reset();
    this.el.nativeElement.querySelector("#inputMessage").focus();
  }
}
