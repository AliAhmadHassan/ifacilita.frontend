import { PatrimonyService } from "src/app/services/patrimony/patrimony.service";
import { Component, OnInit } from "@angular/core";
import { NgxSpinnerService } from "ngx-spinner";
import { SharedService } from "src/app/logged-client/shared.service";
import { ModalService } from "src/app/services/modal/modal.service";
import { Patrimony } from "src/app/models/patrimony.model";
import { environment } from "src/environments/environment";
import { Router } from "@angular/router";

@Component({
  selector: "app-confirm-itbi-sp",
  templateUrl: "./confirm-itbi-sp.component.html",
  styleUrls: ["./confirm-itbi-sp.component.scss"],
})
export class ConfirmItbiSpComponent implements OnInit {
  itbi: any;
  calculation: any;
  sharedService: SharedService;

  constructor(
    private router: Router,
    private patrimonyService: PatrimonyService,
    private modal: ModalService,
    private spinner: NgxSpinnerService
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.spinner.show();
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

    this.patrimonyService.getByIdItbiSpRobot(patrimony.idItbiRobot).subscribe(
      (itbi: any) => {
        this.itbi = itbi;
        this.calculation = itbi.calculation;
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

  ApproveITBI() {
    this.spinner.show();
    this.patrimonyService
      .postItbiRobotApproved(this.sharedService.getTransaction())
      .subscribe(
        (trans) => {
          this.modal.showAlertSuccess(
            "ITBI",
            "Pedido de ITBI feito com sucesso, em até 2 dias disponibilizaremos o boleto."
          );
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

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  editItbi() {
    this.patrimonyService
      .resetItbi(this.sharedService.getTransaction().id)
      .subscribe(
        (p) => {
          window.location.reload();
        },
        (error) => {
          console.error(error);
        }
      );
  }

  openBillet() {
    this.spinner.show();
    let patrimony: Patrimony = this.sharedService.getTransaction().patrimony;

    this.patrimonyService.getByIdItbiSpRobot(patrimony.idItbiRobot).subscribe(
      (itbi: any) => {
        this.modal
          .ModalGerarBoletoService("Boleto", "success", itbi.urlBillet)
          .subscribe(
            (answer) => {},
            (error: any) => {
              this.spinner.hide();
              this.modal.errorAlertMenssage(
                "Tivemos um problema ao processar esta solicitação, favor contatar " +
                  environment.suporteEmail
              );
              console.log("error: " + JSON.stringify(error));
            }
          );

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

  confirmItbiDataBuyer() {
    this.patrimonyService
      .confirmItbiDataBuyer(this.sharedService.getTransaction().id)
      .subscribe(
        (response) => {
          console.info(response.message);
          this.modal.showAlertSuccess(
            "ITBI",
            "Sua CONFIRMAÇÃO foi enviada com sucesso. Aguarde o andamento do processo por parte do VENDEDOR."
          );
        },
        (error) => {
          console.error(error);
        }
      );
  }

  getPatrimonyData() {
    return this.sharedService.getTransaction().patrimony;
  }
}
