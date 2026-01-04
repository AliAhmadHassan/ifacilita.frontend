import { Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/logged-client/shared.service';
import { TransactionFlowService } from 'src/app/services/transaction-flow/transaction-flow.service';

@Component({
  selector: 'app-draft-contract',
  templateUrl: './draft-contract.component.html',
  styleUrls: ['./draft-contract.component.scss']
})
export class DraftContractComponent implements OnInit {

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
      return (flow.idplatform_workflow == 1 && flow.did == false) ||
        ((flow.idplatform_sub_workflow == 3) && flow && flow.did == false);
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

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isbroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

}
