import { Transaction } from "./../../../../../models/transaction.model";
import { TransactionPaymentForm } from "./../../../../../models/transaction-payment-form.model";
import { TransactionPaymentFormService } from "./../../../../../services/transaction-payment-form/transaction-payment-form.service";
import { Component, OnInit } from "@angular/core";
import { SharedService } from "src/app/logged-client/shared.service";
import { ToastService } from "src/app/toast.service";
import { TransactionService } from "src/app/services/transaction/transaction.service";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: "app-payment-form",
  templateUrl: "./payment-form.component.html",
  styleUrls: ["./payment-form.component.scss"],
})
export class PaymentFormComponent implements OnInit {
  accordion = "../../../../../../assets/icons/arrow round.png";
  patrimonyValue: number = 0;
  txtSignal: number = 0;
  isInCash: boolean = true;
  txtInCash: number = 0;
  sharedService: SharedService;
  transactionPaymentForms: TransactionPaymentForm[] = [];
  constructor(
    private notifyService: ToastService,
    private transactionPaymentFormService: TransactionPaymentFormService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private transactionService: TransactionService
  ) {
    this.sharedService = SharedService.getInstance();
    this.txtSignal = this.sharedService.getPaymentForms();
  }

  ngOnInit(): void {
    if (this.sharedService.getTransaction() != null) {
      this.loadPaymentForm();
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadPaymentForm();
      });
    }

    this.MorePaymentForm();
  }

  private loadPaymentForm() {
    this.isInCash = true;
    this.spinner.show();

    this.transactionPaymentFormService
      .getByIdtransaction(this.sharedService.getTransaction().id)
      .subscribe(
        (transactionPaymentForms: TransactionPaymentForm[]) => {
          console.clear();
          console.info(transactionPaymentForms);

          if (transactionPaymentForms.length > 0) {
            this.transactionPaymentForms = transactionPaymentForms;

            if (
              transactionPaymentForms.length == 1 &&
              transactionPaymentForms[0].plain == 1
            )
              this.txtInCash = transactionPaymentForms[0].value;
          }
          if (this.sharedService.getTransaction().signal)
            this.txtSignal = this.sharedService.getTransaction().signal;
          this.recalc();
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

  verify() {
    window.location.reload();
  }

  salvar() {
    let transaction: Transaction = this.sharedService.getTransaction();
    transaction.signal = this.txtSignal;

    this.spinner.show();
    this.transactionService.put(transaction).subscribe(
      (transactionIn) => {
        this.sharedService.setTransaction(transactionIn);
        this.spinner.hide();
        this.notifyService.showSuccess(
          `Valor do sinal alterado para ${transactionIn.signal}`,
          "Salvo com sucesso."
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

    if (this.isInCash) {
      let transactionPaymentForm: TransactionPaymentForm =
        new TransactionPaymentForm();
      if (
        transactionPaymentForm != undefined &&
        transactionPaymentForm.id != undefined &&
        transactionPaymentForm.id > 0
      )
        transactionPaymentForm = this.transactionPaymentForms[0];

      transactionPaymentForm.plain = 1;
      transactionPaymentForm.idtransaction =
        this.sharedService.getTransaction().id;
      transactionPaymentForm.value = this.txtInCash;
      if (
        transactionPaymentForm != undefined &&
        transactionPaymentForm.id != undefined &&
        transactionPaymentForm.id > 0
      ) {
        this.spinner.show();
        this.transactionPaymentFormService
          .put(transactionPaymentForm)
          .subscribe(
            (transactionPaymentFormIn) => {
              const element = this.transactionPaymentForms[0];
              if (
                element.plain == transactionPaymentFormIn.plain &&
                element.value == transactionPaymentFormIn.value
              ) {
                this.transactionPaymentForms[0] = transactionPaymentFormIn;
              }
              this.spinner.hide();
              this.notifyService.showSuccess(
                `À vista no valor de ${transactionPaymentForm.value} foi salvo com sucesso`,
                "Salvo com sucesso."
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
      } else {
        this.spinner.show();
        this.transactionPaymentFormService
          .post(transactionPaymentForm)
          .subscribe(
            (transactionPaymentFormIn) => {
              const element = this.transactionPaymentForms[0];
              if (
                element.plain == transactionPaymentFormIn.plain &&
                element.value == transactionPaymentFormIn.value
              ) {
                this.transactionPaymentForms[0] = transactionPaymentFormIn;
              }
              this.spinner.hide();
              this.notifyService.showSuccess(
                `À vista no valor de ${transactionPaymentForm.value} foi salvo com sucesso`,
                "Salvo com sucesso."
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
    } else {
      for (let i = 0; i < this.transactionPaymentForms.length; i++) {
        const transactionPaymentForm = this.transactionPaymentForms[i];

        if (transactionPaymentForm.value > 0) {
          transactionPaymentForm.idtransaction =
            this.sharedService.getTransaction().id;
          if (
            transactionPaymentForm.id != undefined &&
            transactionPaymentForm.id > 0
          ) {
            this.spinner.show();
            this.transactionPaymentFormService
              .put(transactionPaymentForm)
              .subscribe(
                (transactionPaymentFormIn) => {
                  for (
                    let i = 0;
                    i < this.transactionPaymentForms.length;
                    i++
                  ) {
                    const element = this.transactionPaymentForms[i];
                    if (
                      element.plain == transactionPaymentFormIn.plain &&
                      element.value == transactionPaymentFormIn.value
                    ) {
                      this.transactionPaymentForms[i] =
                        transactionPaymentFormIn;
                    }
                  }
                  this.spinner.hide();
                  this.notifyService.showSuccess(
                    `${transactionPaymentForm.plain} vezes de ${transactionPaymentForm.value} foi salvo com sucesso`,
                    "Salvo com sucesso."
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
          } else {
            this.spinner.show();
            this.transactionPaymentFormService
              .post(transactionPaymentForm)
              .subscribe(
                (transactionPaymentFormIn) => {
                  for (
                    let i = 0;
                    i < this.transactionPaymentForms.length;
                    i++
                  ) {
                    const element = this.transactionPaymentForms[i];
                    if (
                      element.plain == transactionPaymentFormIn.plain &&
                      element.value == transactionPaymentFormIn.value
                    ) {
                      this.transactionPaymentForms[i] =
                        transactionPaymentFormIn;
                    }
                  }
                  this.spinner.hide();
                  this.notifyService.showSuccess(
                    `${transactionPaymentForm.plain} vezes de ${transactionPaymentForm.value} foi salvo com sucesso`,
                    "Salvo com sucesso."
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
      }
    }
  }

  recalc() {
    this.patrimonyValue = this.txtSignal;
    if (this.isInCash) {
      this.patrimonyValue += this.txtInCash;
    } else {
      this.transactionPaymentForms.forEach((element) => {
        this.patrimonyValue += element.plain * element.value;
      });
    }
  }

  MorePaymentForm() {
    this.transactionPaymentForms.push(new TransactionPaymentForm());
  }

  RemovePaymentForm() {
    this.transactionPaymentForms.pop();
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  isBroker(){
    return this.sharedService.getUser().idUserProfile == 3;
  }

  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png";
    } else this.accordion = "../../../../../../assets/icons/arrow round.png";
  }

  numberOnly(event): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode != 44) {
      return false;
    }
    return true;
  }

  getProfile(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }
}
