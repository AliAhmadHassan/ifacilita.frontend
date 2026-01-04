import { HistoricService } from './../../../../../services/hitoric/historic.service';
import { Historic } from './../../../../../models/historic-model';
import { Router, ActivatedRoute } from '@angular/router';
import { SharedService } from 'src/app/logged-client/shared.service';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ModalService } from './../../../../../services/modal/modal.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-historic',
  templateUrl: './historic.component.html',
  styleUrls: ['./historic.component.scss']
})
export class HistoricComponent implements OnInit {

  userProfile: number;
  sharedService: SharedService;
  accordion = "../../../../../../assets/icons/arrow round2.png"
  historics: Historic[] = [];
  constructor(private route: ActivatedRoute,
    private router: Router,
    private modal: ModalService,
    private spinner: NgxSpinnerService,
    private historicService: HistoricService) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.userProfile = this.sharedService.getUser().idUserProfile;

    if(this.sharedService.getUser() != null)
      this.getHistoric();
    else
      this.sharedService.userDataLoaded.subscribe(()=>{
        this.getHistoric();
      });


  }

  getHistoric(){
    this.spinner.show();
    this.historicService.getByIdTransaction(this.sharedService.getTransaction().id).subscribe((historics: Historic[]) => {
      this.historics = historics;
      this.spinner.hide();
    }, (error:any) =>{
      this.spinner.hide();
      this.modal.errorAlertMenssage("Tivemos um problema ao processar esta solicitação, favor contatar " + environment.suporteEmail); console.log("error: " + JSON.stringify(error));
    });
  }

  clickAcordion() {
    if (this.accordion == "../../../../../../assets/icons/arrow round.png") {
      this.accordion = "../../../../../../assets/icons/arrow round2.png"
    } else
      this.accordion = "../../../../../../assets/icons/arrow round.png"
  }

  getDate(createdId: any) {
    let created: Date = new Date(createdId);
    let today = new Date();
    let DD = Math.floor((today.getTime() - created.getTime()) / 86400000); // days

    if (DD > 7) {
      const [date, time] = createdId.split('T');

      // Dividimos a data em dia, mês e ano:
      const [YYYY, MM, DD] = date.split('-');

      // Dividimos o tempo em hora e minutos:
      const [HH, mm] = time.split(':');

      switch(MM){
        case '01': return `no dia ${DD} de janeiro de ${YYYY} às ${HH}:${mm}.`; break;
        case '02': return `no dia ${DD} de fevereiro de ${YYYY} às ${HH}:${mm}.`; break;
        case '03': return `no dia ${DD} de março de ${YYYY} às ${HH}:${mm}.`; break;
        case '04': return `no dia ${DD} de abril de ${YYYY} às ${HH}:${mm}.`; break;
        case '05': return `no dia ${DD} de maio de ${YYYY} às ${HH}:${mm}.`; break;
        case '06': return `no dia ${DD} de junho de ${YYYY} às ${HH}:${mm}.`; break;
        case '07': return `no dia ${DD} de julho de ${YYYY} às ${HH}:${mm}.`; break;
        case '08': return `no dia ${DD} de agosto de ${YYYY} às ${HH}:${mm}.`; break;
        case '09': return `no dia ${DD} de setembro de ${YYYY} às ${HH}:${mm}.`; break;
        case '10': return `no dia ${DD} de outubro de ${YYYY} às ${HH}:${mm}.`; break;
        case '11': return `no dia ${DD} de novembro de ${YYYY} às ${HH}:${mm}.`; break;
        case '12': return `no dia ${DD} de dezembro de ${YYYY} às ${HH}:${mm}.`; break;
      }


    }
    else {
      
      let HH: number = Math.floor(((today.getTime() - created.getTime()) % 86400000) / 3600000);;
      let MM: number = Math.trunc(((today.getTime() - created.getTime()) % 86400000) % 3600000) / 60000;

      if (DD == 1) {
        return ` há 1 dia.`;
      } else if (DD > 1) {
        return ` há ${DD.toFixed(0)} dias.`;
      }
      else if (HH == 1) {
        return ` há 1 hora.`;
      }
      else if (HH > 1) {
        return ` há ${HH.toFixed(0)} horas.`;
      } if (MM <= 1) {
        return ` há 1 minuto.`;
      }
      else {
        return ` há ${MM.toFixed(0)} minutos.`;
      }
    }

  }
}
