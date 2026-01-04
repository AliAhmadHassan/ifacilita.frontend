import { User } from "src/app/models/user.model";
import { environment } from "src/environments/environment";
import { Message } from "./../../models/chat/chat-message.model";
import { EventEmitter, Injectable } from "@angular/core";
import { HubConnection, HubConnectionBuilder } from "@aspnet/signalr";
import { HttpClient } from "@angular/common/http";
import * as signalR from "@aspnet/signalr";
//import { Message } from '../models/message';

@Injectable({
  providedIn: "root",
})
export class ChatService {
  messageReceived = new EventEmitter<Message>();
  messageRegisterChat = new EventEmitter<Message>();
  connectionEstablished = new EventEmitter<Boolean>();

  private connectionIsEstablished = false;
  private _hubConnection: HubConnection;

  constructor(private http: HttpClient) {
    this.createConnection();
    this.registerOnServerEvents();
    this.startConnection();
  }

  getMessages(type: string, idtransaction: number) {
    let id: string;
    id = type.toUpperCase() + idtransaction.toString().padStart(23, "0");
    return this.http.get<any>(`${environment.baseChatApiUrl}/${id}`);
  }

  sendMessage(message: Message) {
    this._hubConnection.invoke("SendMessage", message);
  }

  public registry(user: any) {
    this._hubConnection.invoke("Login", user);
  }

  private createConnection() {
    this._hubConnection = new HubConnectionBuilder()
      .withUrl(environment.baseChatApiUrl + "Hub", {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets,
      })
      .build();
  }

  private startConnection(): void {
    this._hubConnection
      .start()
      .then(() => {
        this.connectionIsEstablished = true;
        console.log("Hub connection started");
        this.connectionEstablished.emit(true);
      })
      .catch((err) => {
        console.log("Error while establishing connection, retrying...");
        setTimeout(function () {
          this.startConnection();
        }, 5000);
      });
  }

  private registerOnServerEvents(): void {
    this._hubConnection.on("MessageReceived", (data: any) => {
      this.messageReceived.emit(data);
    });

    this._hubConnection.on("Receive", (data: any) => {
      this.messageReceived.emit(data);
    });

    this._hubConnection.on("chat", (data: any) => {
      this.messageRegisterChat.emit(data);
    });
  }
}
