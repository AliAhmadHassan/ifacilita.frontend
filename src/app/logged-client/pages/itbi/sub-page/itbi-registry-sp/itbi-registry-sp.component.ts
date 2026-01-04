import { environment } from "./../../../../../../environments/environment";
import { Component, OnInit } from "@angular/core";
import { Router, NavigationEnd, ActivatedRoute } from "@angular/router";
import { NgxSpinnerService } from "ngx-spinner";
import { SharedService } from "src/app/logged-client/shared.service";
import { Patrimony } from "src/app/models/patrimony.model";
import { ModalService } from "src/app/services/modal/modal.service";
import { PatrimonyService } from "src/app/services/patrimony/patrimony.service";
import { TransactionFlowService } from "src/app/services/transaction-flow/transaction-flow.service";

@Component({
  selector: "app-itbi-registry-sp",
  templateUrl: "./itbi-registry-sp.component.html",
  styleUrls: ["./itbi-registry-sp.component.scss"],
})
export class ItbiRegistrySpComponent implements OnInit {
  step: number = 0;

  sharedService: SharedService;
  constructor(
    private transactionFlowService: TransactionFlowService,
    public route: ActivatedRoute,
    private patrimonyService: PatrimonyService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    console.info("carregando itbi-sp");
    this.step = Number.parseInt(this.route.snapshot.paramMap.get("step"));
    this.spinner.show();
    if (
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction() != undefined
    ) {
      if (this.sharedService.getTransaction().patrimony.idItbiRobot != null) {
        this.loadItbi();
        //this.step = 1;
      } else {
        this.step = 0;
        this.spinner.hide();
      }
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        if (this.sharedService.getTransaction().patrimony.idItbiRobot != null) {
          this.loadItbi();
          //this.step = 1;
        } else {
          this.step = 0;
          this.spinner.hide();
        }
      });
    }
  }

  loadItbi() {
    let patrimony: Patrimony = this.sharedService.getTransaction().patrimony;

    this.patrimonyService.getByIdItbiSpRobot(patrimony.idItbiRobot).subscribe(
      (itbi: any) => {
        console.info("itbi");
        console.info(itbi);
        this.sharedService.setItbi(itbi);

        var flowIsCompleted = this.checkFlowItbiIsCompleted();

        if (flowIsCompleted) {
          this.step = 4;
        } else if (itbi.calculation && itbi.urlBillet) {
          this.step = 3;
        } else if (itbi.calculation) {
          this.step = 2;
        } else if (patrimony.idItbiRobot) {
          this.step = 1;
        } else {
          this.step = 0;
        }

        this.spinner.hide();
      },
      (error: any) => {
        this.spinner.hide();
        this.modal.errorAlertMenssage(
          "Tivemos um problema ao processar esta solicitação, favor contatar " +
            environment.suporteEmail
        );
        console.log("error: " + JSON.stringify(error));
      }
    );
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBroker() {
    return this.sharedService.getUser().idUserProfile == 3;
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  nextStep() {
    //var step = this.step + 1;
    //this.router.navigate(["/logged-itbi", "itbi-registry-sp", step]);

    if (this.step >= 3) {
      this.router.navigate([
        "/logged-certificates",
        "step-completed",
        "for-itbi",
      ]);
    } else {
      window.location.reload();
    }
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

  checkFlowItbiIsCompleted(): boolean {
    let flows = SharedService.workflow.filter((flow) => {
      return flow.idplatform_workflow == 4;
    });
    var countDoing = flows.filter((f) => {
      return f.doing == true;
    });

    var countDid = flows.filter((f) => {
      return f.did == true;
    });

    if (countDoing.length > 0) {
      return false;
    }

    if (countDoing.length === 0 && countDid.length === 0) {
      return false;
    }

    if (countDid.length === flows.length) {
      return true;
    } else {
      return false;
    }
  }
}
