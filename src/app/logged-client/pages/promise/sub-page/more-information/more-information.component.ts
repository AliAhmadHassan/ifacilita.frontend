import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-more-information',
  templateUrl: './more-information.component.html',
  styleUrls: ['./more-information.component.scss']
})
export class MoreInformationComponent implements OnInit {

  sharedService: SharedService;
  isEnabled: boolean = false;
  constructor(private transactionFlowService: TransactionFlowService) {
    this.sharedService = SharedService.getInstance();
   }

  ngOnInit(): void {
    if(this.sharedService.getTransaction()!= null && this.sharedService.getTransaction() != undefined){
      this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
      });
    }
    this.sharedService.workflow_onchange.subscribe(()=>{
      this.isStepEnabled();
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

  isbroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

  getProfile(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }
}
