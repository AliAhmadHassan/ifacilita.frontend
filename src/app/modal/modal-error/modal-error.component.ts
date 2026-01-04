import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-error-delete',
  templateUrl: './modal-error.component.html',
  styleUrls: ['./modal-error.component.scss']
})
export class ModalErrorComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }

  onClose() {
    this.modal.hide()
  }

}
