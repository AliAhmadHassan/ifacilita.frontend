import { Router } from '@angular/router';
import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { Component, OnInit } from '@angular/core';
import { TransactionCertificationService } from 'src/app/services/transaction-certification/transaction-certification.service';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-upload-documents',
  templateUrl: './upload-documents.component.html',
  styleUrls: ['./upload-documents.component.scss']
})
export class UploadDocumentsComponent implements OnInit {

  sharedService: SharedService;
  isEnabled: boolean = false;
  certifications: TransactionCertification[] = null;
  constructor(private transactionFlowService: TransactionFlowService,
    private transactionCertificationService: TransactionCertificationService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private router: Router) {
    this.sharedService = SharedService.getInstance();
   }

  ngOnInit(): void {
    if(this.sharedService.getTransaction()!= null && this.sharedService.getTransaction() != undefined){
      this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
      this.loadCertification();
    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
        this.loadCertification();
      });
    }
    this.sharedService.workflow_onchange.subscribe(()=>{
      this.isStepEnabled();
    });
    
  }
  loadCertification() {
    this.transactionCertificationService.getListOfCertificationForUpload(this.sharedService.getTransaction().id).subscribe((certifications: TransactionCertification[])=>{
      this.certifications = certifications;
      if(this.certifications.length == 0 && this.getTask(2) == 'did' && this.getTask(4) == 'did'){
        this.router.navigate(["logged-contract", "read-accept-certificates", 3]);
      };
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  isStepEnabled(){
    let flow = SharedService.workflow.filter((flow)=>{
      return flow.idplatform_workflow == 1 && flow.did == false;
    });

    if(flow.length == 0)
      return this.isEnabled = true;
    else
      return this.isEnabled = false;
  }

  getTask(id:number){
    let flow = SharedService.workflow.filter((flow)=>{
      return flow.idplatform_sub_workflow == id;
    });

    if(flow != undefined && flow.length > 0 && flow[0].did == true)
      return 'did';
    else if(flow != undefined && flow.length > 0 && flow[0].doing == true)
      return 'doing'
    else return ''
  } 

  haveSpouse(){
    return this.sharedService.getUser().userSpouseSocialSecurityNumber != null;
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }
}
