import { BsModalRef } from 'ngx-bootstrap/modal';
import { Component, OnInit, Input } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-modal-gerar-boleto',
  templateUrl: './modal-gerar-boleto.component.html',
  styleUrls: ['./modal-gerar-boleto.component.scss']
})
export class ModalGerarBoletoComponent implements OnInit {

  @Input() title: string
  @Input() billetURL: string;
  options: string[];
  answer: string = "";

  private url: SafeResourceUrl;
  html: SafeHtml;
  
  constructor(public modal: BsModalRef,
    private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    if(this.billetURL != undefined){
      let url = `${this.billetURL}`;
      let html = `<object  type="application/pdf" width="100%" height="375" data="${url}" >Erro ao carregar certificado.</object>`
      this.url = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      this.html = this.sanitizer.bypassSecurityTrustHtml(html);
    }
  }

  onClose() {   
    this.modal.hide();
  }

  onAgree_Click(){
    this.answer = "Agreed";
    this.modal.hide();
  }

  onDisagree_Click(){
    this.answer = "Desagree";
    this.modal.hide();
  }

  download(){
    var a = document.createElement("a");
    a.href = this.billetURL;
    a.download = this.billetURL;
    a.target = "new";
    // start download
    a.click(); 
  }
}
