import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../constants/api-endpoints';
import { ApiUrlService } from '../services/api-url.service';
import {
  AuthResponse,
  LoginRequest,
  LogoutRequest,
  MeResponse,
  RefreshRequest,
  RegisterRequest
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      this.apiUrl.build(API_ENDPOINTS.auth.register),
      payload
    );
  }

  login(payload: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      this.apiUrl.build(API_ENDPOINTS.auth.login),
      payload
    );
  }

  refresh(payload: RefreshRequest): Observable<{ accessToken: string; refreshToken: string }> {
    return this.http.post<{ accessToken: string; refreshToken: string }>(
      this.apiUrl.build(API_ENDPOINTS.auth.refresh),
      payload
    );
  }

  logout(payload: LogoutRequest): Observable<unknown> {
    return this.http.post(this.apiUrl.build(API_ENDPOINTS.auth.logout), payload);
  }

  me(): Observable<MeResponse> {
    return this.http.get<MeResponse>(this.apiUrl.build(API_ENDPOINTS.auth.me));
  }
}