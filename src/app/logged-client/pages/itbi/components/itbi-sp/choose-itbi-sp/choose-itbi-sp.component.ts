import { NgxSpinnerService } from "ngx-spinner";
import { ModalService } from "src/app/services/modal/modal.service";
import { Component, OnInit } from "@angular/core";
import { PatrimonyService } from "src/app/services/patrimony/patrimony.service";
import { TransactionService } from "src/app/services/transaction/transaction.service";
import { ToastService } from "src/app/toast.service";
import { Router } from "@angular/router";
import { SharedService } from "src/app/logged-client/shared.service";
import { Patrimony } from "src/app/models/patrimony.model";
import { environment } from "src/environments/environment";
import { Transaction } from "src/app/models/transaction.model";

@Component({
  selector: "app-choose-itbi-sp",
  templateUrl: "./choose-itbi-sp.component.html",
  styleUrls: ["./choose-itbi-sp.component.scss"],
})
export class ChooseItbiSpComponent implements OnInit {
  public totalTransfer: boolean = true;
  public publicScripture: boolean = false;
  public financingType: number = 0;
  public scriptureUf: string = "SP";

  public sharedService: SharedService;
  public patrimony: Patrimony = new Patrimony();

  constructor(
    private patrimonyService: PatrimonyService,
    private toastService: ToastService,
    private transactionService: TransactionService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private router: Router
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.publicScripture = false;
    this.financingType = 0;
    this.totalTransfer = true;

    if (
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction() != undefined
    ) {
      setTimeout(() => {
        this.loadPatrimony();
      }, 300);
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        setTimeout(() => {
          this.loadPatrimony();
        }, 300);
      });
    }
  }

  loadPatrimony() {
    this.patrimony = this.sharedService.getTransaction().patrimony;
    console.info("Imóvel Atual: " + this.patrimony);

    if (
      this.sharedService.getTransaction().user_Seller == null ||
      this.sharedService.getTransaction().user_Seller.socialSecurityNumber ==
        null
    ) {
      this.modal.showAlertSuccess(
        "",
        "Favor aguardar o vendedor preencher o dados cadastrais."
      );
      //this._location.back();
      return;
    } else if (
      this.sharedService.getTransaction().user == null ||
      this.sharedService.getTransaction().user.socialSecurityNumber == null
    ) {
      this.modal.showAlertSuccess(
        "",
        "Favor aguardar o comprador preencher o dados cadastrais."
      );
      // this._location.back();
      return;
    } else if (
      this.sharedService.getTransaction() == null ||
      this.sharedService.getTransaction().signal == null
    ) {
      this.modal.showAlertSuccess(
        "",
        "Favor aguardar o comprador preencher o valor à declarar."
      );
      //this._location.back();
      return;
    }

    this.patrimonyService.getById(this.patrimony.id).subscribe((patrimony) => {
      console.info(patrimony);
      this.patrimony = patrimony;
      this.patrimony.financingType =
        patrimony.financingType != null ? patrimony.financingType : "0";
      this.financingType = parseInt(patrimony.financingType);

      this.patrimony.valueFinancing =
        patrimony.valueFinancing != null ? patrimony.valueFinancing : 0;

      this.patrimony.totalityTransfer = patrimony.totalityTransfer;
      this.totalTransfer = this.patrimony.totalityTransfer;

      this.patrimony.proportionTransfer =
        patrimony.proportionTransfer != null ? patrimony.proportionTransfer : 0;

      this.patrimony.publicScripture = patrimony.publicScripture;
      this.publicScripture = this.patrimony.publicScripture;

      this.patrimony.dateEventScripture =
        patrimony.dateEventScripture != null
          ? patrimony.dateEventScripture
          : new Date();
      this.patrimony.scriptureNotesOffice =
        patrimony.scriptureNotesOffice != null
          ? patrimony.scriptureNotesOffice
          : "";
      this.patrimony.scriptureUf =
        patrimony.scriptureUf != null ? patrimony.scriptureUf : "SP";
      this.patrimony.scriptureCity =
        patrimony.scriptureCity != null ? patrimony.scriptureCity : "São Paulo";
    });
  }

  scriptureUfClick(value: any) {
    this.scriptureUf = value;
  }

  publicScriptureClick(value: any) {
    this.publicScripture = value;
  }

  totalTransferClick(value) {
    this.totalTransfer = value;
  }

  financingTypeClick(value: any) {
    this.financingType = parseInt(value);
  }

  save() {
    //Campos válidos para itbi-SP
    this.patrimony.financingType = this.financingType.toString();
    //this.patrimony.valueFinancing = 0;
    this.patrimony.totalityTransfer = this.totalTransfer;
    //this.patrimony.proportionTransfer = 0;
    this.patrimony.publicScripture = this.publicScripture;
    //this.patrimony.dateEventScripture = new Date();
    //this.patrimony.scriptureNotesOffice = "";
    this.patrimony.scriptureUf = this.scriptureUf;
    //this.patrimony.scriptureCity = "São Paulo";

    //Validar tipo de financiamento
    if (
      this.patrimony.financingType === "1" ||
      this.patrimony.financingType === "2"
    ) {
      if (this.patrimony.valueFinancing <= 0) {
        this.modal.errorAlertMenssage(
          "Você deve informar o campo 'VALOR FINANCIADO(R$)'"
        );
        return;
      }
    }

    //Validar total de transferencia
    if (!this.patrimony.totalityTransfer) {
      if (this.patrimony.proportionTransfer <= 0) {
        this.spinner.hide();
        this.modal.errorAlertMenssage(
          "Você deve informar o campo 'PROPORÇÃO(%)'"
        );
        return;
      }
    }

    //Validar Escritura ou Contrato
    if (this.patrimony.publicScripture) {
      var formValid = true;
      if (this.patrimony.scriptureNotesOffice === "") {
        this.modal.errorAlertMenssage(
          "Você deve informar o campo 'CARTÓRIO DE NOTAS'"
        );
        formValid = false;
      }

      if (this.patrimony.scriptureUf === "") {
        this.modal.errorAlertMenssage("Você deve informar o campo 'UF'");
        formValid = false;
      }

      if (this.patrimony.scriptureCity === "") {
        this.modal.errorAlertMenssage("Você deve informar o campo 'CIDADE'");
        formValid = false;
      }

      if (!formValid) return;
    }

    this.patrimonyService.put(this.patrimony).subscribe(
      (patrimony: Patrimony) => {
        this.patrimony = patrimony;
        this.toastService.showSuccess(
          "Dados para ITBI salvos com sucesso.",
          "ITBI-SP"
        );

        this.sharedService.getTransaction().patrimony = this.patrimony;
        //Chamada Robo
        this.patrimonyService
          .postItbiRobot(this.sharedService.getTransaction())
          .subscribe(
            () => {
              this.transactionService
                .getById(this.sharedService.getTransaction().id)
                .subscribe(
                  (transaction: Transaction) => {
                    this.sharedService.setTransaction(transaction);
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
}
