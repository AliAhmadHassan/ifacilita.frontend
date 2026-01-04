import { ModalService } from "./../../../../../services/modal/modal.service";
import { TransactionFlowService } from "./../../../../../services/transaction-flow/transaction-flow.service";
import { SharedService } from "src/app/logged-client/shared.service";
import { ActivatedRoute } from "@angular/router";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-read-accept-certificates",
  templateUrl: "./read-accept-certificates.component.html",
  styleUrls: ["./read-accept-certificates.component.scss"],
})
export class ReadAcceptCertificatesComponent implements OnInit {
  //0 == Wait-Certificates
  //1 == Read-Accept
  step: number = 0;
  sharedService: SharedService;
  isEnabled: boolean = false;
  constructor(
    private transactionFlowService: TransactionFlowService,
    public modal: ModalService,
    public route: ActivatedRoute
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.step = Number.parseInt(this.route.snapshot.paramMap.get("step"));

    if (
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction() != undefined
    ) {
      this.transactionFlowService.refreshWorkflow(
        this.sharedService.getUser().iddefailtTransaction
      );
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.transactionFlowService.refreshWorkflow(
          this.sharedService.getUser().iddefailtTransaction
        );
      });
    }

    this.sharedService.workflow_onchange.subscribe(() => {
      this.isStepEnabled();
    });
  }

  isStepEnabled() {
    let flow = SharedService.workflow.filter((flow) => {
      return flow.idplatform_workflow == 1 && flow.did == false;
    });

    if (flow.length == 0) return (this.isEnabled = true);
    else return (this.isEnabled = false);
  }

  getTask(id: number) {
    let flow = SharedService.workflow.filter((flow) => {
      return flow.idplatform_sub_workflow == id;
    });

    if (flow != undefined && flow.length > 0 && flow[0].did == true)
      return "did";
    else if (flow != undefined && flow.length > 0 && flow[0].doing == true)
      return "doing";
    else return "";
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBroker() {
    return this.sharedService.getUser().idUserProfile == 3;
  }
}
