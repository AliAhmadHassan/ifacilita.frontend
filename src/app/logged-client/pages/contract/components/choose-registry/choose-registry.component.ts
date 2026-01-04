import { Router } from "@angular/router";
import { ToastService } from "./../../../../../toast.service";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";
import { Transaction } from "./../../../../../models/transaction.model";
import { TransactionService } from "./../../../../../services/transaction/transaction.service";
import { SharedService } from "./../../../../shared.service";
import { RegistryService } from "./../../../../../services/registry/registry.service";
import { Registry } from "./../../../../../models/registry.model";
import { Component, OnInit } from "@angular/core";
import { Address } from "src/app/models/address.model";
import { City } from "src/app/models/city.model";
import { Subject } from "rxjs";

@Component({
  selector: "app-choose-registry",
  templateUrl: "./choose-registry.component.html",
  styleUrls: ["./choose-registry.component.scss"],
})
export class ChooseRegistryComponent implements OnInit {
  public onClose: Subject<boolean>;

  city: string = "";
  registries: Registry[] = [];
  allRegistries: Registry[] = [];
  sharedService: SharedService;
  ufs = [];
  cities = [];
  districts = [];
  constructor(
    private registryService: RegistryService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService,
    private router: Router,

    private transactionService: TransactionService
  ) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    if (
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction() != undefined
    ) {
      this.loadRegistryCloser();
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadRegistryCloser();
      });
    }

    this.city = this.sharedService
      .getTransaction()
      .patrimony.address.city.description.toString();
  }
  loadRegistryCloser() {
    console.clear();

    this.registryService
      .getCloser(this.sharedService.getTransaction().id)
      .subscribe((registries: Registry[]) => {
        if (this.sharedService.getTransaction().idRegistry != null) {
          this.router.navigate(["logged-contract", "show-contract"]);
        }

        this.registries = registries;
        console.log(JSON.stringify(this.registries));

        this.registryService.getByCity("São Paulo").subscribe(
          (allRegistries: Registry[]) => {
            allRegistries.forEach((registry) => {
              this.ufs.filter((uf) => {
                return uf == "SP";
              });
            });

            this.allRegistries = allRegistries;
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
      });
  }

  registryChoosed_click(registry: Registry) {
    let transaction: Transaction = this.sharedService.getTransaction();
    transaction.idRegistry = registry.id;

    this.transactionService.put(transaction).subscribe(
      (transaction: Transaction) => {
        this.sharedService.setTransaction(transaction);
        this.toastService.showSuccess(
          "Seleção do Cartorio.",
          "Pedido de Lavratura para o cartorio feito com sucesso."
        );
        this.modalOn();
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

  modalOn() {
    this.modal.showAlertSuccess(
      "Pedido realizado com sucesso",
      "Pedido de Lavratura para o cartorio feito com sucesso."
    );
  }

  modalCertidaoOn() {
    this.registryChoosed_click(this.registries[0]);
  }
}
