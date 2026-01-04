import { Transaction } from './../../../../../models/transaction.model';
import { SharedService } from './../../../../shared.service';
import { ToastService } from './../../../../../toast.service';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-show-contract',
  templateUrl: './show-contract.component.html',
  styleUrls: ['./show-contract.component.scss']
})
export class ShowContractComponent implements OnInit {

  accordion = "../../../../../../assets/icons/arrow round.png"
  title = 'dropzone';

  files: File[] = [];

  sharedService: SharedService;
  file: string;
  fileName: string = "Carregando...";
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
      if (transaction.contractToken != null) {
        this.file = transaction.contractToken;
        this.fileName = "Visualizar escritura";
      }
    }, (error: any) => {
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }
}
