import { ContractViewModel } from './../../models/view-model/contract-view-model';
import { environment } from './../../../environments/environment';
import { Transaction } from './../../models/transaction.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  constructor(private http: HttpClient) { }

  post(transaction: Transaction){
    return this.http.post<Transaction>(`${environment.baseApiUrl}/transaction`, transaction);
  }

  async postSync(transaction: Transaction){
    transaction = await this.http.post<Transaction>(`${environment.baseApiUrl}/transaction`, transaction).toPromise();
    return transaction;
  }

  putSellerRecivedSignal(transaction: Transaction){
    return this.http.put<Transaction>(`${environment.baseApiUrl}/transaction/recived-signal-value`, transaction);
  }

  put(transaction: Transaction){
    return this.http.put<Transaction>(`${environment.baseApiUrl}/transaction`, transaction);
  }

  informKeyCondition(transaction: Transaction){
    return this.http.put<Transaction>(`${environment.baseApiUrl}/transaction/inform-key-condition`, transaction);
  }

  getById(id: number){
    return this.http.get<Transaction>(`${environment.baseApiUrl}/transaction/${id}`);
  }

  getPromiseDocument(id: number){
    return this.http.get<string>(`${environment.baseApiUrl}/transaction/${id}/promise-document`);
  }

  getCallDocusign(id: number){
    return this.http.get<boolean>(`${environment.baseApiUrl}/transaction/${id}/call-docusign`);
  }

  get(){
    return this.http.get<Transaction[]>(`${environment.baseApiUrl}/transaction`);
  }

  postReciveContract(contractViewModel: ContractViewModel){
    return this.http.post(`${environment.baseApiUrl}/transaction/recive-contract`, contractViewModel);
  }
}