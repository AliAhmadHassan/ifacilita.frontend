import { GenericValidator } from "src/app/models/GenericValidator";
import { UserNaturgy } from "./../../../../../models/User-naturgy";
import { UserNaturgyService } from "./../../../../../services/UserNaturgy/user-naturgy.service";

import { ActivatedRoute } from "@angular/router";
import { ToastService } from "src/app/toast.service";
import { TransactionService } from "./../../../../../services/transaction/transaction.service";
import { ViacepService } from "./../../../../../services/viacep/viacep.service";
import { Component, OnInit, Input } from "@angular/core";
import {
  FormGroup,
  Validators,
  FormBuilder,
  FormControl,
} from "@angular/forms";
import { Viacep } from "src/app/models/viacep.model";
import { UserSpouse } from "src/app/models/user-spouse.model";
import { Address } from "src/app/models/address.model";
import { SharedService } from "src/app/logged-client/shared.service";
import { UserService } from "src/app/services/user/user.service";
import { User } from "src/app/models/user.model";
import { cpf } from "cpf-cnpj-validator";
import { environment } from "src/environments/environment";
import { ModalService } from "./../../../../../services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";

@Component({
  selector: "app-seller",
  templateUrl: "./seller.component.html",
  styleUrls: ["./seller.component.scss"],
})
export class SellerComponent implements OnInit {
  @Input() origin: string = "";
  valor = "";
  saveNaturgy = false;
  userNaturgy: UserNaturgy = new UserNaturgy();
  haveNaturgy = false;
  makeAccountNaturgy = false;
  makeTitleNaturgy = false;
  valueEmail = "";
  isEmailValid = false;
  isNomeValid = false;
  isCivilValid = false;
  isDDDValid = false;
  isCelularValid = false;
  isCPFValid = false;
  isRGValid = false;
  isNacionalidadeValid = false;
  isCepValid = false;
  isEnderecoValid = false;
  isNumeroValid = false;
  isComplementoValid = false;
  isBairroValid = false;
  isCidadeValid = false;
  isUfValid = false;
  accordion = "../../../../../../assets/icons/arrow round.png";
  @Input() fullForms: boolean = false;
  public form: FormGroup;
  public formSpouse: FormGroup;
  sharedService: SharedService;
  showSpousePanel: boolean = false;
  inputValidation = "form-control";
  validationAccordion = false;

  email = this.fb.control(null, {
    validators: [
      Validators.required,
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"),
    ],
    updateOn: "blur",
  });

  name = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  maritalStatus = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  ddd = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  mobile = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  socialSecurityNumber = this.fb.control(
    { value: null, disabled: false },
    GenericValidator.isValidCpf()
  );

  identityCard = this.fb.control(null, {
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
  nationality = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });

