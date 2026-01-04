import { SharedService } from './../../../../shared.service';
import { TransactionFlowService } from './../../../../../services/transaction-flow/transaction-flow.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Address } from './../../../../../models/address.model';
import { Registry } from './../../../../../models/registry.model';
import { Component, OnInit } from '@angular/core';
import { City } from 'src/app/models/city.model';
import { PatrimonyService } from 'src/app/services/patrimony/patrimony.service';
import { Patrimony } from 'src/app/models/patrimony.model';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-itbi-registry',
  templateUrl: './itbi-registry.component.html',
  styleUrls: ['./itbi-registry.component.scss']
})
export class ItbiRegistryComponent implements OnInit {

  step:number = 0; 

  sharedService:SharedService;
  constructor(private transactionFlowService: TransactionFlowService,
    public route: ActivatedRoute,
    private patrimonyService: PatrimonyService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private router: Router) { 
      this.sharedService = SharedService.getInstance();
    }

  ngOnInit(): void {
    this.step = Number.parseInt(this.route.snapshot.paramMap.get("step"));
    this.spinner.show();
    if(this.sharedService.getTransaction() != null && this.sharedService.getTransaction() != undefined){
      if(this.sharedService.getTransaction().patrimony.idItbiRobot != null){
        this.loadItbi();
        //this.step = 1;
      }else{
        this.step = 0;
        this.spinner.hide();
      }
    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
      if(this.sharedService.getTransaction().patrimony.idItbiRobot != null){
        this.loadItbi();
        //this.step = 1;
      }else{
        this.step = 0;
        this.spinner.hide();
      }
      });
    }
  }

  loadItbi(){
    let patrimony: Patrimony = this.sharedService.getTransaction().patrimony;
 
    this.patrimonyService.getByIdItbiRobot(patrimony.idItbiRobot).subscribe((itbi: any)=>{
      if(itbi.simulate == null)
        this.step = 2;
      else
        this.step = 1;
      this.spinner.hide();
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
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
