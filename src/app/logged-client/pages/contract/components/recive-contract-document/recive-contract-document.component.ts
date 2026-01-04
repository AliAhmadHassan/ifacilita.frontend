import { ContractViewModel } from './../../../../../models/view-model/contract-view-model';
import { SharedService } from './../../../../shared.service';
import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { TransactionService } from './../../../../../services/transaction/transaction.service';
import { Transaction } from './../../../../../models/transaction.model';
import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-recive-contract-document',
  templateUrl: './recive-contract-document.component.html',
  styleUrls: ['./recive-contract-document.component.scss']
})
export class ReciveContractDocumentComponent implements OnInit {

  idtransaction: number;
  transaction: Transaction;
  transactionCertifications: TransactionCertification[] = [];

  files: File[] = [];

  showUploadFile: boolean = true;
  sharedService: SharedService;
  file: string;
  fileName: string = "Enviando para o servidor...";
  constructor(private transactionCertificationService: TransactionCertificationService,
    private transactionService: TransactionService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private router: Router) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.idtransaction = Number.parseInt(this.route.snapshot.paramMap.get("id"));
    this.transactionService.getById(this.idtransaction).subscribe((transaction: Transaction) => {
      this.transaction = transaction;

      if (this.transaction.contractToken != null && this.transaction.contractToken != undefined && this.transaction.contractToken != "")
        this.file = this.transaction.contractToken;
      this.ifNotEmpty();
    }, (error: any) => {
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
    this.transactionCertificationService.getByIdtransaction(this.idtransaction).subscribe((transactionCertifications: TransactionCertification[]) => {
      this.transactionCertifications = transactionCertifications;
    }, (error: any) => {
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
      let contractViewModel: ContractViewModel = new ContractViewModel();
      contractViewModel.idTransaction = this.sharedService.getTransaction().id;
      contractViewModel.base64File = reader.result.toString();
      contractViewModel.fileName = this.files[0].name;
      this.files = [];
      this.file = "Processando";
      this.fileName = "Enviando para o servidor...";
      this.transactionService.postReciveContract(contractViewModel).subscribe((result: any) => {
        this.file = result.contractToken;
        this.ifNotEmpty();
      }, (error: any) => {
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    };
    this.ifNotEmpty();

  }

  ifNotEmpty() {
    if (this.files.length > 0 || this.file.length > 0) {
      this.showUploadFile = false;
      this.fileName = "Visualizar a Escritura."
    }
  }
}