  fatherName = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });
  motherName = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });

  spouseName = this.fbSpouse.control(null);
  spouseSocialSecurityNumber = this.fbSpouse.control(
    { value: null, disabled: false },
    GenericValidator.isValidCpf()
  );
  spouseType = this.fbSpouse.control(null);

  spouseIdentityCard = this.fbSpouse.control(null);

  spouseDateBirth = this.fbSpouse.control(null);
  spouseEmail = this.fbSpouse.control(null, {
    validators: [
      Validators.required,
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"),
    ],
    updateOn: "blur",
  });
  spouseFatherName = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });
  spouseMotherName = this.fb.control(null, {
    validators: [],
    updateOn: "blur",
  });

  constructor(
    private viacepService: ViacepService,
    private userNaturgyService: UserNaturgyService,
    private modal: ModalService,
    private fb: FormBuilder,
    private fbSpouse: FormBuilder,
    private userService: UserService,
    private transactionService: TransactionService,
    private spinner: NgxSpinnerService,
    private toastService: ToastService,
    public route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      email: this.email,
      name: this.name,
      maritalStatus: this.maritalStatus,
      ddd: this.ddd,
      mobile: this.mobile,
      socialSecurityNumber: this.socialSecurityNumber,
      identityCard: this.identityCard,
      zipcode: this.zipcode,
      street: this.street,
      number: this.number,
      complement: this.complement,
      district: this.district,
      city: this.city,
      citySig: this.citySig,
      nationality: this.nationality,
      fatherName: this.fatherName,
      motherName: this.motherName,
    });

    this.formSpouse = this.fbSpouse.group({
      spouseName: this.spouseName,
      spouseSocialSecurityNumber: this.spouseSocialSecurityNumber,
      spouseType: this.spouseType,
      spouseIdentityCard: this.spouseIdentityCard,
      spouseDateBirth: this.spouseDateBirth,
      spouseEmail: this.spouseEmail,
      spouseFatherName: this.spouseFatherName,
      spouseMotherName: this.spouseMotherName,
    });

    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.sharedService.userDataLoaded.subscribe(() => {
      this.getUser();
    });
    this.getUser();

    if (this.origin == "for-certification") {
      //this.disableFormControl(this.identityCard);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);
    } else if (this.origin == "for-signal-promise") {
      this.disableFormControl(this.fatherName);
      this.disableFormControl(this.motherName);

      this.disableFormControl(this.spouseFatherName);
      this.disableFormControl(this.spouseMotherName);
    } else if (this.origin == "for-itbi") {
      /*this.disableFormControl(this.fatherName);
      this.disableFormControl(this.identityCard);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.motherName);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);*/

      this.disableFormControl(this.spouseFatherName);
      this.disableFormControl(this.spouseMotherName);
      this.disableFormControl(this.spouseDateBirth);
      this.disableFormControl(this.spouseIdentityCard);
    } else if (this.origin == "for-contract") {
      this.disableFormControl(this.fatherName);
      this.disableFormControl(this.motherName);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);

      this.disableFormControl(this.spouseFatherName);
      this.disableFormControl(this.spouseMotherName);
      this.disableFormControl(this.spouseDateBirth);
    } else if (this.origin == "for-rgi") {
      this.disableFormControl(this.fatherName);
      this.disableFormControl(this.motherName);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);
      this.disableFormControl(this.identityCard);

      this.disableFormControl(this.spouseFatherName);
      this.disableFormControl(this.spouseMotherName);
      this.disableFormControl(this.spouseDateBirth);
      this.disableFormControl(this.spouseIdentityCard);
    } else if (this.origin == "for-iptu") {
      this.disableFormControl(this.fatherName);
      this.disableFormControl(this.motherName);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);
      this.disableFormControl(this.identityCard);
      this.disableFormControl(this.maritalStatus);
    } else if (this.origin == "for-mud-tit") {
      this.disableFormControl(this.fatherName);
      this.disableFormControl(this.motherName);
      this.disableFormControl(this.nationality);
      this.disableFormControl(this.zipcode);
      this.disableFormControl(this.street);
      this.disableFormControl(this.number);
      this.disableFormControl(this.complement);
      this.disableFormControl(this.district);
      this.disableFormControl(this.city);
      this.disableFormControl(this.citySig);
      this.disableFormControl(this.identityCard);
      this.disableFormControl(this.maritalStatus);
    }
  }

  disableFormControl(formControl: FormControl) {
    formControl.clearValidators();
    formControl.disable();
  }

  emailIsValid() {
    var reg = /^([\w\.\+]{1,})([^\W])(@)([\w]{1,})(\.[\w]{1,})+$/;
    if (reg.test(this.valueEmail)) {
      this.isEmailValid = true;
    } else {
      this.isEmailValid = false;
    }
  }

  nomeCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isNomeValid = true;
    } else {
      this.isNomeValid = false;
    }
  }

  dDDCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isDDDValid = true;
    } else {
      this.isDDDValid = false;
    }
  }

  celularCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCelularValid = true;
    } else {
      this.isCelularValid = false;
    }
  }

  cpfCheck(event: any) {
    var valor = event.target.value;
    if (valor != "" && cpf.isValid(valor)) {
      this.isCPFValid = true;
    } else {
      this.isCPFValid = false;
    }
  }

  rgCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isRGValid = true;
    } else {
      this.isRGValid = false;
    }
  }

  nacionalidadeCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isNacionalidadeValid = true;
    } else {
      this.isNacionalidadeValid = false;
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

  private getUser() {
    //console.log(JSON.stringify(this.sharedService.getTransaction()));
    if (
      this.sharedService.getTransaction() != undefined &&
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction().seller != undefined
    ) {
      this.spinner.show();
      this.userService
        .getById(this.sharedService.getTransaction().seller)
        .subscribe(
          (user) => {
            this.email.setValue(user.eMail);
            this.name.setValue(user.name);
            if (user.userSpouseType != null) {
              this.maritalStatus.setValue(user.userSpouseType.id);
              if (user.userSpouseType.id == 2) this.showSpousePanel = true;
            }
            this.ddd.setValue(user.ddd);
            this.mobile.setValue(user.mobileNumber);
            this.socialSecurityNumber.setValue(
              user.socialSecurityNumber.toString().padStart(11, "0")
            );
            this.identityCard.setValue(user.identityCard);
            this.nationality.setValue(user.nationality);
            this.fatherName.setValue(user.fatherName);
            this.motherName.setValue(user.motherName);
            if (user.address != null) {
              if (user.address.zipCode < 10000000)
                this.zipcode.setValue("0" + user.address.zipCode);
              else this.zipcode.setValue(user.address.zipCode);
              this.street.setValue(user.address.street);
              this.number.setValue(user.address.number);
              this.complement.setValue(user.address.complement);
              this.district.setValue(user.address.district);
              this.citySig.setValue(user.address.citySig);
              if (user.address.city != null)
                this.city.setValue(user.address.city.description);
            }

            if (user.userSpouse != null) {
              this.spouseName.setValue(user.userSpouse.name);
              this.spouseSocialSecurityNumber.setValue(
                user.userSpouse.socialSecurityNumber
              );
              if (user.userSpouseType != null)
                this.spouseType.setValue(
                  user.userSpouse.maritalPropertySystems
                );
              this.spouseEmail.setValue(user.userSpouse.email);
              this.spouseIdentityCard.setValue(user.userSpouse.identityCard);
              this.spouseDateBirth.setValue(
                user.userSpouse.dateOfBirth.toString().substring(0, 10)
              );
              this.spouseFatherName.setValue(user.userSpouse.fatherName);
              this.spouseMotherName.setValue(user.userSpouse.motherName);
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
    const num = this.socialSecurityNumber.value;
    if (
      this.sharedService.getTransaction().user != null &&
      this.email.value === this.sharedService.getTransaction().user.eMail
    ) {
      this.modal.errorAlertMenssage(
        "O e-mail do comprador não pode ser o mesmo do vendedor."
      );
      return;
    }
    if (!this.fullForms && this.email.valid && this.name.valid) {
      this.Save();
    } else if (this.form.valid) {
      this.Save();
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
  private Save() {
    let user: User = new User();
    if (
      this.sharedService.getTransaction() != undefined &&
      this.sharedService.getTransaction() != null &&
      this.sharedService.getTransaction().seller != undefined
    )
      this.spinner.show();
    user = this.sharedService.getTransaction().user_Seller;

    if (this.name.value.trim().split(" ").length < 2) {
      this.modal.errorAlertMenssage("Obrigatorio ter Nome e Sobrenome");
      return;
    }

    if (user == null) user = new User();

    user.eMail = this.email.value;
    user.name = this.name.value;
    user.iddefailtTransaction = this.sharedService.getTransaction().id;
    user.idUserProfile = 2;
    user.idUserSpouseType = parseInt(this.maritalStatus.value);

    if (this.fullForms) {
      user.ddd = this.ddd.value;
      user.mobileNumber = Number(this.mobile.value);
      user.socialSecurityNumber = Number(this.socialSecurityNumber.value);
      user.identityCard = this.identityCard.value;
      user.nationality = this.nationality.value;
      user.fatherName = this.fatherName.value;
      user.motherName = this.motherName.value;
      if (user.address == null) user.address = new Address();

      user.address.zipCode = Number.parseInt(this.zipcode.value);
      user.address.street = this.street.value;
      user.address.number = this.number.value;
      user.address.complement = this.complement.value;
      user.address.district = this.district.value;
      user.address.citySig = this.citySig.value;
      if (this.maritalStatus.value == "2") {
        if (user.userSpouse == null) user.userSpouse = new UserSpouse();
        user.userSpouse.name = this.spouseName.value;
        user.userSpouse.socialSecurityNumber = Number(
          this.spouseSocialSecurityNumber.value
        );
        user.userSpouse.identityCard = this.spouseIdentityCard.value;
        user.userSpouse.dateOfBirth = this.spouseDateBirth.value;
        user.userSpouse.email = this.spouseEmail.value;
        user.userSpouse.maritalPropertySystems = parseInt(
          this.spouseType.value
        );
        user.userSpouse.fatherName = this.spouseFatherName.value;
        user.userSpouse.motherName = this.spouseMotherName.value;
      }
    }
    if (user.id != undefined && user.id != 0)
      this.userService.put(user).subscribe(
        (userSaved) => {
          this.sharedService.getTransaction().user_Seller = userSaved;
          this.sharedService.getTransaction().seller = userSaved.id;
          this.spinner.hide();
          this.modalOn(); //this.toastService.showSuccess("Dados salvo com sucesso.", "Salvo com sucesso");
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
    else {
      this.userService.post(user).subscribe((userSaved) => {
        this.sharedService.getTransaction().user_Seller = userSaved;
        this.sharedService.getTransaction().seller = userSaved.id;
        this.transactionService
          .put(this.sharedService.getTransaction())
          .subscribe(
            (transaction) => {
              this.spinner.hide();
              this.modalOn(); //this.toastService.showSuccess("Vendedor salvo com sucesso.", "Vendedor salvo com sucesso");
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
  }

  onSubmitSpouse() {
    if (this.formSpouse.valid) {
      this.Save();
    } else {
      Object.keys(this.formSpouse.controls).forEach((key) => {
        if (
          (this[key].value === null || this[key].value.length === 0) &&
          this[key].hasError("required")
        ) {
          this[key].markAsDirty();
        }
      });
    }
  }

  ddlMaritalStatus_change(event) {
    this.isCivilValid = true;
    if (event == "2") {
      this.showSpousePanel = true;
    } else {
      this.showSpousePanel = false;
    }
  }

  onBtnZipcode_click() {
    this.spinner.show();
    this.viacepService.getByCep(this.zipcode.value).subscribe(
      (viaCep: Viacep) => {
        this.street.setValue(viaCep.logradouro);
        this.district.setValue(viaCep.bairro);
        this.city.setValue(viaCep.localidade);
        this.citySig.setValue(viaCep.uf);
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

  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png";
    } else this.accordion = "../../../../../../assets/icons/arrow round.png";
  }

  modalOn() {
    this.modal.showAlertSuccess(
      "Dados do Vendedor salvos!",
      "Vendedor salvo com sucesso."
    );
  }

  haveNaturgyTrue() {
    this.haveNaturgy = true;
  }

  haveNaturgyFalse() {
    this.haveNaturgy = false;
  }

  makeAccountNaturgyTrue() {
    this.makeAccountNaturgy = true;
  }

  makeAccountNaturgyFalse() {
    this.makeAccountNaturgy = false;
  }

  makeTitleNaturgyTrue() {
    this.makeTitleNaturgy = true;
  }

  makeTitleNaturgyFalse() {
    this.makeTitleNaturgy = false;
  }

  postUserNaturgyOption2() {
    this.userNaturgy.changeTitulary = true;
    this.userNaturgy.ifacilitaTreats = true;
    this.userNaturgy.treatedRobot = false;

    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe(
      (resp: UserNaturgy) => {
        this.userNaturgy = resp;
        this.userNaturgy = new UserNaturgy();
        this.spinner.hide();
        alert("tem conta naturgy = não, Deseja fazer uma conta = Sim");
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

  postUserNaturgyOption3() {
    this.userNaturgy.changeTitulary = true;
    this.userNaturgy.ifacilitaTreats = true;
    this.userNaturgy.treatedRobot = false;

    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe(
      (resp: UserNaturgy) => {
        this.userNaturgy = resp;
        this.userNaturgy = new UserNaturgy();
        this.spinner.hide();
        alert(
          "tem conta naturgy = sim, deseja que o ifacilita cuide da troca de titulariedade = Sim"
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

  postUserNaturgyOption4() {
    this.userNaturgy.changeTitulary = false;
    this.userNaturgy.ifacilitaTreats = false;
    this.userNaturgy.treatedRobot = false;

    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe(
      (resp: UserNaturgy) => {
        this.userNaturgy = resp;
        this.userNaturgy = new UserNaturgy();
        this.spinner.hide();
        alert(
          "tem conta naturgy = sim, deseja que o ifacilita cuide da troca de titulariedade = não"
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
  passwordCaption(event: any) {
    this.userNaturgy.passwordNaturgy = event.target.value;
  }

  postUserNaturgy() {
    if (!this.haveNaturgy && !this.makeAccountNaturgy) {
      alert("tem conta naturgy = não, Deseja fazer uma conta = não");
    }

    if (!this.haveNaturgy && this.makeAccountNaturgy) {
      this.postUserNaturgyOption2();
    }
    if (this.haveNaturgy && this.makeTitleNaturgy) {
      this.postUserNaturgyOption3();
    }

    if (this.haveNaturgy && !this.makeTitleNaturgy) {
      this.postUserNaturgyOption4();
    }
    this.saveNaturgy = true;
  }
}
