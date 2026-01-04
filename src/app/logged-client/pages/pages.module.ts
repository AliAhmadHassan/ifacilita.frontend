import { PaymentItbiVoucherComponent } from "./itbi/components/payment-itbi-voucher/payment-itbi-voucher.component";
import { PaymentItbiVoucherPageComponent } from "./itbi/sub-page/payment-itbi-voucher-page/payment-itbi-voucher-page.component";
import { WaitChooseRegistryComponent } from "./itbi/components/wait-choose-registry/wait-choose-registry.component";
import { ItbiRegistryComponent } from "./itbi/sub-page/itbi-registry/itbi-registry.component";
import { ConfirmItbiComponent } from "./itbi/components/confirm-itbi/confirm-itbi.component";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PagesRoutingModule } from "./pages-routing.module";
import { FieldHelpComponent } from "../master-layout/field-help/field-help.component";
import { BuyerComponent } from "./register/components/buyer/buyer.component";
import { HistoricComponent } from "./register/components/historic/historic.component";
import { PatrimonyComponent } from "./register/components/patrimony/patrimony.component";
import { RealtorListComponent } from "./register/components/realtor-list/realtor-list.component";
import { RealtorComponent } from "./register/components/realtor/realtor.component";
import { SellerComponent } from "./register/components/seller/seller.component";
import { MyAccountComponent } from "./register/sub-page/my-account/my-account.component";
import { OtherMembersComponent } from "./register/sub-page/other-members/other-members.component";
import { RealtorListPageComponent } from "./register/sub-page/realtor-list-page/realtor-list-page.component";
import { RealtorRegisterPageComponent } from "./register/sub-page/realtor-register-page/realtor-register-page.component";
import { RegisterCompletedComponent } from "./register/sub-page/register-completed/register-completed.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { CertificatesPaymentVoucherComponent } from "./certificates/components/certificates-payment-voucher/certificates-payment-voucher.component";
import { ListCertificatesComponent } from "./certificates/components/list-certificates/list-certificates.component";
import { ReadAcceptComponent } from "./certificates/components/read-accept/read-accept.component";
import { WaitCertificatesComponent } from "./certificates/components/wait-certificates/wait-certificates.component";
import { ReadAcceptCertificatesComponent } from "./certificates/sub-page/read-accept-certificates/read-accept-certificates.component";
import { NgxDropzoneModule } from "ngx-dropzone";
import { StepHelpComponent } from "../master-layout/step-help/step-help.component";
import { DraftDocumentComponent } from "./promise/components/draft-document/draft-document.component";
import { KeyDeliveryConditionsComponent } from "./promise/components/key-delivery-conditions/key-delivery-conditions.component";
import { PaymentFormComponent } from "./promise/components/payment-form/payment-form.component";
import { PaymentVoucherComponent } from "./promise/components/payment-voucher/payment-voucher.component";

