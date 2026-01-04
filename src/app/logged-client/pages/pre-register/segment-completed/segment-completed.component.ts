import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { SharedService } from "src/app/logged-client/shared.service";
import { TransactionHired } from "src/app/models/transaction-hired.model";
import { TransactionHiredService } from "src/app/services/transaction-hired/transaction-hired.service";

@Component({
  selector: "app-segment-completed",
  templateUrl: "./segment-completed.component.html",
  styleUrls: ["./segment-completed.component.scss"],
})
export class SegmentCompletedComponent implements OnInit {
  origin: string;
  step: string;
  withRealtor: boolean = false;
  public sharedService: SharedService;

  image: string;
  imageTitle: string;
  nextUrl: string[];
  stepText: string;
  transactionHireds: TransactionHired[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private transactionHiredService: TransactionHiredService
  ) {
    this.sharedService = SharedService.getInstance();
    this.origin = this.route.snapshot.paramMap.get("origin");
    this.step = this.route.snapshot.paramMap.get("step");
  }

  ngOnInit(): void {
    if (
      this.sharedService.getUser() != null &&
      this.sharedService.getTransaction() != null
    ) {
      this.loadDoc();
    } else {
      this.sharedService.userDataLoaded.subscribe(() => {
        this.loadDoc();
      });
    }
  }
  loadDoc() {
    this.transactionHiredService
      .getByIdTransaction(this.sharedService.getTransaction().id)
      .subscribe((transactionHireds: TransactionHired[]) => {
        this.transactionHireds = transactionHireds;

        let allServices: boolean = false;

        if (this.transactionHireds.length >= 7) allServices = true;

        if (this.origin == "for-signal-promise") {
          if (this.step == "registry")
            this.nextUrl = ["logged-promise", "more-information"];
          else if (allServices)
            this.nextUrl = ["logged-certificates", "list-certificates", "0"];

          this.image = "assets/images/Completed-Signal.svg";
          this.stepText = "Sinal e Promessa";
          this.imageTitle = "assets/icons/promise_icon.svg";
        } else if (this.origin == "for-certification") {
          //
          if (this.step == "registry") {
            this.nextUrl = ["logged-certificates", "list-certificates", "0"];
          } else if (allServices) {
            //TODO - Validar alteração
            if (
              this.sharedService.getTransaction().patrimony.address.citySig ==
              "RJ"
            ) {
              this.nextUrl = ["logged-itbi", "itbi-registry"];
            } else if (
              this.sharedService.getTransaction().patrimony.address.citySig ==
              "SP"
            ) {
              this.nextUrl = ["logged-itbi", "itbi-registry-sp"];
            }
          }

          this.image = "assets/images/Completed-Certificates.svg";
          this.imageTitle = "assets/icons/icon-certificates.svg";
          this.stepText = "Certidões";
        } else if (this.origin == "for-itbi") {
          if (this.step == "registry")
            this.nextUrl = ["/logged-itbi", "itbi-registry"];
          else if (allServices)
            this.nextUrl = ["logged-contract", "contract-registry"];

          this.image = "assets/images/Completed-Registry.svg";
          this.imageTitle = "assets/images/icon09.png";
          this.stepText = "ITBI";
        } else if (this.origin == "for-contract") {
          if (this.step == "registry")
            this.nextUrl = ["/logged-contract", "upload-document"];
          else if (allServices)
            this.nextUrl = ["logged-rgi", "info-rgi", "for-rgi"];

          this.imageTitle = "assets/images/icon09.png";
          this.image = "assets/images/Completed-Registry.svg";
          this.stepText = "Escritura";
        } else if (this.origin == "for-rgi") {
          if (this.step == "registry")
            this.nextUrl = ["logged-rgi", "info-rgi", "for-rgi"];
          else if (allServices) this.nextUrl = ["logged-iptu"];

          this.imageTitle = "assets/icons/icon rgi.svg";
          this.image = "assets/images/Completed-RGI.svg";
          this.stepText = "RGI";
        } else if (this.origin == "for-iptu") {
          if (this.step == "registry")
            this.nextUrl = ["/logged-iptu", "upload-document"];
          else if (allServices) this.nextUrl = ["logged-mud-tit"];

          this.imageTitle = "assets/images/icon09.png";
          this.image = "assets/images/Completed-Registry.svg";
          this.stepText = "IPTU";
        } else if (this.origin == "for-mud-tit") {
          if (this.step == "registry")
            this.nextUrl = ["/logged-mud-tit", "upload-document"];
          else if (allServices) this.nextUrl = ["all-completed"];
          this.imageTitle = "assets/images/icon09.png";
          this.image = "assets/images/Completed-Registry.svg";
          this.stepText = "Mudança de Titularidade";
        }

        if (this.step == "registry") {
          this.image = "assets/images/Group 16064.svg";
          this.stepText = "Cadastro";
          this.imageTitle = "assets/icons/icon cadastr.svg";
        } else if (!allServices) this.nextUrl = ["panel"];
      });
  }

  getTask(id: number) {
    let flow = SharedService.workflow.filter((flow) => {
      return flow.idplatform_sub_workflow == id;
    });

    if (flow != undefined && flow.length > 0 && flow[0].did == true)
      return "did";
    else if (flow != undefined && flow.length > 0 && flow[0].doing == true)
      return "doing";
    else return "";
  }

  withRealtorChanged(withRealtor: boolean) {
    this.withRealtor = withRealtor;
  }

  getProfile() {
    if (this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  btnNext_click() {
    this.router.navigate(this.nextUrl);
  }
}
