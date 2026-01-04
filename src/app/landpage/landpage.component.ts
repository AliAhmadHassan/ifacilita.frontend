import { environment } from './../../environments/environment.prod';
import { ModalService } from 'src/app/services/modal/modal.service';
import { LandpageService } from './../services/landpage/landpage.service';
import { Component, HostListener, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-landpage',
  templateUrl: './landpage.component.html',
  styleUrls: ['./landpage.component.scss',
    './landpage.component-extra-large.scss',
    './landpage.component-large.scss',
    './landpage.component-medium.scss',
    './landpage.component-small.scss',
    './landpage.component-extra-small.scss',
    './landpage.component-caco.scss',
    './landpage.component-ipad.scss',
    './landpage.component-ipad-pro.scss']
})
export class LandpageComponent implements OnInit {

  imgLogout: string;
  classEntrar: string
  documentos: boolean = true;
  cadastro: boolean = true;
  certidoes: boolean = true;
  impostos: boolean = true;
  escritura: boolean = true;
  registro: boolean = true;
  mudTitulo: boolean = true; 
  contactName: string = '';
  contactEmail: string = '';
  contactMessage: string = '';
  constructor(private landpageService: LandpageService,
    private spinner: NgxSpinnerService,
    private modal: ModalService,

    ) {
    //window.onscroll = function() {this.scroolFunction()};
  }

  ngOnInit(): void {
    //window.onscroll = function() {this.scroolFunction()};


  }


  @HostListener('window:scroll', ['$event']) // for window scroll events
  scroolFunction(event) {
    if (document.body.scrollTop > (screen.availHeight - 100) || document.documentElement.scrollTop > (screen.availHeight - 100)) {
      document.getElementById("divMenu").className = "menu fixed";
      this.imgLogout = "assets/images/logout.svg"
      this.classEntrar = "entrar2"

    } else {
      document.getElementById("divMenu").className = "menu default";
      this.imgLogout = "assets/images/logout-1.svg"
      this.classEntrar = "entrar"
    }


  }


  comoFunciona_over(element, indice) {
    element.className = "item activated"
    document.querySelector(".como-funciona .como-funciona-image").className = "como-funciona-image image-" + indice + "  d-none d-lg-block";
  }

  comoFunciona_out(element, indice) {
    element.className = "item"
    //document.querySelector(".como-funciona .como-funciona-image").innerHTML = "<img src='assets/image/Group 858.png'/>"
  }


  cadastroMouseOver() {
    this.cadastro = false;
  }

  cadastroMouseOut() {
    this.cadastro = true;
  }

  documentosMouseOver() {
    this.documentos = false;
  }

  documentosMouseOut() {
    this.documentos = true;
  }

  certidoesMouseOver() {
    this.certidoes = false;
  }

  certidoesMouseOut() {
    this.certidoes = true;
  }

  impostosMouseOver() {
    this.impostos = false;
  }

  impostosMouseOut() {
    this.impostos = true;
  }

  escrituraMouseOver() {
    this.escritura = false;
  }

  escrituraMouseOut() {
    this.escritura = true;
  }

  registroMouseOver() {
    this.registro = false;
  }

  registroMouseOut() {
    this.registro = true;
  }

  mudTitMouseOver() {
    this.mudTitulo = false;
  }

  mudTitMouseOut() {
    this.mudTitulo = true;
  }

  benegiciosMouseOver(element: any) {

  }

  benegiciosMouseOut(element: any) {

  }

  sendMessage(){
    this.spinner.show();
    this.landpageService.post({name: this.contactName, email: this.contactEmail, message: this.contactMessage}).subscribe(()=>{
      this.spinner.hide();
      this.modal.showAlertSuccess('Mensagem enviado com sucesso',"")
    }, error =>{
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail)
    });
  }

}
