import { UserService } from "./../../../../../services/user/user.service";
import { ToastService } from "./../../../../../toast.service";
import { TransactionService } from "./../../../../../services/transaction/transaction.service";
import { Transaction } from "./../../../../../models/transaction.model";
import { Address } from "./../../../../../models/address.model";
import { SharedService } from "./../../../../shared.service";
import { Patrimony } from "./../../../../../models/patrimony.model";
import { PatrimonyService } from "./../../../../../services/patrimony/patrimony.service";
import { Viacep } from "./../../../../../models/viacep.model";
import { ViacepService } from "./../../../../../services/viacep/viacep.service";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from "@angular/forms";
import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { City } from "src/app/models/city.model";
import { User } from "src/app/models/user.model";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";
import { RegistryService } from "src/app/services/registry/registry.service";
import { Registry } from "src/app/models/registry.model";
@Component({
  selector: "app-patrimony",
  templateUrl: "./patrimony.component.html",
  styleUrls: ["./patrimony.component.scss"],
})
export class PatrimonyComponent implements OnInit {
  @Input() origin: string = "";
  streetType = 0;
  sql: string;
  logradouroVerify = "";
  accordion = "../../../../../../assets/icons/arrow round2.png";
  isStreetTypeValid = false;
  isStreetTypeDangerValid: string = "positve";
  isMunicipalValid = false;
  isMatriculaValid = false;
  isEnderecoValid = false;
  isNumeroValid = false;
  isCepValid = false;
  isComplementoValid = false;
  isBairroValid = false;
  isCidadeValid = false;
  isUfValid = false;
  isSqlValid = false;
  isLogradValid = false;
  valor = "";

  @Output() onWithRealtorClick = new EventEmitter<boolean>();
  validationAccordion = false;
  inputValidation = "form-control";
  withRealtor: boolean = false;
  isRealtor: boolean = false;
  public form: FormGroup;
  patrimony: Patrimony;
  sharedService: SharedService;

  private listRegistry: Registry[] = [];

  municipalRegistration = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  registration = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  zipcode = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  street = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  number = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  complement = this.fb.control(null);

  district = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  city = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  citySig = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  sqlIPTU = this.fb.control(null);

