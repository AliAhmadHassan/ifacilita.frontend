import { environment } from "./../../../environments/environment";
import { Registry } from "./../../models/registry.model";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class RegistryService {
  constructor(private http: HttpClient) {}

  post(registry: Registry) {
    return this.http.post<Registry>(
      `${environment.baseApiUrl}/registry`,
      registry
    );
  }

  put(registry: Registry) {
    return this.http.put<Registry>(
      `${environment.baseApiUrl}/registry`,
      registry
    );
  }

  getById(id: number) {
    return this.http.get<Registry>(`${environment.baseApiUrl}/registry/${id}`);
  }

  getByCity(city: string) {
    return this.http.get<Registry[]>(
      `${environment.baseApiUrl}/registry/city/${city}`
    );
  }

  getCloser(idtransaction: number) {
    return this.http.get<Registry[]>(
      `${environment.baseApiUrl}/registry/${idtransaction}/closer`
    );
  }

  get() {
    return this.http.get<Registry[]>(`${environment.baseApiUrl}/registry`);
  }
}
