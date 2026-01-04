import { ActivatedRoute, Router } from '@angular/router';
import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { SharedService } from './../../../../shared.service';
import { Address } from './../../../../../models/address.model';
import { Registry } from './../../../../../models/registry.model';
import { Component, OnInit } from '@angular/core';
import { City } from 'src/app/models/city.model';

@Component({
  selector: 'app-contract-registry',
  templateUrl: './contract-registry.component.html',
  styleUrls: ['./contract-registry.component.scss']
})
export class ContractRegistryComponent implements OnInit {

  step:number = 0; 

  sharedService:SharedService;
  constructor(private transactionFlowService: TransactionFlowService,
    public route: ActivatedRoute,
    private router: Router) { 
      this.sharedService = SharedService.getInstance();
    }

  ngOnInit(): void {
   
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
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
}
