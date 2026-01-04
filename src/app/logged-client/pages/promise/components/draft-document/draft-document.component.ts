import { ModalDocuSignComponent } from './../../../../../modal/modal-docu-sign/modal-docu-sign.component';
import { ToastService } from 'src/app/toast.service';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/logged-client/shared.service';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-draft-document',
  templateUrl: './draft-document.component.html',
  styleUrls: ['./draft-document.component.scss']
})
export class DraftDocumentComponent implements OnInit {
  accordion="../../../../../../assets/icons/arrow round.png"
  draftCheck: boolean = true;
  sharedService: SharedService;
  doc: string = "Carregando...";
  loading = false;
  constructor(private transactionService: TransactionService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if (this.sharedService.getTransaction() != null) {
      this.spinner.show();
      let document = this.transactionService.getPromiseDocument(this.sharedService.getTransaction().id).subscribe((doc: any) => {
        this.doc = doc.doc.replace('\\r', '');
        this.spinner.hide();
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    }
    else {
      this.spinner.show();
      this.sharedService.userDataLoaded.subscribe(() => {
        let document = this.transactionService.getPromiseDocument(this.sharedService.getTransaction().id).subscribe((doc: any) => {
          this.doc = doc.doc.replace('\\r', '');
          this.spinner.hide();
        }, (error:any) =>{
          this.spinner.hide();
          this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
        });
      });
    }
  }

  getBuyerName() {
    return this.sharedService.getTransaction().user;
  }

  getBuyerAddress() {
    return this.sharedService.getTransaction().user.address;
  }

  getSellerName() {
    return this.sharedService.getTransaction().user_Seller;
  }

  getPaymentForms() {
    return this.sharedService.getPaymentForms();
  }

  docusign(){
    this.loading = false;
    //
    this.spinner.show();
    this.transactionService.getCallDocusign(this.sharedService.getTransaction().id).subscribe((x:any)=>{
      console.log("docusign:" + JSON.stringify(x));
      this.loading = false
      this.modal.ModalSpinnersServiceAlert("")
      this.spinner.hide();
    }, error =>{
      this.loading = false
      this.spinner.hide();
      console.error("docusign-error:" + JSON.stringify(error));
    });
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }
  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

  
  clickAcordion(){
    if (this.accordion=="../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    }else
    this.accordion="../../../../../../assets/icons/arrow round.png"
   
  }

}
