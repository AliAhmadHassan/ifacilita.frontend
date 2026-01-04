import { ModalService } from './../../../../../services/modal/modal.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component, OnInit, Input } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-realtor',
  templateUrl: './realtor.component.html',
  styleUrls: ['./realtor.component.scss']
})
export class RealtorComponent implements OnInit {
  sendCorretorBool= false;
  validationAccordion= false;
  valor = '';
  valueEmail = '';
  isCRECIValid = false;
  isEmailValid = false;
  isNomeValid = false;
  isSobrenomeValid = false;
  isDDDValid = false;
  isCelularValid = false;
  isCPFValid = false;
  isRGValid = false;
  inputValidation = "form-control"
  accordion="../../../../../../assets/icons/arrow round.png"
  @Input() fullForms: boolean = false;
  public form: FormGroup;
  brokerRegistrationNumber = this.fb.control(null, {
    validators:[Validators.required],
    updateOn: "blur"
  });

  email = this.fb.control(null, {
    validators: [Validators.required,
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")],
      updateOn: "blur"
  });

  name = this.fb.control(null,{
    validators: [Validators.required],
    updateOn: "blur"
  });

  lastname = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur"
  });

  ddd = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur"
  });

  mobile = this.fb.control(null, {
    validators: [Validators.required],
    updateOn:"blur"
  });

  socialSecurityNumber = this.fb.control(null, {
    validators: [Validators.required],
    updateOn:"blur"
  });

  identityCard = this.fb.control(null, {
    validators: [Validators.required],
    updateOn: "blur"
  });

  constructor(private fb: FormBuilder,
    private spinner: NgxSpinnerService,
    private modal: ModalService) { 
    this.form = fb.group({
      brokerRegistrationNumber: this.brokerRegistrationNumber,
      email: this.email,
      name: this.name,
      lastname: this.lastname,
      ddd: this.ddd,
      mobile: this.mobile,
      socialSecurityNumber: this.socialSecurityNumber,
      identityCard: this.identityCard
    });
   
  }

  ngOnInit(): void {
  }

  onSubmit(){
    
  }

  creciCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCRECIValid = true
    } else {
      this.isCRECIValid = false
    }
  }

  emailIsValid() {
    
    var reg = /^([\w\.\+]{1,})([^\W])(@)([\w]{1,})(\.[\w]{1,})+$/
    if (reg.test(this.valueEmail)) {
      this.isEmailValid = true
    }
    else {
      this.isEmailValid = false
    }
  }

  nomeCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isNomeValid = true
    } else {
      this.isNomeValid = false
    }
  }

  sobrenomeCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isSobrenomeValid = true
    } else {
      this.isSobrenomeValid = false
    }
  }

  dDDCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isDDDValid = true
    } else {
      this.isDDDValid = false
    }
  }

  celularCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCelularValid = true
    } else {
      this.isCelularValid = false
    }
  }


  cpfCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCPFValid = true
    } else {
      this.isCPFValid = false
    }
  }

  rgCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isRGValid = true
    } else {
      this.isRGValid = false
    }
  }

  clickAcordion(){
    if (this.accordion=="../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    }else
    this.accordion="../../../../../../assets/icons/arrow round.png"
   
  }
  sendCorretor(){
    this.sendCorretorBool= true;
    this.modalOn()
  }

  modalOn(){
    this.modal.showAlertSuccess('Dados do Corretor salvos!',"O corretor irá receber um e-mail para concluir o cadastro.")
    this.modal.showAlertSuccess('Dados salvos!',"Corretor salvo com sucesso.")
  }

  


}
