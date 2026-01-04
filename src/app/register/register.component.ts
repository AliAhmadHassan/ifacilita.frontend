import { ModalService } from "./../services/modal/modal.service";
import { PushNotificationService } from "./../services/push-notification/push-notification.service";
import { TransactionService } from "src/app/services/transaction/transaction.service";
import { ToastService } from "./../toast.service";
import { User } from "./../models/user.model";
import { UserService } from "./../services/user/user.service";
import { SharedService } from "./../logged-client/shared.service";
import { ActivatedRoute, Router } from "@angular/router";
import {
  Component,
  ElementRef,
  OnInit,
  TemplateRef,
  ViewChild,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SocialAuthService } from "angularx-social-login";
import {
  FacebookLoginProvider,
  GoogleLoginProvider,
} from "angularx-social-login";
import { SocialUser } from "angularx-social-login";
import { UserProfile } from "../models/user-profile.model";
import { ModalDismissReasons, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { HttpErrorResponse } from "@angular/common/http";
import { MessagingService } from "../services/messanging/messanging.service";
import { TransactionFlowService } from "../services/transaction-flow/transaction-flow.service";
import { environment } from "src/environments/environment";
import { NgxSpinnerService } from "ngx-spinner";
import { Transaction } from "../models/transaction.model";
import { TransactionHired } from "../models/transaction-hired.model";
import { TransactionHiredService } from "../services/transaction-hired/transaction-hired.service";

@Component({
  selector: "app-register",
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.scss"],
})
export class RegisterComponent implements OnInit {
  valueEmail = "";
  email3 = "";
  valueEmailLogin = "";
  idUserProfile2: number;
  typeUser: number;
  isEmailValid = false;
  isEmailValidLogin = false;
  isNameValid = false;
  isLastnameValid = false;
  isPasswordValid = false;
  isPasswordValidLogin = false;
  isLogin: boolean = false;
  isrecover: boolean = false;
  profile: string = "Proprietário";
  nome: string;
  form: FormGroup;
  formLogin: FormGroup;
  formRecovery: FormGroup;
  formMissPassword: FormGroup;
  userSocialLogin: SocialUser;
  loggedIn: boolean;
  sharedService: SharedService;
  idUserProfile: number;
  closeResult: string;
  idtransaction: number;
  thereIsIdUserNew: number;
  ischangePassword: boolean;
  @ViewChild("modal") modalTemplate;
  user:User;

  @ViewChild("txtName") txtfirstName: ElementRef;
  @ViewChild("txtLastName") txtLastName: ElementRef;

  transactionHireds: TransactionHired[];

  //Fields
  public name = this.fb.control(null, {
    validators: [Validators.required],
  });
  lastName = this.fb.control(null, {
    validators: [Validators.required],
  });
  email = this.fb.control(null, {
    validators: [Validators.required, Validators.email],
  });
  password = this.fb.control(null, {
    validators: [Validators.required],
  });

  emailLogin = this.fbLogin.control(null, {
    validators: [Validators.required, Validators.email],
  });
  passwordLogin = this.fbLogin.control(null, {
    validators: [Validators.required],
  });

  passwordRecovery = this.fbRecovery.control(null, {
    validators: [Validators.required],
  });

  confirmPasswordRecovery = this.fbRecovery.control(null, {
    validators: [Validators.required],
  });

  emailMissPassword = this.fbMissPassword.control(null);

  socialSecurityNumberMissPassword = this.fbMissPassword.control(null);

  constructor(
    private fb: FormBuilder,
    private fbLogin: FormBuilder,
    private fbRecovery: FormBuilder,
    private fbMissPassword: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: SocialAuthService,
    private userService: UserService,
    private modalService: NgbModal,
    private notifyService: ToastService,
    private transactionService: TransactionService,
    private pushNotificationService: PushNotificationService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private messagingService: MessagingService,
    private transactionFlowService: TransactionFlowService,
    private transactionHiredService: TransactionHiredService,
    private toastService: ToastService
  ) {
    this.form = this.fb.group({
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
    });

    this.formLogin = this.fbLogin.group({
      emailLogin: this.emailLogin,
      passwordLogin: this.passwordLogin,
    });

    this.formRecovery = this.fbRecovery.group({
      passwordRecovery: this.passwordRecovery,
      confirmPasswordRecovery: this.confirmPasswordRecovery,
    });

    this.formMissPassword = this.fbMissPassword.group({
      socialSecurityNumber: this.socialSecurityNumberMissPassword,
      emailMissPassword: this.emailMissPassword,
    });
  }

  ngOnInit(): void {
    let id = this.route.snapshot.paramMap.get("id");
    let recovery = this.route.snapshot.paramMap.get("recovery");

    if (id != undefined) {
      let ids = id.split("-");
      this.idtransaction = Number.parseInt(ids[ids.length - 2]);
      this.thereIsIdUserNew = Number.parseInt(ids[ids.length - 1]);
      this.userService.getById(this.thereIsIdUserNew).subscribe(
        (user) => {
          console.clear();
          console.info(user);
          this.user = user;
          var names = user.name.split(" ");
          var firstName = "";
          var lastName = "";

          if (names.length > 1) {
            lastName = names[names.length - 1];
            for (var i = 0; i < names.length - 1; i++) {
              firstName += firstName == "" ? names[i] : " " + names[i];
            }
          } else {
            firstName = user.name.toString();
          }

          this.lastName.setValue(lastName);
          this.name.setValue(firstName);

          this.email.setValue(user.eMail);
          this.idUserProfile = user.idUserProfile;
          

          if (
            this.sharedService.getPushNotificationToken() != undefined &&
            this.sharedService.getPushNotificationToken() != null &&
            this.sharedService.getPushNotificationToken() != ""
          ) {
            this.spinner.show();
            this.pushNotificationService
              .post(
                this.sharedService.getUser().id,
                this.sharedService.getPushNotificationToken()
              )
              .subscribe(
                () => {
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

          if (recovery != undefined) {
            this.ischangePassword = true;
          }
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
      this.idUserProfile = 2;
    }

    this.sharedService = SharedService.getInstance();
    this.authService.authState.subscribe((userSocialLogin) => {
      this.userSocialLogin = userSocialLogin;
      this.loggedIn = userSocialLogin != null;

      if (this.loggedIn) {
        this.spinner.show();
        this.userService
          .getBySocialLoginAuthorizationCode(userSocialLogin.id)
          .subscribe(
            (userRequest) => {
              this.sharedService.setUser(userRequest);
              SharedService.profilePhoto = this.userSocialLogin.photoUrl;

              if (
                this.sharedService.getPushNotificationToken() != undefined &&
                this.sharedService.getPushNotificationToken() != null &&
                this.sharedService.getPushNotificationToken() != ""
              ) {
                this.spinner.show();
                this.pushNotificationService
                  .post(
                    this.sharedService.getUser().id,
                    this.sharedService.getPushNotificationToken()
                  )
                  .subscribe(
                    () => {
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
                this.spinner.hide();
              }
              this.spinner.hide();
              this.redirectToPanel();
            },
            (error: HttpErrorResponse) => {
              if (error.status == 404) {
                this.spinner.hide();
                this.modalService
                  .open(this.modalTemplate, {
                    ariaLabelledBy: "modal-basic-title",
                  })
                  .result.then(
                    (result) => {
                      this.closeResult = `Closed with: ${result}`;
                    },
                    (reason) => {
                      this.closeResult = `Dismissed ${this.getDismissReason(
                        reason
                      )}`;
                    }
                  );
              }
            }
          );
      }
    });
  }

  redirectToPanel() {
    let origin = this.route.snapshot.paramMap.get("origin");

    this.messagingService.requestPermission();
    this.messagingService.receiveMessage();

    if (this.sharedService.getUser() != null) {
      console.log("} if(this.sharedService.getUser() != null){");
      if (this.sharedService.getUser().iddefailtTransaction != null) {
        console.log(
          "if(this.sharedService.getUser().iddefailtTransaction != null)"
        );
        this.transactionService
          .getById(this.sharedService.getUser().iddefailtTransaction)
          .subscribe((transaction) => {
            this.sharedService.setTransaction(transaction);
            this.sharedService.userDataLoaded.emit();
            this.sharedService.SetSocialLogin(true);
            console.log("UserLoaded fim");
            this.transactionFlowService.refreshWorkflow(
              this.sharedService.getUser().iddefailtTransaction
            );

            if (
              this.sharedService.getPushNotificationToken() != undefined &&
              this.sharedService.getPushNotificationToken() != null &&
              this.sharedService.getPushNotificationToken() != ""
            ) {
              this.pushNotificationService
                .post(
                  this.sharedService.getUser().id,
                  this.sharedService.getPushNotificationToken()
                )
                .subscribe(
                  () => {},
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
            if (origin == undefined) this.router.navigate(["/panel"]);
            else {
              this.segmentedService();
              if (origin == "for-signal-promise") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-signal-promise",
                ]);
              } else if (origin == "for-certification") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-certification",
                ]);
              } else if (origin == "for-itbi") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-itbi",
                ]);
              } else if (origin == "for-contract") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-contract",
                ]);
              } else if (origin == "for-rgi") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-rgi",
                ]);
              } else if (origin == "for-iptu") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-iptu",
                ]);
              } else if (origin == "for-mud-tit") {
                this.router.navigate([
                  "logged-register",
                  "register",
                  "for-mud-tit",
                ]);
              } else if (origin == "for-all-services")
                this.router.navigate(["logged-register", "other-members"]);
            }
          });
      } else {
        this.sharedService.userDataLoaded.emit();
        if (origin == undefined) this.router.navigate(["/panel"]);
        else {
          this.segmentedService();
          if (origin == "for-signal-promise") {
            this.router.navigate([
              "logged-register",
              "register",
              "for-signal-promise",
            ]);
          } else if (origin == "for-certification") {
            this.router.navigate([
              "logged-register",
              "register",
              "for-certification",
            ]);
          } else if (origin == "for-itbi") {
            this.router.navigate(["logged-register", "register", "for-itbi"]);
          } else if (origin == "for-contract") {
            this.router.navigate([
              "logged-register",
              "register",
              "for-contract",
            ]);
          } else if (origin == "for-rgi") {
            this.router.navigate(["logged-register", "register", "for-rgi"]);
          } else if (origin == "for-iptu") {
            this.router.navigate(["logged-register", "register", "for-iptu"]);
          } else if (origin == "for-mud-tit") {
            this.router.navigate([
              "logged-register",
              "register",
              "for-mud-tit",
            ]);
          } else if (origin == "for-all-services")
            this.router.navigate(["logged-register", "other-members"]);
        }
      }
    } else {
    }
  }

  // Função chamada quando o input de nome sai do foco
  separateName() {
    var fullNameSeparated = this.name.value.split(" ");
    if (
      fullNameSeparated.length >= 2 &&
      fullNameSeparated[fullNameSeparated.length - 1] != ""
    ) {
      var firstName = this.name.value;
      firstName.toString();

      this.name.setValue(
        firstName.replace(fullNameSeparated[fullNameSeparated.length - 1], "")
      );

      console.log(this.name);
      // Remove o sobrenome do nome completo

      if (fullNameSeparated.length >= 1) {
        // Recupera o sobrenome
        this.lastName.setValue(fullNameSeparated[fullNameSeparated.length - 1]);

        this.isLastnameValid = true;
      } else {
        this.lastName.setValue("");
        this.isLastnameValid = false;
      }
    }
  }

  userType1() {
    this.typeUser = 1;
  }

  finish = false;

  nameCheck(event: any) {
    var valor = event.target.value;

    if (valor != "") {
      this.isNameValid = true;
    } else {
      this.isNameValid = false;
    }
  }

  lastNameCheck(event: any) {
    this.isLastnameValid = true;
    var valor = event.target.value;
    if (valor != "") {
      this.isLastnameValid = true;
    } else {
      this.isLastnameValid = false;
    }
  }

  passwordCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isPasswordValid = true;
    } else {
      this.isPasswordValid = false;
    }
  }

  passwordCheckLogin(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isPasswordValidLogin = true;
    } else {
      this.isPasswordValidLogin = false;
    }
  }

  emailIsValid() {
    var reg = /^([\w\.\+]{1,})([^\W])(@)([\w]{1,})(\.[\w]{1,})+$/;
    if (reg.test(this.email.value)) {
      this.isEmailValid = true;
    } else {
      this.isEmailValid = false;
    }
  }

  emailIsValidLogin() {
    var reg = /^([\w\.\+]{1,})([^\W])(@)([\w]{1,})(\.[\w]{1,})+$/;
    console.log(reg.test(this.emailLogin.value));
    if (reg.test(this.emailLogin.value)) {
      this.isEmailValidLogin = true;
    } else {
      this.isEmailValidLogin = false;
    }
  }

  saveSocialAccount(idProfile: number) {
    this.spinner.show();
    let user: User = new User();
    if(this.user != undefined)
      user = this.user;
    user.eMail = this.userSocialLogin.email;
    user.name = this.userSocialLogin.name;
    SharedService.profilePhoto = this.userSocialLogin.photoUrl;
    user.iddefailtTransaction = this.idtransaction;

    if (this.idUserProfile != undefined)
      user.idUserProfile = this.idUserProfile;
    else user.idUserProfile = idProfile;

    user.socialLoginAuthorizationCode = this.userSocialLogin.id;

    this.userService.postWithSocialLogin(user).subscribe(
      (userResponse) => {
        this.userService
          .getBySocialLoginAuthorizationCode(this.userSocialLogin.id)
          .subscribe(
            (userRequest) => {
              this.sharedService.setUser(userRequest);
              SharedService.profilePhoto = this.userSocialLogin.photoUrl;

              if (
                this.sharedService.getPushNotificationToken() != undefined &&
                this.sharedService.getPushNotificationToken() != null &&
                this.sharedService.getPushNotificationToken() != ""
              ) {
                this.pushNotificationService
                  .post(
                    this.sharedService.getUser().id,
                    this.sharedService.getPushNotificationToken()
                  )
                  .subscribe(
                    () => {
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
              this.sharedService.userDataLoaded.emit();

              this.spinner.hide();
              this.redirectToPanel();
            },
            (error: HttpErrorResponse) => {
              if (error.status == 404) {
                this.modalService
                  .open(this.modalTemplate, {
                    ariaLabelledBy: "modal-basic-title",
                  })
                  .result.then(
                    (result) => {
                      this.closeResult = `Closed with: ${result}`;
                    },
                    (reason) => {
                      this.closeResult = `Dismissed ${this.getDismissReason(
                        reason
                      )}`;
                    }
                  );
              }
            }
          );
        this.modalService.dismissAll();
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

  private async segmentedService() {
    let origin = this.route.snapshot.paramMap.get("origin");

    if (origin == "for-signal-promise") {
      await this.contractService(2);
      /* this.router.navigate(["logged-register","register","for-signal-promise"]); */
    } else if (origin == "for-certification") {
      await this.contractService(3);
      /* this.router.navigate(["logged-register","register","for-certification"]); */
    } else if (origin == "for-itbi") {
      await this.contractService(4);
      /* this.router.navigate(["logged-register", "register", "for-itbi"]); */
    } else if (origin == "for-contract") {
      await this.contractService(5);
      /* this.router.navigate(["logged-register", "register", "for-contract"]); */
    } else if (origin == "for-rgi") {
      await this.contractService(6);
      /* this.router.navigate(["logged-register", "register", "for-rgi"]); */
    } else if (origin == "for-iptu") {
      await this.contractService(7);
      /* this.router.navigate(["logged-register", "register", "for-iptu"]); */
    } else if (origin == "for-mud-tit") {
      await this.contractService(8);
      /* this.router.navigate(["logged-register", "register", "for-mud-tit"]); */
    } else if (origin == "for-all-services") {
      await this.contractAllStep_click();
    }
  }

  async contractAllStep_click() {
    await this.createTransaction();

    let transactionHired: TransactionHired = new TransactionHired();
    transactionHired.idTransaction = this.sharedService.getTransaction().id;

    for (let i = 2; i <= 8; i++) {
      transactionHired.idPlatformWorkflow = i;
      await this.transactionHiredService.post(transactionHired).toPromise();
    }

    this.transactionHiredService
      .getByIdTransaction(this.sharedService.getTransaction().id)
      .subscribe(
        (transactionHireds: TransactionHired[]) => {
          this.transactionHireds = transactionHireds;
          if (
            this.sharedService.getUser() != null &&
            this.sharedService.getUser().iddefailtTransaction != undefined &&
            this.sharedService.getUser().iddefailtTransaction != null
          )
            this.transactionFlowService.refreshWorkflow(
              this.sharedService.getUser().iddefailtTransaction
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

    this.sharedService.userDataLoaded.emit();
  }

  async contractService(idPlatformWorkflow: number) {
    if (
      this.transactionHireds == null ||
      this.transactionHireds == undefined ||
      this.transactionHireds.filter((aux) => {
        return aux.idPlatformWorkflow === idPlatformWorkflow;
      }).length == 0
    ) {
      this.spinner.show();

      await this.createTransaction();

      let transactionHired: TransactionHired = new TransactionHired();
      transactionHired.idTransaction = this.sharedService.getTransaction().id;
      transactionHired.idPlatformWorkflow = idPlatformWorkflow;
      await this.transactionHiredService.post(transactionHired).toPromise();
      this.sharedService.reloadNavgation();

      this.transactionHiredService
        .getByIdTransaction(this.sharedService.getTransaction().id)
        .subscribe(
          (transactionHireds: TransactionHired[]) => {
            if (
              this.sharedService.getUser() != null &&
              this.sharedService.getUser().iddefailtTransaction != undefined &&
              this.sharedService.getUser().iddefailtTransaction != null
            )
              this.transactionFlowService.refreshWorkflow(
                this.sharedService.getUser().iddefailtTransaction
              );

            this.transactionHireds = transactionHireds;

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
    } else {
      this.toastService.showError("Serviço ja contratado.", "");
    }
  }

  async createTransaction() {
    if (
      this.sharedService.getTransaction() == null ||
      this.sharedService.getTransaction() == undefined
    ) {
      let transaction: Transaction = new Transaction();
      if (this.sharedService.getUser().idUserProfile == 1)
        transaction.idUser = this.sharedService.getUser().id;
      else if (this.sharedService.getUser().idUserProfile == 2)
        transaction.seller = this.sharedService.getUser().id;

      let transactionIn = await this.transactionService.postSync(transaction);
      this.sharedService.setTransaction(transactionIn);
      let user = this.sharedService.getUser();
      user.iddefailtTransaction = transactionIn.id;

      const userReturned = await this.userService.put(user).toPromise();
      this.sharedService.setUser(userReturned);
    }
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return "by pressing ESC";
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return "by clicking on a backdrop";
    } else {
      return `with: ${reason}`;
    }
  }

  onRegistroEntrar_click() {
    this.isLogin = true;
    this.isrecover = false;
  }

  recoverPassword_click() {
    this.isrecover = true;
  }

  onRegistroCadastrar_click() {
    this.isLogin = false;
    this.isrecover = false;
  }

  signInWithGoogle(): void {
    this.authService.signIn(GoogleLoginProvider.PROVIDER_ID);
    this.spinner.hide();
  }

  signInWithFB(): void {
    this.authService.signIn(FacebookLoginProvider.PROVIDER_ID);
    this.spinner.hide();
  }

  onSubmit() {
    if (this.form.valid) {
      let user: User = new User();
      if(this.user != undefined)
      user = this.user;

      user.name = this.name.value;
      user.lastName = this.lastName.value;
      user.eMail = this.email.value;
      user.password = this.password.value;
      user.idUserProfile = this.idUserProfile;

      if (this.thereIsIdUserNew != null && this.thereIsIdUserNew != undefined) {
        user.id = this.thereIsIdUserNew;
        user.iddefailtTransaction = this.idtransaction;
        this.spinner.show();
        this.userService.put(user).subscribe(
          (userIn) => {
            this.notifyService.showSuccess(
              "Usuario salvo com sucesso.",
              "Cadastro"
            );
            this.sharedService.setUser(userIn);
            this.sharedService.userDataLoaded.emit();
            this.spinner.hide();
            if (
              this.sharedService.getPushNotificationToken() != undefined &&
              this.sharedService.getPushNotificationToken() != null &&
              this.sharedService.getPushNotificationToken() != ""
            ) {
              this.spinner.show();
              this.pushNotificationService
                .post(
                  this.sharedService.getUser().id,
                  this.sharedService.getPushNotificationToken()
                )
                .subscribe(() => {
                  this.spinner.hide();
                });
            }
            this.spinner.hide();
            this.redirectToPanel();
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
        this.userService.post(user).subscribe(
          (userIn) => {
            this.sharedService.setUser(userIn);
            this.notifyService.showSuccess(
              "Usuario salvo com sucesso.",
              "Cadastro"
            );
            this.sharedService.userDataLoaded.emit();
            this.spinner.hide();
            if (
              this.sharedService.getPushNotificationToken() != undefined &&
              this.sharedService.getPushNotificationToken() != null &&
              this.sharedService.getPushNotificationToken() != ""
            ) {
              this.spinner.show();
              this.pushNotificationService
                .post(
                  this.sharedService.getUser().id,
                  this.sharedService.getPushNotificationToken()
                )
                .subscribe(() => {
                  this.spinner.hide();
                });
            }
            this.spinner.hide();
            this.redirectToPanel();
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

  onSubmitLogin() {
    if (this.formLogin.valid) {
      let user: User = new User();
      if(this.user != undefined)
      user = this.user;
      user.eMail = this.emailLogin.value;
      user.password = this.passwordLogin.value;

      this.spinner.show();
      this.userService.postForLogin(user).subscribe(
        (userIn) => {
          this.spinner.hide();
          this.sharedService.setUser(userIn);
          if (this.sharedService.getUser() != null) {
            console.log("} if(this.sharedService.getUser() != null){");
            if (this.sharedService.getUser().iddefailtTransaction != null) {
              console.log(
                "if(this.sharedService.getUser().iddefailtTransaction != null)"
              );
              this.spinner.show();
              this.transactionService
                .getById(this.sharedService.getUser().iddefailtTransaction)
                .subscribe((transaction) => {
                  this.sharedService.setTransaction(transaction);
                  this.sharedService.userDataLoaded.emit();

                  this.sharedService.SetSocialLogin(true);
                  console.log("UserLoaded fim");
                  this.spinner.hide();
                });
            } else {
              this.sharedService.userDataLoaded.emit();
            }
          } else {
            this.sharedService.userDataLoaded.emit();
          }

          if (
            this.sharedService.getPushNotificationToken() != undefined &&
            this.sharedService.getPushNotificationToken() != null &&
            this.sharedService.getPushNotificationToken() != ""
          ) {
            this.spinner.show();
            this.pushNotificationService
              .post(
                this.sharedService.getUser().id,
                this.sharedService.getPushNotificationToken()
              )
              .subscribe(() => {
                this.spinner.hide();
              });
          }
          this.spinner.hide();
          this.redirectToPanel();
        },
        (error: any) => {
          if (error.status === 404 || error.status === 400) {
            this.modal.errorAlertMenssage(
              "Usuário ou senha não encontrado. Verifique os dados informados"
            );
          } else {
            this.modal.errorAlertMenssage(
              "Tivemos um problema ao processar esta solicitação, favor contatar " +
                environment.suporteEmail
            );

            console.log("error: " + JSON.stringify(error));
          }

          this.spinner.hide();
        }
      );
    } else {
      Object.keys(this.formLogin.controls).forEach((key) => {
        if (
          (this[key].value === null || this[key].value.length === 0) &&
          this[key].hasError("required")
        ) {
          this[key].markAsDirty();
        }
      });
    }
  }

  onSubmitRecovery() {
    if (this.passwordRecovery.value === this.confirmPasswordRecovery.value) {
      if (this.thereIsIdUserNew != null && this.thereIsIdUserNew != undefined) {
        this.thereIsIdUserNew;

        let user = this.userService.getById(this.thereIsIdUserNew).subscribe(
          (user) => {
            user.password = this.passwordRecovery.value;
            this.userService.put(user).subscribe(
              (userIn) => {
                this.sharedService.setUser(userIn);
                if (this.sharedService.getUser() != null) {
                  console.log("} if(this.sharedService.getUser() != null){");
                  if (this.sharedService.getUser().iddefailtTransaction != null)
                    console.log(
                      "if(this.sharedService.getUser().iddefailtTransaction != null)"
                    );
                  this.spinner.show();
                  this.transactionService
                    .getById(this.sharedService.getUser().iddefailtTransaction)
                    .subscribe(
                      (transaction) => {
                        this.sharedService.setTransaction(transaction);
                        this.sharedService.userDataLoaded.emit();

                        this.sharedService.SetSocialLogin(true);
                        console.log("UserLoaded fim");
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

                if (
                  this.sharedService.getPushNotificationToken() != undefined &&
                  this.sharedService.getPushNotificationToken() != null &&
                  this.sharedService.getPushNotificationToken() != ""
                ) {
                  this.spinner.show();
                  this.pushNotificationService
                    .post(
                      this.sharedService.getUser().id,
                      this.sharedService.getPushNotificationToken()
                    )
                    .subscribe(
                      () => {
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
                this.spinner.hide();
                this.redirectToPanel();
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
    } else {
      this.toastService.showError(
        "Senha encontra-se diferente da confirmação.",
        "Senha invalida!"
      );
    }
  }

  onSubmitMissPassword() {
    if (
      this.socialSecurityNumberMissPassword.value === 0 ||
      this.emailMissPassword.value == ""
    ) {
      this.toastService.showError(
        "Favor informar o e-mail ou CPF",
        "Recuperação de senha"
      );
      return;
    }
    
    let user: User = new User();
    if(this.user != undefined)
      user = this.user;

    user.eMail = this.emailMissPassword.value;
    user.socialSecurityNumber = this.socialSecurityNumberMissPassword.value;
    this.userService.postMissPassword(user).subscribe(
      () => {
        this.toastService.showSuccess(
          "Enviaremos um e-mail para voce recuperar a senha.",
          "Recuperação de senha"
        );
      },
      (error) => {
        if (error.status == 404)
          this.toastService.showWarning(
            "Não encontramos o e-mail ou cpf informado.",
            "Recuperação de senha"
          );
        else
          this.toastService.showWarning(
            "Tivemos um problema ao processar sua informação.",
            "Recuperação de senha"
          );
      }
    );
  }
}
