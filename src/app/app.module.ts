import { IchatComponent } from "./logged-client/ichat/ichat.component";
import { IchatModule } from "./logged-client/ichat/ichat.module";
import { TutorialComponent } from "./logged-client/master-layout/tutorial/tutorial.component";
import { StepHelpComponent } from "./logged-client/master-layout/step-help/step-help.component";
import { HighlightOnHoverDirective } from "./landpage/highlight-on-hover.directive";
import { NgxDropzoneModule } from "ngx-dropzone";
import { ReciveContractDocumentComponent } from "./logged-client/pages/contract/components/recive-contract-document/recive-contract-document.component";
import { MessagingService } from "./services/messanging/messanging.service";
import { environment } from "./../environments/environment";
import { SharedService } from "./logged-client/shared.service";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientModule } from "@angular/common/http";
import { DEFAULT_CURRENCY_CODE, NgModule } from "@angular/core";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ModalModule } from "ngx-bootstrap/modal";

import {
  SocialLoginModule,
  SocialAuthServiceConfig,
} from "angularx-social-login";

import {
  GoogleLoginProvider,
  FacebookLoginProvider,
} from "angularx-social-login";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { MasterLayoutComponent } from "./logged-client/master-layout/master-layout.component";
import { MasterLayoutHeaderComponent } from "./logged-client/master-layout/master-layout-header/master-layout-header.component";
import { MasterLayoutFooterComponent } from "./logged-client/master-layout/master-layout-footer/master-layout-footer.component";
import { MasterLayoutNavigationComponent } from "./logged-client/master-layout/master-layout-navigation/master-layout-navigation.component";
import { RegisterComponent } from "./register/register.component";
import { ServiceWorkerModule } from "@angular/service-worker";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { LOCALE_ID } from "@angular/core";
import localePT from "@angular/common/locales/pt";
import { registerLocaleData } from "@angular/common";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { ToastrModule } from "ngx-toastr";
import { AuthGuard } from "./services/security/auth.guard";
import { LandpageComponent } from "./landpage/landpage.component";
import { AngularFireMessagingModule } from "@angular/fire/messaging";
import { AngularFireDatabaseModule } from "@angular/fire/database";
import { AngularFireAuthModule } from "@angular/fire/auth";
import { AngularFireModule } from "@angular/fire";

import { AsyncPipe } from "../../node_modules/@angular/common";
import { ChatComponent } from "./logged-client/master-layout/chat/chat.component";

import { ModalSaveComponent } from "./modal/modal-save/modal-save.component";
import { ModalDocuSignComponent } from "./modal/modal-docu-sign/modal-docu-sign.component";
import { ModalDocComponent } from "./modal/modalDoc/modal-doc/modal-doc.component";
import { ModalDeleteComponent } from "./modal/modal-delete/modal-delete.component";
import { ModalServiceLegalComponent } from "./modal/modal-service-legal/modal-service-legal.component";
import { ModalServiceLegalContactComponent } from "./modal/modal-service-legal-contact/modal-service-legal-contact.component";
import { ChatBuyerComponent } from "./logged-client/master-layout/chat-buyer/chat-buyer.component";
import { ModalGerarBoletoComponent } from "./modal/modal-gerar-boleto/modal-gerar-boleto.component";
import { ModalBoletoFinalizadoComponent } from "./modal/modal-boleto-finalizado/modal-boleto-finalizado.component";
import { ModalCertidaoEnviadaComponent } from "./modal/modal-certidao-enviada/modal-certidao-enviada.component";
import { ModalEnviarCertidaoComponent } from "./modal/modal-enviar-certidao/modal-enviar-certidao.component";
import { ModalOficioComponent } from "./modal/modal-oficio/modal-oficio.component";
import { ModalSpinnersComponent } from "./modal/modal-spinners/modal-spinners.component";
import { NgxSpinnerModule } from "ngx-spinner";
import { NaturgyComponent } from "./shareComponents/components/naturgy/naturgy.component";
import { RgiRegisterComponent } from "./logged-client/pages/rgi/components/rgi-register/rgi-register.component";
import { IntoToRgiPageComponent } from "./logged-client/pages/rgi/sub-page/into-to-rgi-page/into-to-rgi-page.component";
import { PanelSegmentedComponent } from "./register/panel-segmented/panel-segmented.component";

registerLocaleData(localePT);


@NgModule({
  declarations: [
    AppComponent,
    MasterLayoutComponent,
    MasterLayoutHeaderComponent,
    MasterLayoutFooterComponent,
    MasterLayoutNavigationComponent,
    RegisterComponent,
    LandpageComponent,
    ChatComponent,
    ModalSaveComponent,
    ModalDocuSignComponent,
    ModalDocComponent,
    ModalDeleteComponent,
    ModalServiceLegalComponent,
    ModalServiceLegalContactComponent,
    ChatBuyerComponent,
    ReciveContractDocumentComponent,
    ModalGerarBoletoComponent,
    ModalBoletoFinalizadoComponent,
    ModalCertidaoEnviadaComponent,
    ModalEnviarCertidaoComponent,
    ModalOficioComponent,
    HighlightOnHoverDirective,
    ModalSpinnersComponent,
    TutorialComponent,
    NaturgyComponent,
    IntoToRgiPageComponent,
    RgiRegisterComponent,
    PanelSegmentedComponent,
  ],
  imports: [
    NgxSpinnerModule,
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    SocialLoginModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    ModalModule.forRoot(),
    NgbModule,
    ServiceWorkerModule.register("ngsw-worker.js", {
      enabled: environment.production,
    }),
    AngularFireDatabaseModule,
    AngularFireAuthModule,
    AngularFireMessagingModule,
    AngularFireModule.initializeApp(environment.firebase),
    NgxDropzoneModule,
    IchatModule,
  ],
  providers: [
    SharedService,
    AuthGuard,
    MessagingService,
    AsyncPipe,
    {
      provide: "SocialAuthServiceConfig",
      useValue: {
        autoLogin: false,
        providers: [
          {
            id: GoogleLoginProvider.PROVIDER_ID,
            provider: new GoogleLoginProvider(
              environment.googleAPI
              //'624796833023-clhjgupm0pu6vgga7k5i5bsfp6qp6egh.apps.googleusercontent.com'
              //107194761772-1b4qtpc6qru8ddkscpkrj17uq0460l88.apps.googleusercontent.com
              //arCQRkrXuhRuvg8wBFv6CtFf
            ),
          },
          {
            id: FacebookLoginProvider.PROVIDER_ID,
            provider: new FacebookLoginProvider(environment.facebookAPI),
          },
        ],
      } as SocialAuthServiceConfig,
    },
    {
      provide: LOCALE_ID,
      useValue: "pt",
    },

    /* if you don't provide the currency symbol in the pipe, 
    this is going to be the default symbol (R$) ... */
    {
      provide: DEFAULT_CURRENCY_CODE,
      useValue: "BRL",
    },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule {}
