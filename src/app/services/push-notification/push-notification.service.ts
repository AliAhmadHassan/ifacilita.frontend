import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SharedService } from 'src/app/logged-client/shared.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PushNotificationService {

  sharedService: SharedService;
  constructor(private http: HttpClient) { 
    this.sharedService = SharedService.getInstance();
  }

  post(iduser:number, token:string){
    return this.http.post(`${environment.baseApiUrl}/UserPushNotification/${iduser}/${token}/add-token`, null);
  }
}
