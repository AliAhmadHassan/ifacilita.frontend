import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { Component, OnInit, Input } from '@angular/core';
import { SharedService } from 'src/app/logged-client/shared.service';
import { UserDocument } from 'src/app/models/user-document.model';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { UserDocumentService } from 'src/app/services/user-document/user-document.service';
import { ToastService } from 'src/app/toast.service';

@Component({
  selector: 'app-upload-certification',
  templateUrl: './upload-certification.component.html',
  styleUrls: ['./upload-certification.component.scss']
})
export class UploadCertificationComponent implements OnInit {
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
  constructor(private userDocumentService: UserDocumentService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService,
    private transactionCertificationService: TransactionCertificationService) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {

  }

  private loadDoc() {
    //TODO melhorar a forma que é feito a consulta
    this.userDocumentService.getById(this.sharedService.getUser().id).subscribe((userDocument: UserDocument) => {
      this.file = userDocument.identityCard;
      this.ifNotEmpty();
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
      let transactionCertification: TransactionCertification = new TransactionCertification();
      transactionCertification.certificateName = reader.result.toString();
      transactionCertification.certificateFilename = this.files[0].name;
      transactionCertification.idtransaction = this.sharedService.getTransaction().id;

      this.files = [];
      this.file = "Processando";
      this.fileName = "Enviando para o servidor...";
      this.transactionCertificationService.uploadDocument(this.certificateName, transactionCertification).subscribe(()=>{
        this.toastService.showSuccess("Documento importado com sucesso.", "Documento");
        this.certificateName = "";
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      })
    };

    this.ifNotEmpty();
  }

  ifNotEmpty() {
    if (this.files.length > 0 || this.file.length > 0) {
      this.showUploadFile = false;
      this.fileName = "Visualizar o RG."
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
