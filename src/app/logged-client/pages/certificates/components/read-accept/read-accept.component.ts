import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { Router } from "@angular/router";
import { TransactionFlowService } from "./../../../../../services/transaction-flow/transaction-flow.service";
import { ToastService } from "./../../../../../toast.service";

import { TransactionCertificationService } from "./../../../../../services/transaction-certification/transaction-certification.service";
import { SharedService } from "src/app/logged-client/shared.service";
import { TransactionCertification } from "./../../../../../models/transaction-certification.model";
import { Component, OnInit } from "@angular/core";
import { Certificate } from "crypto";
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: "app-read-accept",
  templateUrl: "./read-accept.component.html",
  styleUrls: ["./read-accept.component.scss"],
})
export class ReadAcceptComponent implements OnInit {
  showModal: boolean = false;
  transactionCertifications: TransactionCertification[] = [];
  sharedService: SharedService;
  transactionCertificationRefuse: TransactionCertification;

  constructor(
    private transactionCertificationService: TransactionCertificationService,
    private notifyService: ToastService,
    private spinner: NgxSpinnerService,
    private transactionFlowService: TransactionFlowService,
    private router: Router,
    public modal: ModalService
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    
    this.changeButton();

    if (this.sharedService.getUser() != null) {
      this.spinner.show();
      this.loadDoc();
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.spinner.show();
        this.loadDoc();
      });
    }
    this.isBuyer();
    this.isSeller();
  }

  showButtonNext() {
    let qtdContract = this.transactionCertifications.length;
    let qtdAccept = 0;

    if (this.isSeller()) {
      this.transactionCertifications.forEach((c) => {
        if (c.sellerAccept) {
          qtdAccept++;
        }
      });
      return qtdContract == qtdAccept;
    }

    if (this.isBuyer()) {
      this.transactionCertifications.forEach((c) => {
        if (c.buyerAccept) {
          qtdAccept++;
        }
      });
      return qtdContract == qtdAccept;
    }
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  loadDoc() {
    this.transactionCertificationService
      .getByIdtransaction(this.sharedService.getUser().iddefailtTransaction)
      .subscribe(
        (transactionCertifications: TransactionCertification[]) => {
          this.transactionCertifications = transactionCertifications;
          this.spinner.hide();

          let pending = this.transactionCertifications.filter((item) => {
            return item.expirationDate == null;
          });

          if (pending.length > 0) {
            this.Loading();
          }
        },
        (error: any) => {
          this.spinner.hide();
          this.modal.errorAlertMenssage(
            "Tivemos um problema ao processar esta solicitação, favor contatar " +
              environment.suporteEmail
          );
          console.log("error: " + JSON.stringify(error));
        }
      );
  }

  interval;
  Loading() {
    /*      this.interval = setInterval(() => {
      this.loadDoc();
    },60*1000)  */
  }

  btnDisagree_click(transactionCertification: TransactionCertification) {
    this.transactionCertificationRefuse = transactionCertification;
    this.showModal = true;
  }

  btnAgree_click(transactionCertification: TransactionCertification) {
    if (this.sharedService.getUser().idUserProfile == 2) {
      transactionCertification.sellerRefuse = false;
      transactionCertification.sellerWeSolve = false;
      transactionCertification.sellerAccept = true;
    } else if (this.sharedService.getUser().idUserProfile == 1) {
      transactionCertification.buyerRefuse = false;
      transactionCertification.buyerWeSolve = false;
      transactionCertification.buyerAccept = true;
    }
    this.transactionCertificationService
      .put(transactionCertification)
      .subscribe(
        () => {
          this.notifyService.showSuccess(
            "Certificado aceito com sucesso.",
            transactionCertification.certificateName
          );
          this.transactionFlowService.refreshWorkflow(
            this.sharedService.getUser().iddefailtTransaction
          );
        },
        (error: any) => {
          this.spinner.hide();
          this.modal.errorAlertMenssage(
            "Tivemos um problema ao processar esta solicitação, favor contatar " +
              environment.suporteEmail
          );
          console.log("error: " + JSON.stringify(error));
        }
      );
  }

  classAccept(transactionCertification: TransactionCertification) {
    if (
      this.sharedService.getUser().idUserProfile == 2 &&
      transactionCertification.sellerAccept
    )
      return "yes";
    else if (
      this.sharedService.getUser().idUserProfile == 1 &&
      transactionCertification.buyerAccept
    )
      return "yes";

    return "undefined";
  }

  classRefuse(transactionCertification: TransactionCertification) {
    if (
      transactionCertification.buyerRefuse ||
      transactionCertification.sellerRefuse
    )
      return "yes";
    return "undefined";
  }

  classWeSolve(transactionCertification: TransactionCertification) {
    if (
      transactionCertification.buyerWeSolve ||
      transactionCertification.sellerWeSolve
    )
      return "yes";
    return "undefined";
  }

  background_click() {
    this.showModal = false;
  }

  iSolve() {
    if (this.sharedService.getUser().idUserProfile == 2) {
      this.transactionCertificationRefuse.sellerRefuse = true;
      this.transactionCertificationRefuse.sellerAccept = false;
      this.transactionCertificationRefuse.sellerWeSolve = false;
    } else if (this.sharedService.getUser().idUserProfile == 1) {
      this.transactionCertificationRefuse.buyerRefuse = true;
      this.transactionCertificationRefuse.buyerAccept = false;
      this.transactionCertificationRefuse.buyerWeSolve = false;
    }
    this.transactionCertificationService
      .put(this.transactionCertificationRefuse)
      .subscribe(
        () => {
          this.notifyService.showSuccess(
            "Certificado rejeitado com sucesso.",
            "Sucesso."
          );
          this.transactionFlowService.refreshWorkflow(
            this.sharedService.getUser().iddefailtTransaction
          );
          this.background_click();
        },
        (error: any) => {
          this.spinner.hide();
          this.modal.errorAlertMenssage(
            "Tivemos um problema ao processar esta solicitação, favor contatar " +
              environment.suporteEmail
          );
          console.log("error: " + JSON.stringify(error));
        }
      );
  }

  weSolve() {
    if (this.sharedService.getUser().idUserProfile == 2) {
      this.transactionCertificationRefuse.sellerRefuse = true;
      this.transactionCertificationRefuse.sellerWeSolve = true;
      this.transactionCertificationRefuse.sellerAccept = false;
    } else if (this.sharedService.getUser().idUserProfile == 1) {
      this.transactionCertificationRefuse.buyerRefuse = true;
      this.transactionCertificationRefuse.buyerWeSolve = true;
      this.transactionCertificationRefuse.buyerAccept = false;
    }
    this.transactionCertificationService
      .put(this.transactionCertificationRefuse)
      .subscribe(
        () => {
          this.notifyService.showSuccess(
            "Pedido juridico cadastrado com sucesso.",
            "Sucesso."
          );
          this.transactionFlowService.refreshWorkflow(
            this.sharedService.getUser().iddefailtTransaction
          );
          this.background_click();
        },
        (error: any) => {
          this.spinner.hide();
          this.modal.errorAlertMenssage(
            "Tivemos um problema ao processar esta solicitação, favor contatar " +
              environment.suporteEmail
          );
          console.log("error: " + JSON.stringify(error));
        }
      );
  }

  certificateClick(certificate: TransactionCertification) {
    if (certificate.certificatePath.indexOf("amazonaws.com") > 0) {
    } else {
      this.router.navigate([`./assets/pdfs/${certificate.certificatePath}`]);
    }
    //./assets/pdfs/{{transactionCertification.certificateFilename}}
  }

  forceReceive(item: TransactionCertification) {
    item.received = new Date();
    this.transactionCertificationService.put(item).subscribe(
      () => {},
      (error) => {
        item.received = null;
      }
    );
  }

  showPrevision(transactionCertifications: TransactionCertification[]) {
    let isVisible: Boolean = false;
    transactionCertifications.forEach((transactionCertification) => {
      if (transactionCertification.received == null) isVisible = true;
    });

    return isVisible;
  }

  viewPdf(certificate: TransactionCertification) {
    /* if(certificate.certificatePath.substring(certificate.certificatePath.length-3) == 'pdf'){ */
    var a = document.createElement("a");
    a.href = certificate.certificatePath;
    a.download = certificate.certificatePath;
    a.target = "new";
    // start download
    a.click();
    /*     } else {
      this.modal.ModalOficioServiceServiceAlert("", certificate.certificatePath);
    } */
  }

  changeButton() {
    return true;
  }

  btnNext_click() {
    //Aqui deve ter o switch para solicitar os dados do ITBI

    //logged-contract
    this.router.navigate([
      "/logged-certificates",
      "step-completed",
      "for-certification",
    ]);
    /* if(this.router.url.indexOf("logged-contract"))
      this.router.navigate([ '/logged-itbi', 'contract-registry']);
    else
      this.router.navigate([ '/logged-itbi', 'itbi-registry']); */
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }
}
