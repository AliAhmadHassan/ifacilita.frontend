import { TransactionCertification } from './../../models/transaction-certification.model';
import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransactionCertificationService {

  constructor(private http: HttpClient) { }

  uploadDocument(certificationName:string, registry: TransactionCertification){
    return this.http.post<TransactionCertification>(`${environment.baseApiUrl}/transactionCertification/${certificationName}/upload`, registry);
  }

  post(registry: TransactionCertification){
    return this.http.post<TransactionCertification>(`${environment.baseApiUrl}/transactionCertification`, registry);
  }

  createCertification(registry: TransactionCertification){
    return this.http.post<TransactionCertification>(`${environment.baseApiUrl}/transactionCertification/create-certification`, registry);
  }

  requestCertification(idtransaction: number){
    return this.http.post<string>(`${environment.baseApiUrl}/transactionCertification/${idtransaction}/request`, null);
  }

  put(registry: TransactionCertification){
    return this.http.put<TransactionCertification>(`${environment.baseApiUrl}/transactionCertification`, registry);
  }

  getById(id: number){
    return this.http.get<TransactionCertification>(`${environment.baseApiUrl}/transactionCertification/${id}`);
  }

  getByIdtransaction(idtransaction: number){
    return this.http.get<TransactionCertification[]>(`${environment.baseApiUrl}/transactionCertification/${idtransaction}/idtransaction`);
  }

  getListOfCertification(idtransaction: number){
    return this.http.get<TransactionCertification[]>(`${environment.baseApiUrl}/transactionCertification/${idtransaction}/get-list-certification`);
  }

  getListOfCertificationForUpload(idtransaction: number){
    return this.http.get<TransactionCertification[]>(`${environment.baseApiUrl}/transactionCertification/${idtransaction}/get-list-certification-for-upload`);
  }

  get(){
    return this.http.get<TransactionCertification[]>(`${environment.baseApiUrl}/transactionCertification`);
  }
}
