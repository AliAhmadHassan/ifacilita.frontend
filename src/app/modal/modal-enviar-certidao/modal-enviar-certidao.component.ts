import { BsModalRef } from "ngx-bootstrap/modal";
import { Component, OnInit, Input } from "@angular/core";
import { Subject } from "rxjs/Subject";

@Component({
  selector: "app-modal-enviar-certidao",
  templateUrl: "./modal-enviar-certidao.component.html",
  styleUrls: ["./modal-enviar-certidao.component.scss"],
})
export class ModalEnviarCertidaoComponent implements OnInit {
  public onResult: Subject<boolean>;

  @Input() title: string;
  @Input() registryName: string;
  constructor(public modal: BsModalRef) {}

  ngOnInit(): void {
    this.onResult = new Subject();
  }
  onClose() {
    console.info("Dentro do HTML: false");
    this.onResult.next(false);
    this.modal.hide();
  }

  submit() {
    console.info("Dentro do HTML: true");
    this.onResult.next(true);
    this.modal.hide();
  }
}
