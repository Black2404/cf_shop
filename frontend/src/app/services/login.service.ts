import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { login } from '../models/cf_shop.model';
import { loginResponse } from '../models/cf_shop.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private http = inject(HttpClient);
  private apiUrl = 'https://cf-shop-zczw.onrender.com';
  
  login(loginData: login): Observable<loginResponse> {
    return this.http.post<loginResponse>(`${this.apiUrl}/auth/login`, loginData);
  }
}

