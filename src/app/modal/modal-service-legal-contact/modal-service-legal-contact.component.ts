import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-service-legal-contact',
  templateUrl: './modal-service-legal-contact.component.html',
  styleUrls: ['./modal-service-legal-contact.component.scss']
})
export class ModalServiceLegalContactComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }
  onClose() {
    this.modal.hide()
  }

}
