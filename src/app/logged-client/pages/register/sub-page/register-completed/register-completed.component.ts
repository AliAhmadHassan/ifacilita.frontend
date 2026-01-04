import { SharedService } from './../../../../shared.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-register-completed',
  templateUrl: './register-completed.component.html',
  styleUrls: ['./register-completed.component.scss']
})
export class RegisterCompletedComponent implements OnInit {

  withRealtor: boolean = false;
  public sharedService: SharedService;
  constructor() { 
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {

    
  }

  getTask(id:number){
    let flow = SharedService.workflow.filter((flow)=>{
      return flow.idplatform_sub_workflow == id;
    });

    if(flow != undefined && flow.length > 0 && flow[0].did == true)
      return 'did';
    else if(flow != undefined && flow.length > 0 && flow[0].doing == true)
      return 'doing'
    else return ''
  }

  withRealtorChanged(withRealtor: boolean){
    this.withRealtor = withRealtor

  }

  getProfile(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBuyer(){
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller(){
    return this.sharedService.getUser().idUserProfile == 2;
  }
}
