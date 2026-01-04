import { Bank } from './../../../../../models/bank.model';
import { ModalService } from "src/app/services/modal/modal.service";
import { TransactionRGI } from "./../../../../../models/transaction-rgi.model";
import { Component, Input, OnInit } from "@angular/core";
import { SharedService } from "src/app/logged-client/shared.service";
import { TransactionRgiService } from "src/app/services/transaction-rgi/transaction-rgi.service";
import { ToastService } from "src/app/toast.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import {Location} from '@angular/common';

@Component({
  selector: "app-rgi-register",
  templateUrl: "./rgi-register.component.html",
  styleUrls: ["./rgi-register.component.scss"],
})
export class RgiRegisterComponent implements OnInit {
  public form: FormGroup;

  titleDateFormControl = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });
  bookFormControl = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });
  sheetFormControl = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });
  notaryCityFormControl = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });
  notaryNumberFormControl = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur",
  });
  rpaKeyFormControl = this.fb.control(null);

  accordion = "../../../../../../assets/icons/arrow round.png";
  condition: string;
  sharedService: SharedService;
  transactionRGI: TransactionRGI;
  @Input()
  idtransaction: number;
  @Input()
  origin: string;
  constructor(
    private notifyService: ToastService,
    private transactionRgiService: TransactionRgiService,
    private fb: FormBuilder,
    public route: ActivatedRoute,
    private modal: ModalService,
    private _location: Location,
    private router: Router
  ) {
    this.sharedService = SharedService.getInstance();
    this.form = fb.group({
      titleDateFormControl: this.titleDateFormControl,
      bookFormControl: this.bookFormControl,
      sheetFormControl: this.sheetFormControl,
      notaryCityFormControl: this.notaryCityFormControl,
      notaryNumberFormControl: this.notaryNumberFormControl,
      rpaKeyFormControl: this.rpaKeyFormControl,
    });
  }

  ngOnInit(): void {
    if (this.idtransaction == undefined) {
      if (this.sharedService.getTransaction() != null) {
        this.idtransaction = this.sharedService.getTransaction().id;
        this.loadCondition();
      } else {
        this.sharedService.userDataLoaded.subscribe(() => {
          this.idtransaction = this.sharedService.getTransaction().id;
          this.loadCondition();
        });
      }
    } else {
      this.loadCondition();
    }
  }

  loadCondition() {
    if(this.sharedService.getTransaction().user_Seller == null || this.sharedService.getTransaction().user_Seller.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o vendedor preencher o dados cadastrais.");
      this._location.back();
      return;
    } else if( this.sharedService.getTransaction().user == null || this.sharedService.getTransaction().user.socialSecurityNumber == null){
      this.modal.showAlertSuccess("", "Favor aguardar o comprador preencher o dados cadastrais.");
      this._location.back();
      return;
    }

    this.transactionRgiService
      .getByIdTransaction(this.idtransaction)
      .subscribe((transactionRGI: TransactionRGI) => {
        this.transactionRGI = transactionRGI;
        if (this.transactionRGI) {
          this.titleDateFormControl.setValue(
            this.transactionRGI.titleDate.toString().substring(0, 10)
          );
          this.bookFormControl.setValue(this.transactionRGI.book);
          this.notaryCityFormControl.setValue(this.transactionRGI.notaryCity);
          this.notaryNumberFormControl.setValue(
            this.transactionRGI.notaryNumber
          );
          this.rpaKeyFormControl.setValue(this.transactionRGI.rpaKey);
          this.sheetFormControl.setValue(this.transactionRGI.sheet);

          if(this.transactionRGI.rpaKey != null){
            this.router.navigate(["logged-rgi", "rgi-eprotocolo", this.transactionRGI.rpaKey])
          }
        }
      });
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  salvar() {
    if (this.form.valid) {
      let transactionRGI: TransactionRGI = this.transactionRGI;
      let isNew: boolean = false;
      if (transactionRGI == undefined || transactionRGI == null) {
        transactionRGI = new TransactionRGI();
        isNew = true;
      }

      transactionRGI.titleDate = this.titleDateFormControl.value;
      transactionRGI.book = this.bookFormControl.value;
      transactionRGI.idTransaction = this.sharedService.getTransaction().id;
      transactionRGI.notaryCity = parseInt(this.notaryCityFormControl.value);
      transactionRGI.notaryNumber = parseInt(
        this.notaryNumberFormControl.value
      );
      transactionRGI.rpaKey = this.rpaKeyFormControl.value;
      transactionRGI.sheet = this.sheetFormControl.value;

      if (isNew)
        this.transactionRgiService
          .post(transactionRGI)
          .subscribe((transactionRGIIn: TransactionRGI) => {
            //if (this.origin == "for-rgi") {
              this.transactionRgiService
                .callRobot(transactionRGI)
                .subscribe(() => {
                  this.modal.showAlertSuccess(
                    "Dados para RGI salvos!",
                    "Solicitação de registro no e-protoco em andamento."
                  );
                });
            /* } else {
              this.modal.showAlertSuccess(
                "Dados para RGI salvos!",
                "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod."
              );
            } */
          });
      else
        this.transactionRgiService
          .put(transactionRGI)
          .subscribe((transactionRGIIn: TransactionRGI) => {
            //if (this.origin == "for-rgi") {
              this.transactionRgiService
                .callRobot(transactionRGI)
                .subscribe(() => {
                  this.modal.showAlertSuccess(
                    "Dados para RGI salvos!",
                    "Solicitação de registro no e-protoco em andamento."
                  );
                });
            /* } else {
              this.modal.showAlertSuccess(
                "Dados para RGI salvos!",
                "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod."
              );
            } */
          });
    }
  }

  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png";
    } else this.accordion = "../../../../../../assets/icons/arrow round.png";
  }

  NotariesCity = [
    { id: 789, description: "Rio_De_Janeiro" },
    { id: 2093, description: "Angra_Dos_Reis" },
    { id: 2136, description: "Aperibé" },
    { id: 2062, description: "Araruama" },
    { id: 2133, description: "Areal" },
    { id: 2094, description: "Armação_Dos_Búzios" },
    { id: 2063, description: "Arraial_Do_Cabo" },
    { id: 2095, description: "Barra_Do_Piraí" },
    { id: 2126, description: "Barra_Mansa" },
    { id: 2096, description: "Belford_Roxo" },
    { id: 2138, description: "Bom_Jardim" },
    { id: 2097, description: "Bom_Jesus_Do_Itabapoana" },
    { id: 716, description: "Cabo_Frio" },
    { id: 2098, description: "Cachoeiras_De_Macacu" },
    { id: 2064, description: "Cambuci" },
    { id: 2065, description: "Campos_Dos_Goytacazes" },
    { id: 2099, description: "Cantagalo" },
    { id: 2066, description: "Carapebus" },
    { id: 2123, description: "Cardoso_Moreira" },
    { id: 2125, description: "Carmo" },
    { id: 2144, description: "Casimiro_De_Abreu" },
    { id: 2145, description: "Comendador_Levy_Gasparian" },
    { id: 2100, description: "Conceição_De_Macabu" },
    { id: 2067, description: "Cordeiro" },
    { id: 2101, description: "Duas_Barras" },
    { id: 2068, description: "Duque_De_Caxias" },
    { id: 2143, description: "Engenheiro_Paulo_De_Frontin" },
    { id: 2147, description: "Guapimirim" },
    { id: 2102, description: "Iguaba_Grande" },
    { id: 2069, description: "Itaboraí" },
    { id: 2103, description: "Itaguaí" },
    { id: 2129, description: "Italva" },
    { id: 2104, description: "Itaocara" },
    { id: 2070, description: "Itaperuna" },
    { id: 2141, description: "Itatiaia" },
    { id: 2071, description: "Japeri" },
    { id: 2130, description: "Laje_Do_Muriaé" },
    { id: 2122, description: "Macaè" },
    { id: 2105, description: "Macuco" },
    { id: 2106, description: "Magé" },
    { id: 2107, description: "Mangaratiba" },
    { id: 2149, description: "Maricá" },
    { id: 2140, description: "Mendes" },
    { id: 2076, description: "Mesquita" },
    { id: 2072, description: "Miguel_Pereira" },
    { id: 2073, description: "Miracema" },
    { id: 2074, description: "Natividade" },
    { id: 2108, description: "Nilópolis" },
    {
      id: 2354,
      description: "Niterói_14_Registro_De_Imóveis_Da_5_Circunscrição",
    },
    {
      id: 2355,
      description: "Niterói_15_Registro_De_Imóveis_Da_6_Circunscrição",
    },
    {
      id: 2356,
      description: "Niterói_16_Registro_De_Imóveis_Da_7_Circunscrição",
    },
    {
      id: 2357,
      description: "Niterói_18_Registro_De_Imóveis_Da_4_Circunscrição",
    },
    {
      id: 2350,
      description: "Niterói_2_Registro_De_Imóveis_Da_1_Circunscrição",
    },
    {
      id: 2351,
      description: "Niterói_6_Registro_De_Imóveis_Da_2_Circunscrição",
    },
    {
      id: 2352,
      description: "Niterói_8_Registro_De_Imóveis_Da_8_Circunscrição",
    },
    {
      id: 2353,
      description: "Niterói_9_Registro_De_Imóveis_Da_3_Circunscrição",
    },
    { id: 2109, description: "Nova_Friburgo" },
    { id: 2077, description: "Nova_Iguaçu" },
    {
      id: 2344,
      description: "Nova_Iguaçu_4_Registro_De_Imóveis_Da_7_Circunscrição",
    },
    {
      id: 2341,
      description: "Nova_Iguaçu_5_Registro_De_Imóveis_Da_2_Circunscrição",
    },
    {
      id: 2343,
      description: "Nova_Iguaçu_6_Registro_De_Imóveis_Da_3_Circunscrição",
    },
    {
      id: 2342,
      description: "Nova_Iguaçu_8_Registro_De_Imóveis_Da_5_Circunscrição",
    },
    { id: 2110, description: "Paracambi" },
    { id: 2078, description: "Paraíba_Do_Sul" },
    { id: 2148, description: "Paraty" },
    { id: 2111, description: "Paty_Do_Alferes" },
    { id: 2079, description: "Petrópolis" },
    { id: 2080, description: "Pinheiral" },
    { id: 2081, description: "Piraí" },
    { id: 2082, description: "Porciuncula" },
    { id: 2134, description: "Porto_Real" },
    { id: 2131, description: "Quatis" },
    { id: 2135, description: "Queimados" },
    { id: 2142, description: "Quissamã" },
    { id: 791, description: "Esende" },
    { id: 2083, description: "Rio_Bonito" },
    { id: 2132, description: "Rio_Claro" },
    { id: 2084, description: "Rio_Das_Flores" },
    { id: 2146, description: "Rio_Das_Ostras" },
    { id: 2137, description: "Santa_Maria_Madalena" },
    { id: 2085, description: "Santo_Antônio_De_Pádua" },
    { id: 2112, description: "São_Fidélis" },
    { id: 2086, description: "Sao_Francisco_Do_Itabapoana" },
    { id: 2113, description: "São_Gonçalo" },
    { id: 2127, description: "São_João_Da_Barra" },
    { id: 2114, description: "São_João_De_Meriti" },
    { id: 2115, description: "São_José_De_Ubá" },
    { id: 2139, description: "São_José_Do_Vale_Do_Rio_Preto" },
    { id: 2087, description: "São_Pedro_Da_Aldeia" },
    { id: 2088, description: "São_Sebastião_Do_Alto" },
    { id: 2089, description: "Sapucaia" },
    { id: 2120, description: "Saquarema" },
    { id: 2116, description: "Seropédica" },
    { id: 2061, description: "Silva_Jardim" },
    { id: 2124, description: "Sumidouro" },
    { id: 2090, description: "Tanguá" },
    { id: 718, description: "Teresópolis" },
    { id: 2128, description: "Trajano_De_Moraes" },
    { id: 2117, description: "Três_Rios" },
    { id: 2118, description: "Valença" },
    { id: 2075, description: "Varre_Sai" },
    { id: 2119, description: "Vassouras" },
    { id: 2091, description: "Volta_Redonda" },
  ];

  NotariesNumber = [
    { id: 1, description: "01º" },
    { id: 2, description: "02º" },
    { id: 3, description: "03º" },
    { id: 4, description: "04º" },
    { id: 5, description: "05º" },
    { id: 6, description: "06º" },
    { id: 7, description: "07º" },
    { id: 8, description: "08º" },
    { id: 9, description: "09º" },
    { id: 10, description: "10º" },
    { id: 11, description: "11º" },
    { id: 12, description: "12º" },
  ];
}
