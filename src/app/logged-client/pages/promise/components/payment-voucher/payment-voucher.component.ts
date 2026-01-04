import { ToastService } from './../../../../../toast.service';
import { Router } from '@angular/router';
import { Transaction } from './../../../../../models/transaction.model';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { UserDocumentService } from './../../../../../services/user-document/user-document.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { UserDocument } from './../../../../../models/user-document.model';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-payment-voucher',
  templateUrl: './payment-voucher.component.html',
  styleUrls: ['./payment-voucher.component.scss']
})
export class PaymentVoucherComponent implements OnInit {
  accordion="../../../../../../assets/icons/arrow round.png"
  title = 'dropzone';

  files: File[] = [];

  showUploadFile: boolean = true; 
  sharedService: SharedService;
  file: string;
  fileName: string = "Enviando para o servidor...";
  constructor(private transactionService: TransactionService,
    private router: Router,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if(this.sharedService.getUser() != null){
      this.loadDoc();
    }
    else {
    this.sharedService.userDataLoaded.subscribe(()=>{
      this.loadDoc();
    });
  }
    
  }

  private loadDoc() {
    this.spinner.show();
    this.transactionService.getById(this.sharedService.getUser().iddefailtTransaction).subscribe((transaction: Transaction) => {
      this.sharedService.setTransaction(transaction);
      if (transaction.  promiseVoucher != null) {
        this.file = transaction.promiseVoucher;
        this.ifNotEmpty();
      }
      this.spinner.hide();
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  onSelect(event) {
    console.log(event);
    this.files.push(...event.addedFiles);

    const formData = new FormData();

    const reader = new FileReader();
    reader.readAsDataURL(this.files[0]);
    reader.onload = () => {
        let transaction: Transaction = this.sharedService.getTransaction();
        transaction.promiseVoucher = reader.result.toString();
        transaction.promiseVoucher_FileName = this.files[0].name;
        this.files = [];
        this.file = "Processando";
        this.fileName = "Enviando para o servidor...";
        this.transactionService.put(transaction).subscribe((result)=>{
          this.toastService.showSuccess("Comprovante importado com sucesso.", "Documento");
          this.loadDoc();
        }, (error:any) =>{
          this.spinner.hide();
          this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
        });
    };

    this.ifNotEmpty();
  }

  ifNotEmpty() {
    if (this.files.length > 0 || this.file.length > 0) {
      this.showUploadFile = false;
      this.fileName = "Visualizar o Comprovante."
    }
  }

  onRemove(event) {
    console.log(event);
    this.files.splice(this.files.indexOf(event), 1);
  }


  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }
  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  SellerRecivedSignal(){
    this.transactionService.putSellerRecivedSignal(this.sharedService.getTransaction()).subscribe(()=>{
      this.router.navigate(['/logged-certificates', 'step-completed', 'for-signal-promise']);
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }
  clickAcordion(){
    if (this.accordion=="../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    }else
    this.accordion="../../../../../../assets/icons/arrow round.png"
   
  }

}
