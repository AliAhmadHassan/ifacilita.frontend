import { environment } from 'src/environments/environment';
import { ModalGerarBoletoComponent } from './../../../../../modal/modal-gerar-boleto/modal-gerar-boleto.component';
import { ModalService } from './../../../../../services/modal/modal.service';


import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-list-certificates',
  templateUrl: './list-certificates.component.html',
  styleUrls: ['./list-certificates.component.scss']
})
export class ListCertificatesComponent implements OnInit {


  sharedService: SharedService;

  isEnabled: boolean = false;
  transactionCertifications: TransactionCertification[] = [];
  constructor(private transactionFlowService: TransactionFlowService,
    private router: Router,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private transactionCertificationService: TransactionCertificationService) {
    this.sharedService = SharedService.getInstance();
   }

  ngOnInit(): void {
    if(this.sharedService.getTransaction()!= null && this.sharedService.getTransaction() != undefined){
      this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
      this.loadCertifications();    
    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
        this.loadCertifications();
      });
    }
    this.sharedService.workflow_onchange.subscribe(()=>{
      
    });
    
  }

  loadCertifications(){
    this.spinner.show();
    this.transactionCertificationService.getListOfCertification(this.sharedService.getTransaction().id).subscribe((transactionCertifications: TransactionCertification[])=>{
      this.transactionCertifications = transactionCertifications;
      this.spinner.hide();
      this.isStepEnabled();
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  downloadBillet(){
    this.router.navigate(['/logged-certificates', 'payment-certificates', '1'])
  }

  isStepEnabled(){
    let flow = SharedService.workflow.filter((flow)=>{
      return (flow.idplatform_workflow == 1 && flow.did == false) ||
        ((flow.idplatform_sub_workflow == 4 || flow.idplatform_sub_workflow == 2) && flow && flow.did == false);
    });

    let flowWait = SharedService.workflow.filter((flowWait)=>{
      return (flowWait.idplatform_sub_workflow == 16 || flowWait.idplatform_sub_workflow == 18) && flowWait && flowWait.did == true;
    });

    if(flowWait.length == 0 && this.sharedService.getTransaction().certificateVoucher != undefined && this.sharedService.getTransaction().certificateVoucher != null){
      //this.router.navigate(['/logged-certificates', 'wait-certificates', '2']);
      this.router.navigate(['/logged-certificates', 'read-accept-certificates', '3']);
    };

    if(flowWait.length > 0)
      this.router.navigate(['/logged-certificates', 'read-accept-certificates', '3']);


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

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }
  
  modalOn(){
   
 
  }

  requestBillet(){
    this.spinner.show();
    this.transactionCertificationService.requestCertification(this.sharedService.getTransaction().id).subscribe((billet: any)=>{
      this.spinner.hide();
      this.modal.ModalGerarBoletoService("Boleto", "success", billet.billet).subscribe((answer) => {
        
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }



  getTotalValue(){
    let total:number = 0;
    this.transactionCertifications.forEach(certification => {
      total+= certification.value;
    });
    return total;
  }
}
