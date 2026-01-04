import { NgxSpinnerService } from "ngx-spinner";
import { environment } from "src/environments/environment";
import { ModalService } from "./services/modal/modal.service";
import { PushNotificationService } from "./services/push-notification/push-notification.service";
import { TransactionFlowService } from "./services/transaction-flow/transaction-flow.service";
import { SharedService } from "./logged-client/shared.service";
import { User } from "src/app/models/user.model";
import { UserService } from "./services/user/user.service";
import { TransactionService } from "./services/transaction/transaction.service";
import { Component, OnInit } from "@angular/core";
import { Transaction } from "./models/transaction.model";
import { SocialAuthService, SocialUser } from "angularx-social-login";
import { HttpErrorResponse } from "@angular/common/http";
import { MessagingService } from "./services/messanging/messanging.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent implements OnInit {
  title = "com-byteanalysis-ifacilita-app";

  transaction: Transaction;
  userSocialLogin: SocialUser;
  loggedIn: boolean;
  sharedService: SharedService;
  isLoaded: boolean = false;
  message;

  constructor(
    private transactionService: TransactionService,
    private userService: UserService,
    private authService: SocialAuthService,
    private transactionFlowService: TransactionFlowService,
    private messagingService: MessagingService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private pushNotificationService: PushNotificationService
  ) {
    this.sharedService = SharedService.getInstance();
    this.authService.authState.subscribe((userSocialLogin) => {
      this.userSocialLogin = userSocialLogin;
      this.loggedIn = userSocialLogin != null;

      if (this.loggedIn) {
        console.log("this.loggedIn");
        this.spinner.show();
        this.userService
          .getBySocialLoginAuthorizationCode(userSocialLogin.id)
          .subscribe(
            (userRequest) => {
              this.sharedService.setUser(userRequest);
              SharedService.profilePhoto = this.userSocialLogin.photoUrl;

              if (this.sharedService.getUser().iddefailtTransaction != null)
                this.transactionService
                  .getById(this.sharedService.getUser().iddefailtTransaction)
                  .subscribe(
                    (transaction) => {
                      console.info(transaction);
                      this.sharedService.setTransaction(transaction);
                      this.sharedService.userDataLoaded.emit();
                      this.isLoaded = true;
                      this.sharedService.SetSocialLogin(true);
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
            },
            (error: any) => {
              this.spinner.hide();
              console.log("error: " + JSON.stringify(error));
            }
          );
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
              () => {},
              (error: any) => {
                this.spinner.hide();
                console.log("error: " + JSON.stringify(error));
              }
            );
        }
      }
    });
  }
  ngOnInit(): void {
    this.messagingService.requestPermission();
    this.messagingService.receiveMessage();
    this.message = this.messagingService.currentMessage;

    if (this.sharedService.getUser() != null) {
      console.log("} if(this.sharedService.getUser() != null){");
      if (this.sharedService.getUser().iddefailtTransaction != null) {
        console.log(
          "if(this.sharedService.getUser().iddefailtTransaction != null)"
        );
        this.transactionService
          .getById(this.sharedService.getUser().iddefailtTransaction)
          .subscribe(
            (transaction) => {
              this.sharedService.setTransaction(transaction);
              this.sharedService.userDataLoaded.emit();
              this.isLoaded = true;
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
            },
            (error: any) => {
              this.spinner.hide();
              //this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
            }
          );
      } else {
        this.sharedService.userDataLoaded.emit();
      }
    } else {
      this.isLoaded = true;
    }
  }
}
