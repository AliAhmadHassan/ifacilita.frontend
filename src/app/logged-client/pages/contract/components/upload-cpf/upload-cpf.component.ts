import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastService } from './../../../../../toast.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { UserDocument } from './../../../../../models/user-document.model';
import { UserDocumentService } from './../../../../../services/user-document/user-document.service';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-upload-cpf',
  templateUrl: './upload-cpf.component.html',
  styleUrls: ['./upload-cpf.component.scss']
})
export class UploadCpfComponent implements OnInit {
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
    //TODO melhorar a forma que é feito a consulta
    this.userDocumentService.getById(this.sharedService.getUser().id).subscribe((userDocument: UserDocument) => {
      this.file = userDocument.socialSecurityNumber;
      this.ifNotEmpty();
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });

    this.isReator = this.sharedService.getUser().idUserProfile == 3;
    
  }

  onSelect(event) {
    console.log(event);
    this.files.push(...event.addedFiles);

    const formData = new FormData();

    const reader = new FileReader();
    reader.readAsDataURL(this.files[0]);
    reader.onload = () => {
        let userDocument: UserDocument = new UserDocument();
        userDocument.idUser = this.sharedService.getUser().id;
        userDocument.socialSecurityNumber = reader.result.toString();
        userDocument.socialSecurityNumber_FileName = this.files[0].name;
        this.files = [];
        this.file = "Processando";
        this.fileName = "Enviando para o servidor...";
        this.userDocumentService.post(userDocument).subscribe((result)=>{
          this.toastService.showSuccess("Documento importado com sucesso.", "Documento");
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
      this.fileName = "Visualizar o CPF."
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
