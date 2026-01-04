import { ToastService } from 'src/app/toast.service';
import { SharedService } from 'src/app/logged-client/shared.service';
import { PatrimonyIPTUService } from './../../../../../services/patrimony-i-p-t-u/patrimony-i-p-t-u.service';
import { PatrimonyIPTU } from './../../../../../models/patrimony-i-p-t-u.model';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-acquisition-title',
  templateUrl: './acquisition-title.component.html',
  styleUrls: ['./acquisition-title.component.scss']
})
export class AcquisitionTitleComponent implements OnInit {
  patrimonyIPTU: PatrimonyIPTU;
  public form: FormGroup;

  //#region input validation
  isIdDocumentValid = false;
  isRegistryNumberValid = false;
  isCraftValid = false;
  isBookValid = false;
  isPaperValid = false;
  isDateValid = false;
  isGuideNumberValid = false;
  isPatrimonyMunicipalRegistrationValid = false;
  //#endregion

  //#region forms input
  idFormControl = this.fb.control(null);
  registryNumberFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  craftFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  bookFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  paperFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  dateFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  guideNumberFormControl = this.fb.control(null, {validators: [ ], updateOn: "blur"});
  inputValidation = "form-control"
  //#endregion
  sharedService: SharedService;
  
  constructor(private fb: FormBuilder,
    private toastService: ToastService,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private patrimonyIPTUService: PatrimonyIPTUService) { 
    this.form = this.fb.group({
      idFormControl: this.idFormControl,
      registryNumberFormControl: this.registryNumberFormControl,
      craftFormControl: this.craftFormControl,
      bookFormControl: this.bookFormControl,
      paperFormControl: this.paperFormControl,
      dateFormControl: this.dateFormControl,
      guideNumberFormControl: this.guideNumberFormControl
    })
    this.sharedService = SharedService.getInstance();
  }


  ngOnInit(): void {
    this.loadData();
  }

  loadData(){
    this.patrimonyIPTUService.getBypatrimonyMunicipalRegistration(this.sharedService.getTransaction().patrimonyMunicipalRegistration).subscribe((patrimonyIPTU: PatrimonyIPTU) => {
      this.patrimonyIPTU = patrimonyIPTU;
      this.idFormControl.setValue(this.patrimonyIPTU.id);
      this.registryNumberFormControl.setValue(this.patrimonyIPTU.registryNumber);
      this.craftFormControl.setValue(this.patrimonyIPTU.craft);
      this.bookFormControl.setValue(this.patrimonyIPTU.book);
      this.paperFormControl.setValue(this.patrimonyIPTU.paper);
      this.dateFormControl.setValue(this.patrimonyIPTU.date);
      this.guideNumberFormControl.setValue(this.patrimonyIPTU.guideNumber);
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.Save();
    } else {
      Object.keys(this.form.controls).forEach(key => {
        if ((this[key].value === null || this[key].value.length === 0) && this[key].hasError('required')) {
          this[key].markAsDirty();
        }
      });
    }
  }

  Save(){
    try {
      if (this.form.valid) {

        let patrimonyIPTU: PatrimonyIPTU = new PatrimonyIPTU();

        if(this.patrimonyIPTU != undefined)
        patrimonyIPTU = this.patrimonyIPTU;

        patrimonyIPTU.idDocument = "001 - COMPRA E VENDA";
        patrimonyIPTU.registryNumber = this.registryNumberFormControl.value;
        patrimonyIPTU.craft = this.craftFormControl.value;
        patrimonyIPTU.book = this.bookFormControl.value;
        patrimonyIPTU.paper = this.paperFormControl.value;
        patrimonyIPTU.date = this.dateFormControl.value;
        patrimonyIPTU.guideNumber = this.guideNumberFormControl.value;
        patrimonyIPTU.created = new Date();
        patrimonyIPTU.patrimonyMunicipalRegistration = this.sharedService.getTransaction().patrimonyMunicipalRegistration;        

        if(patrimonyIPTU.id != undefined && patrimonyIPTU.id != 0){
          this.patrimonyIPTUService.put(patrimonyIPTU).subscribe((patrimonyIPTU)=>{
            this.patrimonyIPTU = patrimonyIPTU;
            
            this.toastService.showSuccess("Dados salvos com sucesso", "Salvo com sucesso.");
          }, (error:any) =>{
            this.spinner.hide();
            this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
          })
        } else {
          this.patrimonyIPTUService.post(patrimonyIPTU).subscribe((patrimonyIPTU)=>{
            this.patrimonyIPTU = patrimonyIPTU;
            this.toastService.showSuccess("Dados salvos com sucesso", "Salvo com sucesso.");
          }, (error:any) =>{
            this.spinner.hide();
            this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
          })
        }
      } else {
        Object.keys(this.form.controls).forEach(key => {
          if ((this[key].value === null || this[key].value.length === 0) && this[key].hasError('required')) {
            this[key].markAsDirty();
          }
        });
      }
    } catch (error) {
      
    }
    
  }

  isFieldValid(form: FormGroup, field: string) {
    return !form.get(field).valid && form.get(field).touched;
  }
  displayFieldCss(form: FormGroup, field: string) {
    return {
      'has-error': this.isFieldValid(form, field),
      'has-feedback': this.isFieldValid(form, field)
    };
  }
  
  idDocumentCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isIdDocumentValid = true
    } else {
      this.isIdDocumentValid = false
    }
  }

  registryNumberCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isRegistryNumberValid = true
    } else {
      this.isRegistryNumberValid = false
    }
  }

  isCraftCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isCraftValid = true
    } else {
      this.isCraftValid = false
    }
  }

  isBookCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isBookValid = true
    } else {
      this.isBookValid = false
    }
  }

  isPaperCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isPaperValid = true
    } else {
      this.isPaperValid = false
    }
  }

  isDateCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isDateValid = true
    } else {
      this.isDateValid = false
    }
  }

  isGuideNumberCheck(event: any) {
    var valor = event.target.value;
    if (valor != "") {
      this.isGuideNumberValid = true
    } else {
      this.isGuideNumberValid = false
    }
  }


}
