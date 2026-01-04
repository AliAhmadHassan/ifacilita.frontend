
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-modal-oficio',
  templateUrl: './modal-oficio.component.html',
  styleUrls: ['./modal-oficio.component.scss']
})
export class ModalOficioComponent implements OnInit {

  @Input() title: string
  @Input() docURL: string;

  private url: SafeResourceUrl;
  html: SafeHtml;

  constructor(public modal: BsModalRef,
    private sanitizer: DomSanitizer) { 

  }

  ngOnInit(): void {
    if(this.docURL != undefined){
      let url = `${this.docURL}`;
      let html = `<object  type="application/pdf" width="100%" height="375" data="${url}" >Erro ao carregar certificado.</object>`
      this.url = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      this.html = this.sanitizer.bypassSecurityTrustHtml(html);
    }
  }

  onClose() {   
    this.modal.hide()
  
  }

  download(){
    var a = document.createElement("a");
    a.href = this.docURL;
    a.download = this.docURL;
    a.target = "new";
    // start download
    a.click(); 
  }

}
