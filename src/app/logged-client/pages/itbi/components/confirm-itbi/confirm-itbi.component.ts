import { Patrimony } from "./../../../../../models/patrimony.model";
import { SharedService } from "./../../../../shared.service";
import { PatrimonyService } from "./../../../../../services/patrimony/patrimony.service";
import { Component, OnInit } from "@angular/core";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: "app-confirm-itbi",
  templateUrl: "./confirm-itbi.component.html",
  styleUrls: ["./confirm-itbi.component.scss"],
})
export class ConfirmItbiComponent implements OnInit {
  itbi: any;
  simulation: any;
  sharedService: SharedService;
  constructor(
    private patrimonyService: PatrimonyService,
    private modal: ModalService,
    private spinner: NgxSpinnerService
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if (
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction() != undefined
    ) {
      this.loadItbi();
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadItbi();
      });
    }
  }

  loadItbi() {
    let patrimony: Patrimony = this.sharedService.getTransaction().patrimony;

    this.patrimonyService.getByIdItbiRobot(patrimony.idItbiRobot).subscribe(
      (itbi: any) => {
        this.itbi = itbi;
        this.simulation = itbi.simulate;
        if(itbi.errors.length > 0)
          this.modal.errorAlertMenssage(itbi.errors[0].message);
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

  ApproveITBI() {
    console.info("Click ApproveITBI");
    this.patrimonyService
      .postItbiRobotApproved(this.sharedService.getTransaction())
      .subscribe(
        () => {
          this.modal.showAlertSuccess(
            "ITBI",
            "Pedido de ITBI feito com sucesso, em até 2 dias disponibilizaremos o boleto em seu e-mail."
          );
          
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

  getPatrimonyData() {
    return this.sharedService.getTransaction().patrimony;
  }
}
