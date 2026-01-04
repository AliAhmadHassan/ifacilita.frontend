import { SharedService } from "./../../logged-client/shared.service";
import { environment } from "./../../../environments/environment";
import { User } from "./../../models/user.model";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class UserService {
  constructor(private http: HttpClient, private sharedService: SharedService) {}

  post(user: User) {
    return this.http.post<User>(`${environment.baseApiUrl}/user`, user);
  }

  postWithSocialLogin(user: User) {
    return this.http.post<User>(
      `${environment.baseApiUrl}/user/with-social-login`,
      user
    );
  }

  postForLogin(user: User) {
    return this.http.post<User>(`${environment.baseApiUrl}/user/login`, user);
  }

  postMissPassword(user: User) {
    return this.http.post<User>(
      `${environment.baseApiUrl}/user/miss-password`,
      user
    );
  }

  put(user: User) {
    return this.http.put<User>(`${environment.baseApiUrl}/user`, user);
  }

  putFull(user: User) {
    return this.http.put<User>(
      `${environment.baseApiUrl}/user/${
        this.sharedService.getTransaction().id
      }/update-full`,
      user
    );
  }

  getById(id: number) {
    return this.http.get<User>(`${environment.baseApiUrl}/user/${id}`);
  }

  getBySocialLoginAuthorizationCode(id: string) {
    return this.http.get<User>(
      `${environment.baseApiUrl}/user/${id}/social-login-authorization-code`
    );
  }

  get() {
    return this.http.get<User[]>(`${environment.baseApiUrl}/user`);
  }
}