import { DraftContractComponent } from "./promise/sub-page/draft-contract/draft-contract.component";
import { MoreInformationComponent } from "./promise/sub-page/more-information/more-information.component";
import { PaymentMethodsComponent } from "./promise/sub-page/payment-methods/payment-methods.component";
import { PaymentVoucherPageComponent } from "./promise/sub-page/payment-voucher-page/payment-voucher-page.component";
import { HttpClientModule } from "@angular/common/http";
import { ChooseItbiRegistryComponent } from "./itbi/components/choose-itbi-registry/choose-itbi-registry.component";
import { ChooseRegistryComponent } from "./contract/components/choose-registry/choose-registry.component";
import { ShowContractComponent } from "./contract/components/show-contract/show-contract.component";
import { UploadCpfConjugeComponent } from "./contract/components/upload-cpf-conjuge/upload-cpf-conjuge.component";
import { UploadCpfComponent } from "./contract/components/upload-cpf/upload-cpf.component";
import { UploadRgConjugeComponent } from "./contract/components/upload-rg-conjuge/upload-rg-conjuge.component";
import { UploadRgComponent } from "./contract/components/upload-rg/upload-rg.component";
import { WeddingCertificateComponent } from "./contract/components/wedding-certificate/wedding-certificate.component";
import { ContractRegistryComponent } from "./contract/sub-page/contract-registry/contract-registry.component";
import { UploadDocumentsComponent } from "./contract/sub-page/upload-documents/upload-documents.component";
import { AcquisitionTitleComponent } from "./iptu/sub-page/acquisition-title/acquisition-title.component";
import { PreRegisterComponent } from "./pre-register/pre-register.component";
import { WaitChooseContractRegistryComponent } from "./contract/components/wait-choose-contract-registry/wait-choose-contract-registry.component";
import { UploadCertificationComponent } from "./contract/components/upload-certification/upload-certification.component";
import { RgiRegisterComponent } from "./rgi/components/rgi-register/rgi-register.component";
import { RgiImportContractComponent } from "./rgi/components/rgi-import-contract/rgi-import-contract.component";
import { TutorialComponent } from "../master-layout/tutorial/tutorial.component";
import { IntoToRgiPageComponent } from "./rgi/sub-page/into-to-rgi-page/into-to-rgi-page.component";
import { OwnershipChangeBasicInformationComponent } from "./ownership-change/components/ownership-change-basic-information/ownership-change-basic-information.component";
import { EprotocoloComponent } from "./rgi/components/eprotocolo/eprotocolo.component";
import { EprotocoloPageComponent } from "./rgi/sub-page/eprotocolo-page/eprotocolo-page.component";
import { SegmentBeginComponent } from "./pre-register/segment-begin/segment-begin.component";
import { SegmentCompletedComponent } from "./pre-register/segment-completed/segment-completed.component";
import { NgxMaskModule, IConfig } from "ngx-mask";
import { ItbiRegistrySpComponent } from "./itbi/sub-page/itbi-registry-sp/itbi-registry-sp.component";
import { ChooseItbiSpComponent } from "./itbi/components/itbi-sp/choose-itbi-sp/choose-itbi-sp.component";
import { ConfirmItbiSpComponent } from "./itbi/components/itbi-sp/confirm-itbi-sp/confirm-itbi-sp.component";
import { PaymentVoucherItbiSpComponent } from "./itbi/components/itbi-sp/payment-voucher-itbi-sp/payment-voucher-itbi-sp.component";
import { WaitChooseItbiSpComponent } from "./itbi/components/itbi-sp/wait-choose-itbi-sp/wait-choose-itbi-sp.component";

export const options: Partial<IConfig> | (() => Partial<IConfig>) = null;

@NgModule({
  declarations: [
    //For Pre Register
    PreRegisterComponent,
    //For Register
    BuyerComponent,
    PatrimonyComponent,
    SellerComponent,
    RealtorComponent,
    OtherMembersComponent,
    MyAccountComponent,
    HistoricComponent,
    RealtorRegisterPageComponent,
    RealtorListPageComponent,
    RealtorListComponent,
    RegisterCompletedComponent,
    FieldHelpComponent,
    //For Certification
    ReadAcceptCertificatesComponent,
    WaitCertificatesComponent,
    ReadAcceptComponent,
    ListCertificatesComponent,
    CertificatesPaymentVoucherComponent,
    //For Signal and Promise
    DraftContractComponent,
    DraftDocumentComponent,
    PaymentFormComponent,
    PaymentMethodsComponent,
    PaymentVoucherComponent,
    PaymentVoucherPageComponent,
    KeyDeliveryConditionsComponent,
    StepHelpComponent,
    MoreInformationComponent,
    //For ITBI
    ItbiRegistryComponent,
    ChooseItbiRegistryComponent,
    WaitChooseRegistryComponent,
    PaymentItbiVoucherPageComponent,
    PaymentItbiVoucherComponent,
    ConfirmItbiComponent,
    //For Contract
    ContractRegistryComponent,
    ChooseRegistryComponent,
    ShowContractComponent,
    UploadDocumentsComponent,
    UploadRgComponent,
    UploadCpfComponent,
    UploadRgConjugeComponent,
    UploadCpfConjugeComponent,
    WeddingCertificateComponent,
    //For Iptu
    AcquisitionTitleComponent,
    //For RGI
    AcquisitionTitleComponent,
    WaitChooseContractRegistryComponent,
    UploadCertificationComponent,

    RgiImportContractComponent,

    OwnershipChangeBasicInformationComponent,

    EprotocoloComponent,
    EprotocoloPageComponent,

    SegmentBeginComponent,
    SegmentCompletedComponent,

    //For ITBI-sp
    ItbiRegistrySpComponent,
    ChooseItbiSpComponent,
    ConfirmItbiSpComponent,
    PaymentVoucherItbiSpComponent,
    WaitChooseItbiSpComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgxDropzoneModule,
    HttpClientModule,
    NgxMaskModule.forRoot(),
  ],
})
export class PagesModule {}
