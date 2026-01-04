import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-boleto-finalizado',
  templateUrl: './modal-boleto-finalizado.component.html',
  styleUrls: ['./modal-boleto-finalizado.component.scss']
})
export class ModalBoletoFinalizadoComponent implements OnInit {
  
  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }
  onClose() {
    this.modal.hide()
  }


}
