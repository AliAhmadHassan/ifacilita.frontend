import { Transaction } from "./../../models/transaction.model";
import { environment } from "./../../../environments/environment";
import { Patrimony } from "./../../models/patrimony.model";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class PatrimonyService {
  constructor(private http: HttpClient) {}

  post(patrimony: Patrimony) {
    return this.http.post<Patrimony>(
      `${environment.baseApiUrl}/patrimony`,
      patrimony
    );
  }

  postItbiRobot(transaction: Transaction) {
    return this.http.post<Transaction>(
      `${environment.baseApiUrl}/patrimony/itbi-robot`,
      transaction
    );
  }

  postItbiRobotApproved(transaction: Transaction) {
    return this.http.post<Transaction>(
      `${environment.baseApiUrl}/patrimony/itbi-robot-approved`,
      transaction
    );
  }

  put(patrimony: Patrimony) {
    return this.http.put<Patrimony>(
      `${environment.baseApiUrl}/patrimony`,
      patrimony
    );
  }

  resetItbi(transactionId: number) {
    return this.http.get(
      `${environment.baseApiUrl}/patrimony/${transactionId}/reset-itbi`
    );
  }

  getById(id: number) {
    return this.http.get<Patrimony>(
      `${environment.baseApiUrl}/patrimony/${id}`
    );
  }

  getByIdItbiRobot(id: string) {
    return this.http.get(
      `${environment.baseApiUrl}/patrimony/${id}/itbi-robot`
    );
  }

  confirmItbiDataBuyer(id: number) {
    return this.http.get<any>(
      `${environment.baseApiUrl}/patrimony/${id}/confirm-itbi-data-buyer`
    );
  }

  getByIdItbiSpRobot(id: string) {
    return this.http.get(
      `${environment.baseApiUrl}/patrimony/${id}/itbi-robot-sp`
    );
  }

  get() {
    return this.http.get<Patrimony[]>(`${environment.baseApiUrl}/patrimony`);
  }
}
