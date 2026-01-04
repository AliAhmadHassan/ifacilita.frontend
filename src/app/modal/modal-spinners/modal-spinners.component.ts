import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-spinners',
  templateUrl: './modal-spinners.component.html',
  styleUrls: ['./modal-spinners.component.scss']
})
export class ModalSpinnersComponent implements OnInit {

  @Input() title: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }
  onClose() {
    this.modal.hide()
  }

}
