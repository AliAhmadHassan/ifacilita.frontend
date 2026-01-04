import { environment } from "./../../../../../../../environments/environment.prod";
import { SharedService } from "./../../../../../shared.service";
import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { ModalService } from "src/app/services/modal/modal.service";
import { NgxSpinnerService } from "ngx-spinner";
import { Patrimony } from "src/app/models/patrimony.model";
import { PatrimonyService } from "src/app/services/patrimony/patrimony.service";

@Component({
  selector: "app-payment-voucher-itbi-sp",
  templateUrl: "./payment-voucher-itbi-sp.component.html",
  styleUrls: ["./payment-voucher-itbi-sp.component.scss"],
})
export class PaymentVoucherItbiSpComponent implements OnInit {
  title = "dropzone";
  files: File[] = [];
  showUploadFile: boolean = true;

  constructor(
    private http: HttpClient,
    private sharedService: SharedService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private patrimonyService: PatrimonyService
  ) {}
  urlBillet: string = "";
  ngOnInit(): void {
    this.urlBillet = this.sharedService.getItbi().urlBillet;
  }

  onSelect(event) {
    console.clear();
    console.info("arquivo enviado");
    console.log(event);
    this.files.push(...event.addedFiles);

    const formData = new FormData();

    for (var i = 0; i < this.files.length; i++) {
      formData.append("file[]", this.files[i]);
    }

    this.http
      .post(
        `${environment.baseApiUrl}/patrimony/${
          this.sharedService.getTransaction().id
        }/upload-voucher`,
        formData
      )
      .subscribe((res) => {
        console.log(res);
        this.modal.showAlertSuccess(
          "ITBI",
          "Seu COMPROVANTE foi enviada com sucesso. Aguarde o andamento do processo por parte do COMPRADOR."
        );
      });

    this.ifNotEmpty();
  }

  ifNotEmpty() {
    if (this.files.length > 0) {
      this.showUploadFile = false;
    }
  }

  onRemove(event) {
    console.log(event);
    this.files.splice(this.files.indexOf(event), 1);
  }

  formatBytes(bytes) {
    var marker = 1024; // Change to 1000 if required
    var decimal = 3; // Change as required
    var kiloBytes = marker; // One Kilobyte is 1024 bytes
    var megaBytes = marker * marker; // One MB is 1024 KB
    var gigaBytes = marker * marker * marker; // One GB is 1024 MB
    var teraBytes = marker * marker * marker * marker; // One TB is 1024 GB

    // return bytes if less than a KB
    if (bytes < kiloBytes) return bytes + " Bytes";
    // return KB if less than a MB
    else if (bytes < megaBytes)
      return (bytes / kiloBytes).toFixed(decimal) + " KB";
    // return MB if less than a GB
    else if (bytes < gigaBytes)
      return (bytes / megaBytes).toFixed(decimal) + " MB";
    // return GB if less than a TB
    else return (bytes / gigaBytes).toFixed(decimal) + " GB";
  }

  nextStep() {}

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
    this.modal
      .ModalGerarBoletoService("Boleto", "success", this.urlBillet)
      .subscribe(
        (answer) => {
          console.info(answer);
          this.spinner.hide();
        },
        (error: any) => {
          this.modal.errorAlertMenssage(
            "Tivemos um problema ao processar esta solicitação, favor contatar " +
              environment.suporteEmail
          );
          console.log("error: " + JSON.stringify(error));
        },
        () => {
          this.spinner.hide();
        }
      );
  }
}
