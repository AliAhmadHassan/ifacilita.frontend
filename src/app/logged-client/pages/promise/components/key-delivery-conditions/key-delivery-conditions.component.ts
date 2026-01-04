import { Transaction } from './../../../../../models/transaction.model';
import { SharedService } from 'src/app/logged-client/shared.service';
import { ToastService } from 'src/app/toast.service';
import { Component, OnInit } from '@angular/core';
import { TransactionService } from 'src/app/services/transaction/transaction.service';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-key-delivery-conditions',
  templateUrl: './key-delivery-conditions.component.html',
  styleUrls: ['./key-delivery-conditions.component.scss']
})
export class KeyDeliveryConditionsComponent implements OnInit {

  conditions: string[] = [
    "A posse e a entrega das chaves do imóvel, acontecerão no momento da escritura pública de compra e venda",
    "A posse e a entrega das chaves do imóvel, acontecerão no momento em 30 dias da escritura publica de compra e venda",
    "A posse e a entrega das chaves do imóvel, acontecerão no momento em 60 dias da escritura publica de compra e venda",
    "A posse e a entrega das chaves do imóvel, acontecerão no momento em 90 dias da escritura publica de compra e venda",
    "A posse e a entrega das chaves do imóvel, acontecerão no presente momento",
    "Não encontrei minha opção"
  ]
  conditionSelected: string = "A posse do imóvel, é transferida no presente momento";
  accordion="../../../../../../assets/icons/arrow round.png"
  condition:string;
  sharedService: SharedService;
  constructor(private notifyService: ToastService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private transactionService: TransactionService) { 
      this.sharedService = SharedService.getInstance();
    }

  ngOnInit(): void {
    if(this.sharedService.getTransaction() != null)
    {
      this.loadCondition();
    }
    else
    {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadCondition();
      });
    }
  }
  loadCondition() {
    let aux = this.conditions.filter((aux)=>{
      return aux == this.sharedService.getTransaction().keyDelivery;
    });

    if(aux.length > 0)
      this.conditionSelected = this.sharedService.getTransaction().keyDelivery;
    else{ 
      this.conditionSelected = "Não encontrei minha opção";
      this.condition = this.sharedService.getTransaction().keyDelivery;
    }
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }

  getProfile(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

  salvar(){
    let conditionIn: string = this.conditionSelected;
    if(conditionIn == "Não encontrei minha opção")
      conditionIn = this.condition;

      this.spinner.show();

      let transaction:Transaction = this.sharedService.getTransaction();
      transaction.keyDelivery = conditionIn;
      this.transactionService.informKeyCondition(transaction).subscribe((transaction:Transaction)=>{
        this.sharedService.setTransaction(transaction);
        this.spinner.hide();
        this.notifyService.showSuccess("Condiçãos para entrega das chaves salvo com sucesso.", "Condição para entrega das chaves")
      }, (error:any) =>{
        this.spinner.hide();
        this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
      })
  }

  clickAcordion(){
    if (this.accordion=="../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    }else
    this.accordion="../../../../../../assets/icons/arrow round.png"
   
  }
}
