import { Router } from '@angular/router';
import { TransactionRgiService } from './../../../../../services/transaction-rgi/transaction-rgi.service';
import { Component, Input, OnInit } from "@angular/core";
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-eprotocolo',
  templateUrl: './eprotocolo.component.html',
  styleUrls: ['./eprotocolo.component.scss']
})
export class EprotocoloComponent implements OnInit {

  @Input()
  rpaKey: string;
  result: any
  constructor(private transactionRgiService: TransactionRgiService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private router: Router) { }

  ngOnInit(): void {
    this.transactionRgiService.getEProtocolo(this.rpaKey).subscribe((result: any)=>{
      this.result = result;
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }

  solveError(error :any){
    if(error.code == 0 || error.code == 1)
      this.router.navigate(["logged-register", "my-account"]);
  }
}
