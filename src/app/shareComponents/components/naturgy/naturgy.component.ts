import { environment } from 'src/environments/environment';
import { UserNaturgyService } from './../../../services/UserNaturgy/user-naturgy.service';
import { ModalService } from './../../../services/modal/modal.service';
import { SharedService } from './../../../logged-client/shared.service';
import { UserNaturgy } from './../../../models/User-naturgy';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Component, OnInit, Input } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-naturgy',
  templateUrl: './naturgy.component.html',
  styleUrls: ['./naturgy.component.scss']
})
export class NaturgyComponent implements OnInit {
  @Input() origin: string = "";
  saveNaturgy = false;
  userNaturgy: UserNaturgy = new UserNaturgy();
  haveNaturgy = false;
  makeAccountNaturgy = false;
  makeTitleNaturgy = false;
  valor = '';
 
  accordion = "../../../../../../assets/icons/arrow round.png"
  @Input() fullForms: boolean = false;
  public form: FormGroup;
  public formSpouse: FormGroup;
  sharedService: SharedService;
  showSpousePanel: boolean = false;
  validationAccordion= false
  inputValidation = "form-control"

 

  spouseName = this.fbSpouse.control(null);
  spouseSocialSecurityNumber = this.fbSpouse.control(null);
  spouseType = this.fbSpouse.control(null);

  spouseIdentityCard = this.fbSpouse.control(null);

  spouseDateBirth = this.fbSpouse.control(null);
  spouseEmail = this.fbSpouse.control(null, {
    validators: [Validators.required,
    Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")],
    updateOn: 'blur'
  });
  spouseFatherName = this.fb.control(null,  {
    validators:[],
    updateOn: "blur"
  });
  spouseMotherName = this.fb.control(null,  {
    validators:[],
    updateOn: "blur"
  });


  constructor(
    private modal: ModalService,
    private fb: FormBuilder,
    private fbSpouse: FormBuilder,
    private userNaturgyService: UserNaturgyService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute) {}

  ngOnInit(): void {

  }
  
  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    } else
      this.accordion = "../../../../../../assets/icons/arrow round.png"

  }

  modalOn(){
    this.modal.showAlertSuccess('Dados do Comprador salvos!',"O comprador irá receber um e-mail para concluir o cadastro.")
  }

  
  haveNaturgyTrue() {
    this.haveNaturgy = true
  }

  haveNaturgyFalse() {
    this.haveNaturgy = false
  }

  makeAccountNaturgyTrue() {
    this.makeAccountNaturgy = true
  }

  makeAccountNaturgyFalse() {
    this.makeAccountNaturgy = false
  }

  makeTitleNaturgyTrue(){
    this.makeTitleNaturgy = true;
  }

  makeTitleNaturgyFalse(){
    this.makeTitleNaturgy = false;
  }


  postUserNaturgyOption2() {
    this.userNaturgy.changeTitulary = true;
    this.userNaturgy.ifacilitaTreats = true;
    this.userNaturgy.treatedRobot = false;


    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe((resp: UserNaturgy) => {
      this.userNaturgy = resp;
      this.userNaturgy = new UserNaturgy()
      this.spinner.hide();
      console.log("tem conta naturgy = não, Deseja fazer uma conta = Sim")
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }

  postUserNaturgyOption3() {
    this.userNaturgy.changeTitulary = true;
    this.userNaturgy.ifacilitaTreats = true;
    this.userNaturgy.treatedRobot = false;

    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe((resp: UserNaturgy) => {
      this.userNaturgy = resp;
      this.userNaturgy = new UserNaturgy()
      this.spinner.hide();
      console.log("tem conta naturgy = sim, deseja que o ifacilita cuide da troca de titulariedade = Sim")
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }

  postUserNaturgyOption4() {
    this.userNaturgy.changeTitulary = false;
    this.userNaturgy.ifacilitaTreats = false;
    this.userNaturgy.treatedRobot = false;

    this.spinner.show();
    this.userNaturgyService.postUserNaturgy(this.userNaturgy).subscribe((resp: UserNaturgy) => {
      this.userNaturgy = resp;
      this.userNaturgy = new UserNaturgy()
      this.spinner.hide();
      console.log("tem conta naturgy = sim, deseja que o ifacilita cuide da troca de titulariedade = não")
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    })
  }
  passwordCaption(event: any) {
    this.userNaturgy.passwordNaturgy = event.target.value;
  }

  postUserNaturgy() {
    if (!this.haveNaturgy && !this.makeAccountNaturgy ) {
      console.log("tem conta naturgy = não, Deseja fazer uma conta = não")
    }

    if (!this.haveNaturgy && this.makeAccountNaturgy) {
     this.postUserNaturgyOption2()
    }
    if (this.haveNaturgy && this.makeTitleNaturgy) {
      this.postUserNaturgyOption3()
     }

     if (this.haveNaturgy && !this.makeTitleNaturgy) {
      this.postUserNaturgyOption4()
     }
     this.saveNaturgy = true
  }

}
