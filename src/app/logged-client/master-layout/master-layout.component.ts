import { SharedService } from "src/app/logged-client/shared.service";
import { ChatService } from "./../../services/chat/chat.service";
import { Component, OnInit } from "@angular/core";
import { ToastService } from "src/app/toast.service";

@Component({
  selector: "app-master-layout",
  templateUrl: "./master-layout.component.html",
  styleUrls: ["./master-layout.component.scss"],
})
export class MasterLayoutComponent implements OnInit {
  isCharVisible = false;
  showNavBar: boolean = false;
  isChatPanelVisible = false;
  isChatPanelVisible2 = false;
  sharedService: SharedService;

  constructor(
    private chatService: ChatService,
    private toastService: ToastService
  ) {
    this.sharedService = SharedService.getInstance();
    this.sharedService.showNav$.subscribe((resp) => (this.showNavBar = resp));
  }

  ngOnInit(): void {
    this.chatService.messageReceived.subscribe((message: any) => {
      console.log(
        "Chat Aberto (master-layout-componente):" +
          this.sharedService.chatIsOpen
      );

      if (!this.sharedService.chatIsOpen && !this.sharedService.chatIsRead) {
        this.toastService.showInfo(
          "Você recebeu uma nova mensagem",
          "Nova Mensagem"
        );
      }
    });

    this.chatService.messageReceived.subscribe((message: any) => {});

    this.chatService.connectionEstablished.subscribe(() => {
      let user = this.sharedService.getUser();
      this.chatService.registry({
        nome: user.name,
        userId: user.id,
      });
    });
    //this.sharedService.userDataLoaded.subscribe(()=>{

    //});
  }

  btnChatClick() {
    this.isCharVisible = !this.isCharVisible;
  }

  chatCloseClick() {
    this.isChatPanelVisible = false;
  }

  showChatBroker() {
    this.isChatPanelVisible = true;
  }
  showChatIfacilita() {}
  showChatOther() {
    this.isChatPanelVisible2 = true;
  }

  chatCloseClick2() {
    this.isChatPanelVisible2 = false;
  }

  getOtherIdUser() {
    if (
      this.sharedService.getTransaction().idUser ===
      this.sharedService.getUser().id
    )
      return this.sharedService.getTransaction().seller;
    else return this.sharedService.getTransaction().idUser;
  }

  getBrokerIdUser() {
    return Number.parseInt(
      this.sharedService.getUser().broker.registrationNumber
    );
  }
}