  notaryNumber = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });

  streetTypeFormControl = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });

  logradouroObject = { id: 0, tipo: "" };

  listTipoLogradouro = [
    { id: 1, tipo: "ALAMEDA" },
    { id: 2, tipo: "AVENIDA" },
    { id: 3, tipo: "BECO" },
    { id: 4, tipo: "CAMINHO" },
    { id: 5, tipo: "ESTRADA" },
    { id: 6, tipo: "ILHA" },
    { id: 7, tipo: "LADEIRA" },
    { id: 8, tipo: "LARGO" },
    { id: 9, tipo: "PRAÇA" },
    { id: 10, tipo: "PRAIA" },
    { id: 11, tipo: "RODOVIA" },
    { id: 12, tipo: "RUA" },
    { id: 13, tipo: "SERVIDAO" },
    { id: 14, tipo: "TRAVESSA" },
    { id: 15, tipo: "Vereda" },
    { id: 16, tipo: "VIA" },
    { id: 17, tipo: "VILA" },
  ];

  listNotaries = [
    { description: "01º Ofício de Registro de Imóveis da Capital", value: 1 },
    { description: "02º Ofício de Registro de Imóveis da Capital", value: 2 },
    { description: "03º Ofício de Registro de Imóveis da Capital", value: 3 },
    { description: "04º Ofício de Registro de Imóveis da Capital", value: 4 },
    { description: "05º Ofício de Registro de Imóveis da Capital", value: 5 },
    { description: "06º OFICIO DE REGISTRO DE IMÓVEIS", value: 6 },
    { description: "07º Ofício de Registro de Imóveis da Capital", value: 7 },
    {
      description:
        "08º OFÍCIO REGISTRO DE IMÓVEIS CARTÓRIO ARNALDO COLOCCI NETTO",
      value: 8,
    },
    { description: "09º Ofício de Registro de Imóveis da Capital", value: 9 },
    { description: "10º Ofício de Registro de Imóveis da Capital", value: 10 },
    { description: "11º Ofício de Registro de Imóveis da Capital", value: 11 },
    { description: "12º Ofício de Registro de Imóveis da Capital", value: 12 },
  ];

  constructor(
    private viacepService: ViacepService,
    private modal: ModalService,
    private fb: FormBuilder,
    private patrimonyService: PatrimonyService,
    private transactionService: TransactionService,
    private toastService: ToastService,
    private spinner: NgxSpinnerService,
    private userService: UserService,
    private registryService: RegistryService
  ) {
    this.form = fb.group({
      municipalRegistration: this.municipalRegistration,
      registration: this.registration,
      zipcode: this.zipcode,
      street: this.street,
      number: this.number,
      complement: this.complement,
      district: this.district,
      city: this.city,
      citySig: this.citySig,
      sqlIPTU: this.sqlIPTU,
      notaryNumber: this.notaryNumber,
      streetType: this.streetTypeFormControl,
    });

    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.getPatrimony();
    this.sharedService.userDataLoaded.subscribe(() => {
      if (this.sharedService.getUser().idUserProfile == 3)
        this.isRealtor = true;

      this.getPatrimony();
    });
    if (
      this.sharedService.getUser() != null &&
      this.sharedService.getUser().idUserProfile == 3
    )
      this.isRealtor = true;

  }

  disableFormControl(formControl: FormControl) {
    formControl.clearValidators();
    formControl.disable();
  }

  onChangeStreetTypeValid() {
    if (this.isStreetTypeDangerValid == "positve") {
      return "true";
    } else if (this.isStreetTypeDangerValid == "negative") {
      return false;
    }
  }

  onChangeStreetTypeValidDanger($event) {
    this.streetType = parseInt($event.target.value);
    if (this.streetType != 0) {
      this.isStreetTypeDangerValid = "positve";
    } else {
      this.isStreetTypeDangerValid = "negative";
    }
  }

  onChangeStreetType($event) {
    this.streetType = parseInt($event.target.value);
    if (this.streetType != 0) {
      this.isStreetTypeValid = true;
    } else {
      this.isStreetTypeValid = false;
    }
    //console.log("streetType "+this.streetType);
  }

  municipalCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isMunicipalValid = true;
    } else {
      this.isMunicipalValid = false;
    }
  }

  matriculaCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isMatriculaValid = true;
    } else {
      this.isMatriculaValid = false;
    }
  }

  cepCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCepValid = true;
    } else {
      this.isCepValid = false;
    }
  }

  enderecoCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isEnderecoValid = true;
    } else {
      this.isEnderecoValid = false;
    }
  }

  numeroCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isNumeroValid = true;
    } else {
      this.isNumeroValid = false;
    }
  }

  complementoCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isComplementoValid = true;
    } else {
      this.isComplementoValid = false;
    }
  }

  bairroCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isBairroValid = true;
    } else {
      this.isBairroValid = false;
    }
  }

  cidadeCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCidadeValid = true;
    } else {
      this.isCidadeValid = false;
    }
  }

  ufCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isUfValid = true;
    } else {
      this.isUfValid = false;
    }
  }

  logradouro(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isLogradValid = true;
    } else {
      this.isLogradValid = false;
    }
  }

  private getPatrimony() {
    if (
      this.sharedService.getTransaction() != undefined &&
      this.sharedService.getTransaction() != null
    ) {
      this.spinner.show();
      this.patrimonyService
        .getById(this.sharedService.getTransaction().idPatrimony)
        .subscribe(
          (patrimony) => {
            this.patrimony = patrimony;
            if (this.patrimony) {
              this.municipalRegistration.setValue(
                this.patrimony.municipalRegistration
              );

              this.registration.setValue(this.patrimony.registration);
              this.zipcode.setValue(
                this.patrimony.address.zipCode.toString().padStart(8, "0")
              );

              this.logradouroVerify = this.patrimony.address.street.toString();
              var splits = this.logradouroVerify.split(" ", 1);
              this.buscarLogradouro(splits[0].toUpperCase());
              this.street.setValue(
                this.patrimony.address.street.replace(splits[0], "")
              );

              this.number.setValue(this.patrimony.address.number);
              this.complement.setValue(this.patrimony.address.complement);
              this.district.setValue(this.patrimony.address.district);

              if (this.patrimony.address.city) {
                this.registryService
                  .getByCity(this.patrimony.address.city.description.toString())
                  .subscribe((registrys) => {
                    this.listRegistry = registrys;
                    this.notaryNumber.setValue(this.patrimony.notaryNumber);
                  });
              }

              if(this.patrimony.address.citySig == "RJ")
                this.sqlIPTU.disable();
              

              this.city.setValue(this.patrimony.address.city.description);
              this.citySig.setValue(this.patrimony.address.citySig);

              this.sqlIPTU.setValue(this.patrimony.sqlIptu);
              this.streetTypeFormControl.setValue(this.patrimony.streetType);
              this.isStreetTypeDangerValid = "positve";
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
      //this.inputValidation= "form-control is-valid"
      //this.validationAccordion= true
    }
  }

  onSubmit() {
    if (this.form.valid) {
      this.spinner.show();
      if (this.patrimony == undefined || this.patrimony == null)
        this.patrimony = new Patrimony();

      this.patrimony.municipalRegistration = this.municipalRegistration.value;
      this.patrimony.registration = this.registration.value;
      this.patrimony.streetType = this.streetTypeFormControl.value;
      //this.patrimony.sqlIptu = this.sql;
      this.patrimony.address = new Address();
      this.patrimony.address.zipCode = Number.parseInt(this.zipcode.value);
      this.patrimony.address.complement = this.complement.value;
      this.patrimony.address.district = this.district.value;
      this.patrimony.address.number = this.number.value;
      this.patrimony.address.street = this.street.value;
      this.patrimony.address.city = new City();
      this.patrimony.address.city.sig = this.citySig.value;
      this.patrimony.address.citySig = this.citySig.value;
      if (this.notaryNumber.enabled)
        this.patrimony.notaryNumber = Number.parseInt(this.notaryNumber.value);
      if (this.sqlIPTU.enabled) this.patrimony.sqlIptu = this.sqlIPTU.value;
      if (
        this.sharedService.getTransaction() == null ||
        this.sharedService.getTransaction().patrimony == undefined
      ) {
        this.patrimonyService.post(this.patrimony).subscribe(
          (patrimony) => {
            this.patrimony = patrimony;

            if (this.sharedService.getTransaction() == null) {
              let transaction: Transaction = new Transaction();
              transaction.patrimonyMunicipalRegistration =
                this.patrimony.municipalRegistration;
              transaction.idPatrimony = this.patrimony.id;

              if (this.sharedService.getUser().idUserProfile == 1)
                transaction.idUser = this.sharedService.getUser().id;
              else if (this.sharedService.getUser().idUserProfile == 2)
                transaction.seller = this.sharedService.getUser().id;

              this.transactionService.post(transaction).subscribe(
                (transaction) => {
                  this.sharedService.setTransaction(transaction);
                  let user = this.sharedService.getUser();
                  user.iddefailtTransaction = transaction.id;

                  this.userService.put(user).subscribe((user: User) => {
                    this.sharedService.setUser(user);

                    if (
                      this.sharedService.getUser().iddefailtTransaction != null
                    )
                      this.transactionService
                        .getById(
                          this.sharedService.getUser().iddefailtTransaction
                        )
                        .subscribe(
                          (transaction) => {
                            this.sharedService.setTransaction(transaction);
                            this.sharedService.userDataLoaded.emit();
                            //this.toastService.showSuccess("Patrimonio salvo com sucesso.", "Patrimonio");
                            this.spinner.hide();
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
            } else {
              let transaction: Transaction =
                this.sharedService.getTransaction();
              transaction.patrimonyMunicipalRegistration =
                this.patrimony.municipalRegistration;
              transaction.idPatrimony = this.patrimony.id;
              this.transactionService.put(transaction).subscribe(
                (transaction) => {
                  this.sharedService.getTransaction().patrimony =
                    this.patrimony;
                  this.spinner.hide();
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
            this.spinner.hide();
          },
          (error: any) => {
            console.log(JSON.stringify(error));
            if (error.error.indexOf("PRIMARY KEY"))
              this.modal.errorAlertMenssage(
                "Imóvel já cadastrado., favor contatar " +
                  environment.suporteEmail
              );
            else
              this.modal.errorAlertMenssage(
                "Tivemos um problema ao processar esta solicitação, favor contatar " +
                  environment.suporteEmail
              );
            console.log("error: " + JSON.stringify(error));

            this.spinner.hide();
          }
        );
      } else {
        this.spinner.show();
        this.patrimonyService.put(this.patrimony).subscribe(
          (patrimony) => {
            this.patrimony = patrimony;

            this.sharedService.getTransaction().patrimony = this.patrimony;
            this.spinner.hide();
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
    } else {
      //Erro no Form.valid = false do Seller, Buyer e Patrimony
      Object.keys(this.form.controls).forEach((key) => {
        if (
          (this[key].value === null || this[key].value === undefined || this[key].value.length === 0) &&
          (this[key].value != undefined && this[key].hasError("required"))
        ) {
          this[key].markAsDirty();
        }
      });
    }
  }

  onBtnZipcode_click() {
    if(this.zipcode.value.length == 8){
      this.spinner.show();
      this.viacepService.getByCep(this.zipcode.value).subscribe(
        (viaCep: any) => {
          if (viaCep.erro) {
            this.spinner.hide();

            this.modal.errorAlertMenssage(
              "Não foi possível localizar o CEP. Verifique o valor informado."
            );

            return;
          }

          console.log("Retorno: viaCEP -> " + JSON.stringify(viaCep));

          this.street.setValue(viaCep.logradouro);
          this.district.setValue(viaCep.bairro);
          this.logradouroVerify = viaCep.logradouro;

          this.city.setValue(viaCep.localidade);
          this.citySig.setValue(viaCep.uf);
          this.spinner.hide();
          var splits = this.logradouroVerify.split(" ", 1);
          this.buscarLogradouro(splits[0].toUpperCase());
          this.street.setValue(viaCep.logradouro.replace(splits[0], ""));

          this.isStreetTypeDangerValid = "positve";

          this.registryService
            .getByCity(viaCep.localidade)
            .subscribe((registrys) => {
              this.listRegistry = registrys;
            });

          //if (this.citySig.value == "RJ") this.disableFormControl(this.sqlIPTU);
          //else this.disableFormControl(this.registration);
        },
        (error: any) => {
          this.spinner.hide();
          this.modal.errorAlertMenssage(
            "Não foi possível localizar o cep. Verifique o valor informado."
          );
          console.log("error: " + JSON.stringify(error));
        }
      );
    }
  }

  buscarLogradouro(lougradouroSend: string) {
    this.listTipoLogradouro.map((resp) => {
      if (resp.tipo === lougradouroSend) {
        this.logradouroObject = resp;
        this.streetTypeFormControl.setValue(resp.id);
      }
    });
  }

  onCbxWithRealtorClick() {
    this.withRealtor = !this.withRealtor;
    this.onWithRealtorClick.emit(this.withRealtor);
  }

  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png";
    } else this.accordion = "../../../../../../assets/icons/arrow round.png";
  }

  modalOn() {
    this.modal.showAlertSuccess(
      "Dados do Imóvel salvos!",
      "Parabéns! Os dados completos do imóvel já estão salvos. Siga os próximos passos."
    );
  }

  requisitionIbiDebitCaption(event: any) {
    this.sql = event.target.value;
    if (this.sql != "") {
      this.isSqlValid = true;
    } else {
      this.isSqlValid = false;
    }
  }
}
