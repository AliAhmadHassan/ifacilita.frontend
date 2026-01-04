import { Subject } from "rxjs";
import { TransactionFlowService } from "./../transaction-flow/transaction-flow.service";
import { SharedService } from "src/app/logged-client/shared.service";
import { ModalOficioComponent } from "./../../modal/modal-oficio/modal-oficio.component";
import { ModalCertidaoEnviadaComponent } from "./../../modal/modal-certidao-enviada/modal-certidao-enviada.component";
import { ModalEnviarCertidaoComponent } from "./../../modal/modal-enviar-certidao/modal-enviar-certidao.component";

import { ModalBoletoFinalizadoComponent } from "./../../modal/modal-boleto-finalizado/modal-boleto-finalizado.component";
import { ModalGerarBoletoComponent } from "./../../modal/modal-gerar-boleto/modal-gerar-boleto.component";
import { ModalServiceLegalContactComponent } from "./../../modal/modal-service-legal-contact/modal-service-legal-contact.component";
import { ModalServiceLegalComponent } from "./../../modal/modal-service-legal/modal-service-legal.component";
import { ModalDeleteComponent } from "./../../modal/modal-delete/modal-delete.component";
import { ModalErrorComponent } from "./../../modal/modal-error/modal-error.component";
import { ModalDocComponent } from "./../../modal/modalDoc/modal-doc/modal-doc.component";
import { ModalDocuSignComponent } from "./../../modal/modal-docu-sign/modal-docu-sign.component";
import { ModalSaveComponent } from "./../../modal/modal-save/modal-save.component";
import { Injectable } from "@angular/core";
import { BsModalService, BsModalRef } from "ngx-bootstrap/modal";
import { ModalSpinnersComponent } from "src/app/modal/modal-spinners/modal-spinners.component";
import { Observable } from "rxjs/Observable";

@Injectable({
  providedIn: "root",
})
export class ModalService {
  sharedService: SharedService;
  //public onEventResponse: Subject<boolean>;

  constructor(
    private bsModalService: BsModalService,
    private transactionFlowService: TransactionFlowService
  ) {
    this.sharedService = SharedService.getInstance();
    //this.onEventResponse = new Subject();
  }

  private showAlert(title: string, type: string, message: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(ModalSaveComponent);
    bsModalRef.content.type = type;
    bsModalRef.content.message = message;
    bsModalRef.content.title = title;
  }

  private showAlertDocuSign(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalDocuSignComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private showAlertDoc(title: string, type: string, imageSrc: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(ModalDocComponent);
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
    bsModalRef.content.message = imageSrc;
  }

  private deleteAlert(title: string, type: string) {
    const bsModalRef: BsModalRef =
      this.bsModalService.show(ModalDeleteComponent);
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private errorAlert(title: string, type: string) {
    const bsModalRef: BsModalRef =
      this.bsModalService.show(ModalErrorComponent);
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private legalService(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalServiceLegalComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private legalServiceContact(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalServiceLegalContactComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  bsModalRef: BsModalRef;
  ModalGerarBoletoService(
    title: string,
    type: string,
    billetURL: string
  ): Observable<string> {
    const initialState = {
      title: title,
      answer: "",
      billetURL: billetURL,
      type: type,
    };

    this.bsModalRef = this.bsModalService.show(ModalGerarBoletoComponent, {
      initialState,
    });

    return new Observable<string>(this.getConfirmSubscriber());
  }

  private getConfirmSubscriber() {
    return (observer) => {
      const subscription = this.bsModalService.onHidden.subscribe(
        (reason: string) => {
          observer.next(this.bsModalRef.content.answer);
          observer.complete();
        }
      );

      return {
        unsubscribe() {
          subscription.unsubscribe();
        },
      };
    };
  }

  private ModalBoletoFinalizadoService(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalBoletoFinalizadoComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private ModalEnviarCertidaoService(
    title: string,
    type: string,
    registryName?: string
  ) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalEnviarCertidaoComponent
    );

    var responseModal: boolean = false;

    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
    bsModalRef.content.registryName = registryName;

    /*
    bsModalRef.content.onResult.subscribe((result) => {
      this.onEventResponse.next(result);
    });
*/
    console.info("Dentro da criação do componente:" + responseModal);
    return responseModal;
  }

  private ModalCertidaoEnviadaService(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalCertidaoEnviadaComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  private ModalOficioService(title: string, type: string, docURL: string) {
    const initialState = {
      title: title,
      answer: "",
      docURL: docURL,
      type: type,
    };

    this.bsModalRef = this.bsModalService.show(ModalOficioComponent, {
      initialState,
    });

    /*     const bsModalRef: BsModalRef = this.bsModalService.show(ModalOficioComponent)
    bsModalRef.content.type = type
    bsModalRef.content.title = title
    bsModalRef.content.docURL = docURL */
  }

  private ModalSpinnersService(title: string, type: string) {
    const bsModalRef: BsModalRef = this.bsModalService.show(
      ModalSpinnersComponent
    );
    bsModalRef.content.type = type;
    bsModalRef.content.title = title;
  }

  showAlertSuccess(title: string, message) {
    this.showAlert(title, "success", message);
    this.refreshWorkflow();
  }

  showAlertSuccessDoc(title: string, imageSrc: string) {
    this.showAlertDoc(title, "success", imageSrc);
    this.refreshWorkflow();
  }

  showAlertSuccessDocuSign(title: string) {
    this.showAlertDocuSign(title, "success");
    this.refreshWorkflow();
  }

  deleteAlertMenssage(title: string) {
    this.deleteAlert(title, "delete");
    this.refreshWorkflow();
  }

  errorAlertMenssage(title: string) {
    this.errorAlert(title, "Erro");
    this.refreshWorkflow();
  }

  legalServiceAlert(title: string) {
    this.legalService(title, "success");
    this.refreshWorkflow();
  }

  legalServiceContactAlert(title: string) {
    this.legalServiceContact(title, "success");
    this.refreshWorkflow();
  }

  ModalGerarBoletoServiceAlert(
    title: string,
    billetURL: string
  ): Observable<string> {
    return this.ModalGerarBoletoService(title, "success", billetURL);
  }

  ModalBoletoFinalizadoServiceAlert(title: string) {
    this.ModalBoletoFinalizadoService(title, "success");
    this.refreshWorkflow();
  }

  ModalEnviarCertidaoServiceAlert(title: string, registryName?: string) {
    var resultModal = this.ModalEnviarCertidaoService(
      title,
      "success",
      registryName
    );
    this.refreshWorkflow();
    return resultModal;
  }

  ModalCertidaoEnviadaServiceAlert(title: string) {
    this.ModalCertidaoEnviadaService(title, "success");
    this.refreshWorkflow();
  }

  ModalOficioServiceServiceAlert(title: string, docURL: string) {
    this.ModalOficioService(title, "success", docURL);
    this.refreshWorkflow();
  }

  ModalSpinnersServiceAlert(title: string) {
    this.ModalSpinnersService(title, "success");
    this.refreshWorkflow();
  }

  refreshWorkflow() {
    if (
      this.sharedService.getUser() != null &&
      this.sharedService.getUser().iddefailtTransaction != undefined &&
      this.sharedService.getUser().iddefailtTransaction != null
    )
      this.transactionFlowService.refreshWorkflow(
        this.sharedService.getUser().iddefailtTransaction
      );
  }
}
