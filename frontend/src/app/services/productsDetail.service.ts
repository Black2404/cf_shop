import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { productDetailResponse } from '../models/cf_shop.model';

@Injectable({
  providedIn: 'root'})

export class productsDetail {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private apiUrl = 'https://cf-shop-zczw.onrender.com/products';

  getProductId(id: string): Observable<productDetailResponse> {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }
    return this.http.get<productDetailResponse>(`${this.apiUrl}/${id}`, { headers });
  }
}