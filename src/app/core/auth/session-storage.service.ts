import { Injectable } from '@angular/core';
import { AuthUser, SessionState } from '../models/auth.model';

const ACCESS_TOKEN_KEY = 'iam.accessToken';
const REFRESH_TOKEN_KEY = 'iam.refreshToken';
const USER_KEY = 'iam.user';

@Injectable({
  providedIn: 'root'
})
export class SessionStorageService {
  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  setAccessToken(token: string): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  }

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      this.clear();
      return null;
    }
  }

  setUser(user: AuthUser): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  setSession(session: { accessToken: string; refreshToken: string; user: AuthUser }): void {
    this.setAccessToken(session.accessToken);
    this.setRefreshToken(session.refreshToken);
    this.setUser(session.user);
  }

  getState(): SessionState {
    return {
      accessToken: this.getAccessToken(),
      refreshToken: this.getRefreshToken(),
      user: this.getUser()
    };
  }

  clear(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}