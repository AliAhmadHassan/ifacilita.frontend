import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalService } from 'src/app/services/modal/modal.service';
import { TransactionFlowService } from 'src/app/services/transaction-flow/transaction-flow.service';
import { SharedService } from '../../shared.service';

@Component({
  selector: 'app-pre-register',
  templateUrl: './pre-register.component.html',
  styleUrls: ['./pre-register.component.scss']
})
export class PreRegisterComponent implements OnInit {
  origin: string;
  withRealtor: boolean = false;
  public sharedService: SharedService;
  constructor(private transactionFlowService: TransactionFlowService,
    private route: ActivatedRoute,
    private modal: ModalService,
    private router: Router) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.sharedService.userDataLoaded.subscribe(() => {
      if (this.sharedService.getUser().iddefailtTransaction != null)
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
    });

    this.origin = this.route.snapshot.paramMap.get("origin");

  }

  getTask(id: number) {
    let flow = SharedService.workflow.filter((flow) => {
      return flow.idplatform_sub_workflow == id;
    });

    if (flow != undefined && flow.length > 0 && flow[0].did == true)
      return 'did';
    else if (flow != undefined && flow.length > 0 && flow[0].doing == true)
      return 'doing'
    else return ''
  }

  withRealtorChanged(withRealtor: boolean) {
    this.withRealtor = withRealtor

  }

  getProfile() {
    if (this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  transactionRegistred() {
    return this.sharedService.getUser().iddefailtTransaction != null;
  }

  btnNext_click() {
    if(this.sharedService.getTransaction().user_Seller == null || this.sharedService.getTransaction().user_Seller.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o vendedor preencher o dados cadastrais.");
      return;
    } else if( this.sharedService.getTransaction().user == null || this.sharedService.getTransaction().user.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o comprador preencher o dados cadastrais.");
      return;
    }

    if (this.origin == "for-signal-promise")
      this.router.navigate(["logged-promise","step-completed", this.origin, "registry"]);
    else if (this.origin == "for-certification")
      this.router.navigate(["logged-certificates","step-completed", this.origin, "registry"]);
    else if (this.origin == "for-itbi")
      this.router.navigate(['/logged-itbi',"step-completed", this.origin, "registry"]);
    else if (this.origin == "for-contract")
      this.router.navigate(['/logged-contract',"step-completed", this.origin, "registry"]);
    else if (this.origin == "for-iptu")
      this.router.navigate(['/logged-iptu',"step-completed", this.origin, "registry"]);
    else if (this.origin == "for-mud-tit")
      this.router.navigate(['/logged-mud-tit',"step-completed", this.origin, "registry"]);
    else if (this.origin == "for-rgi"){
        //logged-rgi/info-rgi/for-rgi
        this.router.navigate(['logged-rgi',"step-completed", this.origin, "registry"]);
      }
  }
  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }
}
