import { ModalService } from './../../services/modal/modal.service';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-certidao-enviada',
  templateUrl: './modal-certidao-enviada.component.html',
  styleUrls: ['./modal-certidao-enviada.component.scss']
})
export class ModalCertidaoEnviadaComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef,) { }

  ngOnInit(): void {
  }
  onClose() {
    this.modal.hide()
    
  }



}
