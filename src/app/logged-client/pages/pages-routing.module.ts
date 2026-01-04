import { ItbiRegistrySpComponent } from "./itbi/sub-page/itbi-registry-sp/itbi-registry-sp.component";
import { EprotocoloPageComponent } from "./rgi/sub-page/eprotocolo-page/eprotocolo-page.component";
import { IntoToRgiPageComponent } from "./rgi/sub-page/into-to-rgi-page/into-to-rgi-page.component";
import { UploadDocumentsComponent } from "./contract/sub-page/upload-documents/upload-documents.component";
import { PreRegisterComponent } from "./pre-register/pre-register.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { HistoricComponent } from "./register/components/historic/historic.component";
import { MyAccountComponent } from "./register/sub-page/my-account/my-account.component";
import { OtherMembersComponent } from "./register/sub-page/other-members/other-members.component";
import { RealtorRegisterPageComponent } from "./register/sub-page/realtor-register-page/realtor-register-page.component";
import { RegisterCompletedComponent } from "./register/sub-page/register-completed/register-completed.component";
import { DraftContractComponent } from "./promise/sub-page/draft-contract/draft-contract.component";
import { MoreInformationComponent } from "./promise/sub-page/more-information/more-information.component";
import { PaymentVoucherPageComponent } from "./promise/sub-page/payment-voucher-page/payment-voucher-page.component";
import { ReadAcceptCertificatesComponent } from "./certificates/sub-page/read-accept-certificates/read-accept-certificates.component";
import { ItbiRegistryComponent } from "./itbi/sub-page/itbi-registry/itbi-registry.component";
import { PaymentItbiVoucherPageComponent } from "./itbi/sub-page/payment-itbi-voucher-page/payment-itbi-voucher-page.component";
import { ShowContractComponent } from "./contract/components/show-contract/show-contract.component";
import { ContractRegistryComponent } from "./contract/sub-page/contract-registry/contract-registry.component";
import { AcquisitionTitleComponent } from "./iptu/sub-page/acquisition-title/acquisition-title.component";
import { SegmentCompletedComponent } from "./pre-register/segment-completed/segment-completed.component";
import { PaymentVoucherItbiSpComponent } from "./itbi/components/itbi-sp/payment-voucher-itbi-sp/payment-voucher-itbi-sp.component";

const routes: Routes = [
  //For Register
  {
    path: "other-members",
    component: OtherMembersComponent,
  },
  {
    path: "my-account",
    component: MyAccountComponent,
  },
  {
    path: "realtor-register",
    component: RealtorRegisterPageComponent,
  },
  {
    path: "my-account/{id}",
    component: MyAccountComponent,
  },
  {
    path: "historic",
    component: HistoricComponent,
  },
  {
    path: "completed",
    component: RegisterCompletedComponent,
  },
  {
    path: "register/:origin",
    component: PreRegisterComponent,
  },
  {
    path: "more-information",
    component: MoreInformationComponent,
  },
  //For Promise
  {
    path: "draft-contract",
    component: DraftContractComponent,
  },
  {
    path: "payment-voucher",
    component: PaymentVoucherPageComponent,
  },
  //For Certification
  {
    path: "list-certificates/:step",
    component: ReadAcceptCertificatesComponent,
  },
  {
    path: "payment-certificates/:step",
    component: ReadAcceptCertificatesComponent,
  },
  {
    path: "wait-certificates/:step",
    component: ReadAcceptCertificatesComponent,
  },
  {
    path: "read-accept-certificates/:step",
    component: ReadAcceptCertificatesComponent,
  },

  //For ITBI
  {
    path: "itbi-registry",
    component: ItbiRegistryComponent,
  },
  {
    path: "itbi-registry/:step",
    component: ItbiRegistryComponent,
  },
  {
    path: "payment-itbi-voucher",
    component: PaymentItbiVoucherPageComponent,
  },
  {
    path: "itbi-registry-sp",
    component: ItbiRegistrySpComponent,
  },
  {
    path: "itbi-registry-sp/:step",
    component: ItbiRegistrySpComponent,
  },
  {
    path: "payment-itbi-sp-voucher",
    component: PaymentVoucherItbiSpComponent,
  },

  //For Contract
  {
    path: "contract-registry",
    component: ContractRegistryComponent,
  },
  {
    path: "show-contract",
    component: ShowContractComponent,
  },
  {
    path: "upload-document",
    component: UploadDocumentsComponent,
  },
  //For RGI
  {
    path: "info-rgi",
    component: IntoToRgiPageComponent,
  },
  {
    path: "info-rgi/:origin",
    component: IntoToRgiPageComponent,
  },
  {
    path: "rgi-eprotocolo/:rpaKey",
    component: EprotocoloPageComponent,
  },
  //For IPTU
  {
    path: "iptu",
    component: AcquisitionTitleComponent,
  },
  //For Segmented step
  {
    path: "step-completed/:origin/:step",
    component: SegmentCompletedComponent,
  },
  {
    path: "step-completed/:origin",
    component: SegmentCompletedComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
