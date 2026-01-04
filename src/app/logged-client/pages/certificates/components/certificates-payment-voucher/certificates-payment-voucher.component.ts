import { environment } from 'src/environments/environment';
import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { Router } from '@angular/router';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { Transaction } from './../../../../../models/transaction.model';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ModalService } from './../../../../../services/modal/modal.service';
import { ToastService } from './../../../../../toast.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-certificates-payment-voucher',
  templateUrl: './certificates-payment-voucher.component.html',
  styleUrls: ['./certificates-payment-voucher.component.scss']
})
export class CertificatesPaymentVoucherComponent implements OnInit {
  accordion = "../../../../../../assets/icons/arrow round.png"
  title = 'dropzone';

  files: File[] = [];

  showUploadFile: boolean = true;
  sharedService: SharedService;
  file: string;
  fileName: string = "Enviando para o servidor...";
  constructor(private transactionService: TransactionService,
    private router: Router,
    private transactionCertificationService: TransactionCertificationService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if (this.sharedService.getUser() != null) {
      this.loadDoc();
    }
    else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadDoc();
      });
    }

  }

  private loadDoc() {
    this.transactionService.getById(this.sharedService.getUser().iddefailtTransaction).subscribe((transaction: Transaction) => {
      this.sharedService.setTransaction(transaction);
      if (transaction.certificateVoucher != null) {
        this.file = transaction.certificateVoucher;
        this.ifNotEmpty();
      }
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
      transaction.certificateVoucher = reader.result.toString();
      transaction.certificateVoucher_FileName = this.files[0].name;

      this.files = [];
      this.file = "Processando";
      this.fileName = "Enviando para o servidor...";
      this.spinner.show();
      this.transactionService.put(transaction).subscribe((result) => {
        this.sharedService.setTransaction(transaction);

        let transactionCertification: TransactionCertification = new TransactionCertification();
        transactionCertification.idtransaction = this.sharedService.getTransaction().id;

        this.transactionCertificationService.createCertification(transactionCertification).subscribe(() => {
          this.spinner.hide();
          this.router.navigate(['/logged-certificates', 'wait-certificates', '2'])
          
        }, (error:any) =>{
          this.spinner.hide();
          this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
        });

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
}
