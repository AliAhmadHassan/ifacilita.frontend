import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LandpageService {

  constructor(private http: HttpClient) { }

  post(message: any){
    return this.http.post(`${environment.baseApiUrl}/landpage/landpage-message`, message);
  }
  
}
