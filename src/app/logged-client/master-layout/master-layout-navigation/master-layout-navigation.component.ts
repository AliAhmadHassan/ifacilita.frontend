import { NgxSpinnerService } from "ngx-spinner";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../services/modal/modal.service";
import { TransactionHired } from "./../../../models/transaction-hired.model";
import { TransactionHiredService } from "./../../../services/transaction-hired/transaction-hired.service";
import { Router } from "@angular/router";
import { Component, OnInit } from "@angular/core";
import { SharedService } from "../../shared.service";

@Component({
  selector: "app-master-layout-navigation",
  templateUrl: "./master-layout-navigation.component.html",
  styleUrls: ["./master-layout-navigation.component.scss"],
})
export class MasterLayoutNavigationComponent implements OnInit {
  showNavBar: boolean = false;
  showProfileBar: boolean = false;

  showSignalPromise: boolean = false;
  showCertification: boolean = false;
  showITBI: boolean = false;
  showContract: boolean = false;
  showRGI: boolean = false;
  showIPTU: boolean = false;
  showMudTit: boolean = false;
  navigateTocity: string = "Rio de Janeiro";

  accordionCadastro = "../../../../../../assets/icons/arrow-withe.png";
  accordionSinais = "../../../../../../assets/icons/arrow-withe.png";

  public shared: SharedService;
  constructor(
    private router: Router,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private transactionHiredService: TransactionHiredService
  ) {
    this.shared = SharedService.getInstance();
  }

  ngOnInit(): void {
    console.clear();

    this.navigateTocity = "Rio de Janeiro";
    console.info(this.navigateTocity);
    console.info(this.shared.getTransaction());

    if (this.shared.getTransaction() == undefined) {
      this.navigateTocity = "Rio de Janeiro";
    } else if (this.shared.getTransaction().patrimony != null) {
      console.info("Patrimonio");
      console.info(this.shared.getTransaction().patrimony);

      if (this.shared.getTransaction().patrimony.address != null) {
        console.info("Endereço");
        console.info(this.shared.getTransaction().patrimony.address);
        this.navigateTocity = this.shared
          .getTransaction()
          .patrimony.address.city.description.toString();
      }
    } else {
      console.info("Tudo nulo");
      this.navigateTocity = "Rio de Janeiro";
    }

    this.shared.showNav$.subscribe((resp) => (this.showNavBar = resp));

    this.shared.reloadNav.subscribe(() => {
      this.mountNavAccess();
    });

    this.shared.userDataLoaded.subscribe(() => {
      this.mountNavAccess();
    });

    this.mountNavAccess();
  }

  private mountNavAccess() {
    if (this.shared.getTransaction() != null) {
      this.transactionHiredService
        .getByIdTransaction(this.shared.getTransaction().id)
        .subscribe(
          (transactionHireds: TransactionHired[]) => {
            transactionHireds.forEach((transactionHired) => {
              if (transactionHired.idPlatformWorkflow == 2)
                this.showSignalPromise = true;
              if (transactionHired.idPlatformWorkflow == 3)
                this.showCertification = true;
              if (transactionHired.idPlatformWorkflow == 4)
                this.showITBI = true;
              if (transactionHired.idPlatformWorkflow == 5)
                this.showContract = true;
              if (transactionHired.idPlatformWorkflow == 6) this.showRGI = true;
              if (transactionHired.idPlatformWorkflow == 7)
                this.showIPTU = true;
              if (transactionHired.idPlatformWorkflow == 8)
                this.showMudTit = true;
            });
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

  onNavigationShow() {
    this.showNavBar = !this.showNavBar;
    this.shared.navOnSend(this.showNavBar);
  }

  getPercentual(id: number) {
    let total = SharedService.workflow.filter((flow) => {
      return flow.idplatform_workflow == id;
    });

    let amount = total.filter((flow) => {
      return flow.did == true;
    });

    let perc = Math.trunc((amount.length / total.length) * 100);

    if (perc < 14) return 0;
    else if (perc < 25) return 15;
    else if (perc < 33) return 15;
    else if (perc < 50) return 33;
    else if (perc < 66) return 50;
    else if (perc < 75) return 66;
    else if (perc < 87) return 75;
    else if (perc < 100) return 87;
    else if (perc == 100) return 100;
    return 0;
  }

  getGeneralPercentual() {
    let total = SharedService.workflow;

    if (total.length == 0) return 0;

    let amount = total.filter((flow) => {
      return flow.did == true;
    });

    let perc = Math.trunc((amount.length / total.length) * 100);

    if (perc < 5) return 0;
    else if (perc < 15) return 5;
    else if (perc < 25) return 15;
    else if (perc < 33) return 15;
    else if (perc < 50) return 33;
    else if (perc < 66) return 50;
    else if (perc < 75) return 66;
    else if (perc < 87) return 75;
    else if (perc < 100) return 87;
    else if (perc == 100) return 100;
    return 0;
  }

  clickAcordionCadastro() {
    if (
      this.accordionCadastro == "../../../../../../assets/icons/arrow-withe.png"
    ) {
      this.accordionCadastro =
        "../../../../../../assets/icons/arrow-withe-reverse.png";
    } else
      this.accordionCadastro = "../../../../../../assets/icons/arrow-withe.png";
  }

  btnRegisterClick() {
    if (
      this.showSignalPromise &&
      this.showCertification &&
      this.showITBI &&
      this.showContract &&
      this.showRGI &&
      this.showIPTU
    ) {
      if (this.shared.getUser().idUserProfile == 3)
        this.router.navigate(["logged-register", "realtor-register"]);
      else this.router.navigate(["logged-register", "other-members"]);
    } else if (this.showCertification) {
      this.router.navigate([
        "logged-register",
        "register",
        "for-certification",
      ]);
    } else if (this.showSignalPromise) {
      this.router.navigate([
        "logged-register",
        "register",
        "for-signal-promise",
      ]);
    } else if (this.showITBI) {
      this.router.navigate(["logged-register", "register", "for-itbi"]);
    } else if (this.showContract) {
      this.router.navigate(["logged-register", "register", "for-contract"]);
    } else if (this.showRGI) {
      this.router.navigate(["logged-rgi", "register", "for-rgi"]);
    } else if (this.showIPTU) {
      this.router.navigate(["logged-iptu", "register", "for-iptu"]);
    } else if (this.showMudTit) {
      this.router.navigate(["logged-mud-tit", "register", "for-mud-tit"]);
    }
  }

  clickAcordionSinais() {
    if (
      this.accordionSinais == "../../../../../../assets/icons/arrow-withe.png"
    ) {
      this.accordionSinais =
        "../../../../../../assets/icons/arrow-withe-reverse.png";
    } else
      this.accordionSinais = "../../../../../../assets/icons/arrow-withe.png";
  }

  btnContract_click() {
    if (
      this.showSignalPromise &&
      this.showCertification &&
      this.showITBI &&
      this.showContract
    )
      this.router.navigate(["/logged-contract", "contract-registry"]);
    else this.router.navigate(["/logged-contract", "upload-document"]);
  }
}
