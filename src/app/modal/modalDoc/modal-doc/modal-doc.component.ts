import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-modal-doc',
  templateUrl: './modal-doc.component.html',
  styleUrls: ['./modal-doc.component.scss']
})
export class ModalDocComponent implements OnInit {

  @Input() title: string
  @Input() imageSrc: string
  constructor(public modal: BsModalRef) { }

  ngOnInit(): void {
  }

  onClose() {
    this.modal.hide()
  }
}
