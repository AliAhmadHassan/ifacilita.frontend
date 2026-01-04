import { Component, OnInit } from "@angular/core";
import { ChatService } from "src/app/services/chat/chat.service";
import { ToastService } from "src/app/toast.service";
import { SharedService } from "../shared.service";

@Component({
  selector: "app-ichat",
  templateUrl: "./ichat.component.html",
  styleUrls: ["./ichat.component.scss"],
})
export class IchatComponent implements OnInit {
  isCharVisible = false;
  showNavBar: boolean = false;
  isChatPanelVisible = false;
  isChatPanelVisible2 = false;

  sellerName: String;
  buyerName: String;

  isSeller: boolean;
  messageTo: string;
  userSelected: number;
  userSelectedName: string = "";

  constructor(
    private sharedService: SharedService,
    private chatService: ChatService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.sharedService.chatIsOpen = false;
    this.sharedService.chatIsRead = false;

    this.buyerName = this.sharedService.transaction?.user?.name;
    this.sellerName = this.sharedService.transaction?.user_Seller?.name;

    switch (this.sharedService.getUserType()) {
      case "Buyer":
        this.isSeller = false;
        this.userSelected = this.sharedService.getUser().id;
        this.userSelectedName = "FS";
        break;
      case "Seller":
        this.isSeller = true;
        this.userSelected = this.sharedService.transaction?.user_Seller?.id;
        this.userSelectedName = "FS";
        break;
    }
  }

  btnChatClick() {
    this.isCharVisible = !this.isCharVisible;
  }

  chatCloseClick() {
    this.isChatPanelVisible = false;
    this.sharedService.chatIsOpen = this.isChatPanelVisible;
    console.log("Chat aberto: " + this.sharedService.chatIsOpen);
  }

  showChatBroker() {
    this.isChatPanelVisible = true;
    this.sharedService.chatIsOpen = this.isChatPanelVisible;
    this.sharedService.chatIsRead = true;

    console.log("Chat aberto: " + this.sharedService.chatIsOpen);
  }
  showChatIfacilita() {}
  showChatOther() {
    this.isChatPanelVisible2 = true;
  }

  chatCloseClick2() {
    this.isChatPanelVisible2 = false;
  }
}
