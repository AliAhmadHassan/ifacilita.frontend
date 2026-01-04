import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IchatComponent } from "./ichat.component";
import { IchatMessageComponent } from "./ichat-message/ichat-message.component";

@NgModule({
  declarations: [IchatComponent, IchatMessageComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [IchatComponent],
})
export class IchatModule {}
