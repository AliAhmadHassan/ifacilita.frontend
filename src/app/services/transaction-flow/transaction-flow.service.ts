import { ModalService } from "./../modal/modal.service";
import { TransactionFlow } from "./../../models/transaction-flow.model";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { SharedService } from "src/app/logged-client/shared.service";
import { environment } from "src/environments/environment";
import { NgxSpinnerService } from "ngx-spinner";

@Injectable({
  providedIn: "root",
})
export class TransactionFlowService {
  sharedService: SharedService;

  constructor(private http: HttpClient, private spinner: NgxSpinnerService) {
    this.sharedService = SharedService.getInstance();
  }

  private getByIdtransaction(idtransaction: number) {
    return this.http.get<TransactionFlow[]>(
      `${environment.baseApiUrl}/transactionFlow/${idtransaction}/idtransaction`
    );
  }

  refreshWorkflow(idtransaction: number) {
    this.getByIdtransaction(idtransaction).subscribe(
      (transactionFlows: TransactionFlow[]) => {
        SharedService.workflow = [];
        transactionFlows.forEach((transactionFlow) => {
          SharedService.workflow.push({
            idplatform_workflow: transactionFlow.idplatformWorkflow,
            idplatform_sub_workflow: transactionFlow.idplatformSubWorkflow,
            did: transactionFlow.status == 2,
            doing: transactionFlow.status == 1,
          });
        });
        this.sharedService.workflow_onchange.emit(true);
      }
    );
  }
}
