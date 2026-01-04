import { ModalService } from './../../../services/modal/modal.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from './../../../toast.service';
import { User } from './../../../models/user.model';
import { UserService } from './../../../services/user/user.service';
import { Transaction } from './../../../models/transaction.model';
import { TransactionService } from './../../../services/transaction/transaction.service';
import { TransactionHiredService } from './../../../services/transaction-hired/transaction-hired.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { Component, OnInit } from '@angular/core';
import { TransactionHired } from 'src/app/models/transaction-hired.model';
import { TransactionFlowService } from 'src/app/services/transaction-flow/transaction-flow.service';
import { environment } from 'src/environments/environment';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.scss']
})
export class PanelComponent implements OnInit {

  name: String = "José Carlos Carvalho";
  sharedService: SharedService;

  showSignalPromise: boolean = false;
  showCertification: boolean = false;
  showITBI: boolean = false;
  showContract: boolean = false;
  showRGI: boolean = false;
  showIPTU: boolean = false;
  showMudTit: boolean = false;

  transactionHireds: TransactionHired[];

  constructor(private transactionHiredService: TransactionHiredService,
    private transactionService: TransactionService,
    private userService: UserService,
    private toastService: ToastService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private transactionFlowService: TransactionFlowService,

    private router: Router) { 
      this.sharedService = SharedService.getInstance();

      let origin = this.route.snapshot.paramMap.get("origin");

      if(origin == 'for-signal-promise')
        this.showSignalPromise_click();
      else if(origin == 'for-certification')
        this.showCertification_click();
      else if(origin == 'for-itbi')
        this.showITBI_click();
      else if(origin == 'for-contract')
        this.showContract_click();
      else if(origin == 'for-rgi')
        this.showRGI_click();
      else if(origin == 'for-iptu')
        this.showIPTU_click();
      else if(origin == 'for-mud-tit')
        this.showMudTit_click();
  }

  getName(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().name;
  }

  ngOnInit(): void {
    this.sharedService.userDataLoaded.subscribe(()=>{
    if(this.sharedService.getTransaction() != null)
      this.transactionHiredService.getByIdTransaction(this.sharedService.getTransaction().id).subscribe((transactionHireds: TransactionHired[]) => {
        this.transactionHireds = transactionHireds;
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  back(){
    this.showSignalPromise = false;
    this.showCertification = false;
    this.showITBI = false;
    this.showContract = false;
    this.showRGI = false;
    this.showIPTU = false;
    this.showMudTit = false;
  }

  showSignalPromise_click(){
    this.showSignalPromise = true;
  }

  showCertification_click(){
    this.showCertification = true;
  }

  showITBI_click(){
    this.showITBI = true;
  }

  showContract_click(){
    this.showContract = true;
  }

  showRGI_click(){
    this.showRGI = true;
  }

  showIPTU_click(){
    this.showIPTU = true;
  }

  showMudTit_click(){
    this.showMudTit = true;
  }

  
  async contractAllStep_click(){
    this.spinner.show();
    await this.createTransaction();
    
    let transactionHired: TransactionHired = new TransactionHired();
    transactionHired.idTransaction = this.sharedService.getTransaction().id;

    for (let i = 2; i <= 8; i++) {
      transactionHired.idPlatformWorkflow = i;
      await this.transactionHiredService.post(transactionHired).toPromise();
    }
    

    this.transactionHiredService.getByIdTransaction(this.sharedService.getTransaction().id).subscribe((transactionHireds: TransactionHired[]) => {
      this.transactionHireds = transactionHireds;
      if(this.sharedService.getUser() != null && this.sharedService.getUser().iddefailtTransaction != undefined && this.sharedService.getUser().iddefailtTransaction != null)
      this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });

    this.spinner.hide();
    this.router.navigate(["logged-register", "other-members"]);
  }


  async contractSignalPromiseStep_click(){
    this.contractService(2);
    this.router.navigate(['logged-register','register', 'for-signal-promise']);
  }

  async contractCertificationStep_click(){
    this.contractService(3);
    this.router.navigate(['logged-register','register', 'for-certification']);
  }

  async contractITBIStep_click(){
    this.contractService(4);
    this.router.navigate(['logged-register','register', 'for-itbi']);

  }

  async contractContractStep_click(){
    this.contractService(5);
    this.router.navigate(['logged-register','register', 'for-contract']);
  }

  async contractRGIStep_click(){
    this.contractService(6);
    this.router.navigate(['logged-register','register', 'for-rgi']);
  }

  async contractIPTUStep_click(){
    this.contractService(7);
    this.router.navigate(['logged-register','register', 'for-iptu']);
  }

  async contractMudTitStep_click(){
    this.contractService(8);
    this.router.navigate(['logged-register','register', 'for-mud-tit']);
  }

  async contractService(idPlatformWorkflow: number){
    if(this.transactionHireds == null || this.transactionHireds == undefined || this.transactionHireds.filter((aux)=>{
      return aux.idPlatformWorkflow === idPlatformWorkflow;
    }).length == 0){
      this.spinner.show();

      await this.createTransaction();
      
      let transactionHired: TransactionHired = new TransactionHired();
      transactionHired.idTransaction = this.sharedService.getTransaction().id;
      transactionHired.idPlatformWorkflow = idPlatformWorkflow;
      await this.transactionHiredService.post(transactionHired).toPromise();
      this.sharedService.reloadNavgation();

      this.transactionHiredService.getByIdTransaction(this.sharedService.getTransaction().id).subscribe((transactionHireds: TransactionHired[]) => {
        if(this.sharedService.getUser() != null && this.sharedService.getUser().iddefailtTransaction != undefined && this.sharedService.getUser().iddefailtTransaction != null)
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);

        this.transactionHireds = transactionHireds;

        this.spinner.hide();
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    } else {
      this.toastService.showError("Serviço ja contratado.", "");
    }
  }

  async createTransaction(){
    if(this.sharedService.getTransaction() == null || this.sharedService.getTransaction() == undefined){
      let transaction: Transaction = new Transaction();
      if(this.sharedService.getUser().idUserProfile == 1)
        transaction.idUser = this.sharedService.getUser().id;
      else if(this.sharedService.getUser().idUserProfile == 2)
        transaction.seller = this.sharedService.getUser().id;

      let transactionIn = await this.transactionService.postSync(transaction);
      this.sharedService.setTransaction(transactionIn);
      let user = this.sharedService.getUser();
      user.iddefailtTransaction = transactionIn.id;



     const userReturned = await this.userService.put(user).toPromise();
     this.sharedService.setUser(userReturned);
    }
  }
}
