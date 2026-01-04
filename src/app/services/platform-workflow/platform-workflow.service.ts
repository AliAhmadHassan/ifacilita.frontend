import { environment } from './../../../environments/environment';
import { PlatformWorkflow } from './../../models/platform-workflow.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlatformWorkflowService {

  constructor(private http: HttpClient) { }

  post(platformWorkflow: PlatformWorkflow){
    return this.http.post<PlatformWorkflow>(`${environment.baseApiUrl}/platformWorkflow`, platformWorkflow);
  }

  put(platformWorkflow: PlatformWorkflow){
    return this.http.put<PlatformWorkflow>(`${environment.baseApiUrl}/platformWorkflow`, platformWorkflow);
  }

  getById(id: number){
    return this.http.get<PlatformWorkflow>(`${environment.baseApiUrl}/platformWorkflow/${id}`);
  }

  get(){
    return this.http.get<PlatformWorkflow[]>(`${environment.baseApiUrl}/platformWorkflow`);
  }
}