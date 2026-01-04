import { ActivatedRoute, Router } from '@angular/router';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { Component, Input, OnInit } from '@angular/core';
import { SharedService } from 'src/app/logged-client/shared.service';
import { ContractViewModel } from 'src/app/models/view-model/contract-view-model';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-rgi-import-contract',
  templateUrl: './rgi-import-contract.component.html',
  styleUrls: ['./rgi-import-contract.component.scss']
})
export class RgiImportContractComponent implements OnInit {
  @Input()
  public certificateName: string;
  randId: number = (Math.floor((9999) * Math.random()));
  accordion="../../../../../../assets/icons/arrow round.png"

  title = 'dropzone';

  files: File[] = [];

  isReator:boolean = false;
  showUploadFile: boolean = true; 
  sharedService: SharedService;
  file: string;
  fileName: string = "Enviando para o servidor...";
  constructor(
    private transactionService: TransactionService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private router: Router) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {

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
      this.transactionService.postReciveContract(contractViewModel).subscribe((result: any)=>{
        this.file = result.contractToken;
        this.ifNotEmpty();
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
      this.fileName = "Visualizar o Escritura."
    }
  }

  onRemove(event) {
    console.log(event);
    this.files.splice(this.files.indexOf(event), 1);
  }

  clickAcordion(){
    if (this.accordion=="../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    }else
    this.accordion="../../../../../../assets/icons/arrow round.png"
   
  }
}
