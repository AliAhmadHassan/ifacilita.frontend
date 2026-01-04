import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { SharedService } from './../../../../shared.service';
import { TransactionCertificationService } from './../../../../../services/transaction-certification/transaction-certification.service';
import { TransactionCertification } from './../../../../../models/transaction-certification.model';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-wait-certificates',
  templateUrl: './wait-certificates.component.html',
  styleUrls: ['./wait-certificates.component.scss']
})
export class WaitCertificatesComponent implements OnInit {

  transactionCertifications: TransactionCertification[] = [];
  sharedService: SharedService;
  constructor(private transactionCertificationService: TransactionCertificationService,
    private modal: ModalService,
private spinner: NgxSpinnerService,
    private router: Router) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if(this.sharedService.getTransaction()!= null && this.sharedService.getTransaction() != undefined){
      this.loadCertifications();    
    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
        this.loadCertifications();
      });
    }
    this.router.navigate(["logged-certificates", "read-accept-certificates", "3"]);
  }

  loadCertifications(){
    this.transactionCertificationService.getByIdtransaction(this.sharedService.getTransaction().id).subscribe((transactionCertifications: TransactionCertification[])=>{
      this.transactionCertifications = transactionCertifications;
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  forceReceive(item: TransactionCertification){
    item.received = new Date();
    this.transactionCertificationService.put(item).subscribe(()=>{

    }, error =>{
      item.received = null;
    });
  }

}
