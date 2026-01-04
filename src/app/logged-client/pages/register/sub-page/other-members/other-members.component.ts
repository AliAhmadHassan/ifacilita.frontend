import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { SharedService } from './../../../../shared.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-other-members',
  templateUrl: './other-members.component.html',
  styleUrls: ['./other-members.component.scss']
})
export class OtherMembersComponent implements OnInit {

  withRealtor: boolean = false;
  public sharedService: SharedService;
  constructor(private transactionFlowService: TransactionFlowService) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.sharedService.userDataLoaded.subscribe(()=>{
      if(this.sharedService.getUser().iddefailtTransaction != null)
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
        
    });
    this.sharedService.reloadNav.emit();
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

  withRealtorChanged(withRealtor: boolean){
    this.withRealtor = withRealtor

  }

  getProfile(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  transactionRegistred(){
    return this.sharedService.getUser().iddefailtTransaction != null;
  }
}
