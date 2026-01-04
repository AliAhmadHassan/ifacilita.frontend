import { environment } from './../../../environments/environment';
import { PlatformSubWorkflow } from './../../models/platform-sub-workflow.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlatformSubWorkflowService {

  constructor(private http: HttpClient) { }

  post(platformSubWorkflow: PlatformSubWorkflow){
    return this.http.post<PlatformSubWorkflow>(`${environment.baseApiUrl}/platformSubWorkflow`, platformSubWorkflow);
  }

  put(platformSubWorkflow: PlatformSubWorkflow){
    return this.http.put<PlatformSubWorkflow>(`${environment.baseApiUrl}/platformSubWorkflow`, platformSubWorkflow);
  }

  getById(id: number){
    return this.http.get<PlatformSubWorkflow>(`${environment.baseApiUrl}/platformSubWorkflow/${id}`);
  }

  get(){
    return this.http.get<PlatformSubWorkflow[]>(`${environment.baseApiUrl}/platformSubWorkflow`);
  }
}