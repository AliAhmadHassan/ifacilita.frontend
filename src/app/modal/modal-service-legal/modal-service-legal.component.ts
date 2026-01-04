import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-service-legal',
  templateUrl: './modal-service-legal.component.html',
  styleUrls: ['./modal-service-legal.component.scss']
})
export class ModalServiceLegalComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }

  onClose() {
    this.modal.hide()
  }
}
