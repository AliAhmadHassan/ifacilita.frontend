import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-docu-sign',
  templateUrl: './modal-docu-sign.component.html',
  styleUrls: ['./modal-docu-sign.component.scss']
})
export class ModalDocuSignComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }

  onClose() {
    this.modal.hide()
  }

}
