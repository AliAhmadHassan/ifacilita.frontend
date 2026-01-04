import { Router } from '@angular/router';
import { TransactionService } from './../../../../../services/transaction/transaction.service';
import { ToastService } from './../../../../../toast.service';
import { PatrimonyService } from './../../../../../services/patrimony/patrimony.service';
import { SharedService } from './../../../../shared.service';
import { Patrimony } from './../../../../../models/patrimony.model';
import { Registry } from './../../../../../models/registry.model';
import { Component, OnInit } from '@angular/core';
import { Address } from 'src/app/models/address.model';
import { City } from 'src/app/models/city.model';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';
import {Location} from '@angular/common';
import { Transaction } from 'src/app/models/transaction.model';


@Component({
  selector: 'app-choose-itbi-registry',
  templateUrl: './choose-itbi-registry.component.html',
  styleUrls: ['./choose-itbi-registry.component.scss']
})
export class ChooseItbiRegistryComponent implements OnInit {

  sharedService: SharedService;
  patrimony:Patrimony = new Patrimony();

  constructor(
    private patrimonyService:PatrimonyService,
    private toastService:ToastService,
    private transactionService: TransactionService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private _location: Location,
    private router: Router
    ) { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if(this.sharedService.getTransaction()!= null && this.sharedService.getTransaction() != undefined){
      this.loadPatrimony();

    }else{

      this.sharedService.userDataLoaded.subscribe(()=>{
        this.loadPatrimony();    
      });
    }
  }

  loadPatrimony() {
    this.patrimony = this.sharedService.getTransaction().patrimony;

    if(this.sharedService.getTransaction().user_Seller == null || this.sharedService.getTransaction().user_Seller.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o vendedor preencher o dados cadastrais.");
      this._location.back();
      return;
    } else if( this.sharedService.getTransaction().user == null || this.sharedService.getTransaction().user.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o comprador preencher o dados cadastrais.");
      this._location.back();
      return;
    } else if( this.sharedService.getTransaction() == null || this.sharedService.getTransaction().signal == null){
      this.modal.showAlertSuccess("", "Favor aguardar o comprador preencher o valor à declarar.");
      this._location.back();
      return;
    }

    this.patrimonyService.getById(this.patrimony.id).subscribe((patrimony)=>{
      this.patrimony = patrimony;
      this.patrimony.balcony == null? this.patrimony.balcony = false: null;
      this.patrimony.bathroomsExceptForMaids == null? this.patrimony.bathroomsExceptForMaids = 1: null;
      this.patrimony.bedrooms == null? this.patrimony.bedrooms = 1: null;
      this.patrimony.floorPosition == null? this.patrimony.floorPosition = 1: null;
      this.patrimony.foreiroProperty == null? this.patrimony.foreiroProperty = false: null;
      this.patrimony.idPatrimonyAcquirerType == null? this.patrimony.idPatrimonyAcquirerType = 1: null;
      this.patrimony.idPatrimonyTransmitterType == null? this.patrimony.idPatrimonyTransmitterType = 1: null;
      this.patrimony.maidBathroom == null? this.patrimony.maidBathroom = false: null;
      this.patrimony.maidsRoom == null? this.patrimony.maidsRoom = false: null;
      this.patrimony.numberOfCarSpaces == null? this.patrimony.numberOfCarSpaces = 1: null;
      this.patrimony.elevator == null? this.patrimony.elevator = false: null;
      this.patrimony.recreationArea == null? this.patrimony.recreationArea = false: null;
      this.patrimony.dependent == null? this.patrimony.dependent = false: null;
      
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  save(){
    this.patrimonyService.put(this.patrimony).subscribe((patrimony:Patrimony)=>{
      this.patrimony = patrimony;
      this.toastService.showSuccess("Dados para ITBI salvos com sucesso.", "ITBI");
      this.sharedService.getTransaction().patrimony = this.patrimony;
      
      this.patrimonyService.postItbiRobot(this.sharedService.getTransaction()).subscribe(()=>{
        this.transactionService.getById(this.sharedService.getTransaction().id).subscribe((transaction:Transaction)=>{
          this.sharedService.setTransaction(transaction);

          this.router.navigate(["logged-itbi", "itbi-registry", ]);

        }, (error:any) =>{
          this.spinner.hide();
          this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
        })
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      });
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }

}
