import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-delete',
  templateUrl: './modal-delete.component.html',
  styleUrls: ['./modal-delete.component.scss']
})
export class ModalDeleteComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }

  onClose() {
    this.modal.hide()
  }

}
