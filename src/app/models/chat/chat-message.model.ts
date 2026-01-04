import { UserFrom } from "./user-from.model";
import { UserTo } from "./user-to.model";

export class Message {
  transactionId: number;
  massageDate: Date;
  messageText: String;
  userTo: UserTo;
  userFrom: UserFrom;
}
