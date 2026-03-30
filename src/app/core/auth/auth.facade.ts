import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, map, of, tap, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { SessionStorageService } from './session-storage.service';
import { SnackbarService } from '../services/snackbar.service';
import {
  AuthResponse,
  AuthUser,
  LoginRequest,
  MeUser,
  RegisterRequest
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthFacade {
  private readonly authService = inject(AuthService);
  private readonly sessionStorage = inject(SessionStorageService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  private readonly currentUserSignal = signal<AuthUser | null>(this.sessionStorage.getUser());
  private readonly loadingSignal = signal<boolean>(false);

  readonly currentUser = computed(() => this.currentUserSignal());
  readonly isAuthenticated = computed(
    () => !!this.currentUserSignal() && !!this.sessionStorage.getAccessToken()
  );
  readonly isAdmin = computed(() => this.currentUserSignal()?.systemRole === 'admin');
  readonly isLoading = computed(() => this.loadingSignal());

  login(payload: LoginRequest) {
    this.loadingSignal.set(true);

    return this.authService.login(payload).pipe(
      tap((response) => {
        this.persistAuthResponse(response);
        this.snackbar.success('Connexion réussie.');
      }),
      finalize(() => this.loadingSignal.set(false))
    );
  }

  register(payload: RegisterRequest) {
    this.loadingSignal.set(true);

    return this.authService.register(payload).pipe(
      tap((response) => {
        this.persistAuthResponse(response);
        this.snackbar.success('Compte créé avec succès.');
      }),
      finalize(() => this.loadingSignal.set(false))
    );
  }

  hydrateFromStorage(): void {
    this.currentUserSignal.set(this.sessionStorage.getUser());
  }

  fetchMe() {
    return this.authService.me().pipe(
      map((response) => this.normalizeMeUser(response.user)),
      tap((user) => {
        const current = this.currentUserSignal();
        const merged: AuthUser = {
          id: user.id,
          email: user.email,
          systemRole: user.systemRole,
          firstName: current?.firstName,
          lastName: current?.lastName,
          isActive: current?.isActive ?? true,
          isVerified: current?.isVerified ?? false
        };
        this.currentUserSignal.set(merged);
        this.sessionStorage.setUser(merged);
      }),
      catchError((error) => throwError(() => error))
    );
  }

  logout(redirectToLogin = true): void {
    const refreshToken = this.sessionStorage.getRefreshToken();

    if (!refreshToken) {
      this.clearSessionAndNavigate(redirectToLogin);
      return;
    }

    this.authService.logout({ refreshToken }).pipe(
      catchError(() => of(null)),
      tap(() => this.clearSessionAndNavigate(redirectToLogin))
    ).subscribe();
  }

  clearSessionAndNavigate(redirectToLogin = true): void {
    this.sessionStorage.clear();
    this.currentUserSignal.set(null);

    if (redirectToLogin) {
      this.router.navigate(['/login']);
    }
  }

  updateTokens(accessToken: string, refreshToken: string): void {
    this.sessionStorage.setAccessToken(accessToken);
    this.sessionStorage.setRefreshToken(refreshToken);
  }

  getAccessToken(): string | null {
    return this.sessionStorage.getAccessToken();
  }

  getRefreshToken(): string | null {
    return this.sessionStorage.getRefreshToken();
  }

  private persistAuthResponse(response: AuthResponse): void {
    this.sessionStorage.setSession({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      user: response.user
    });
    this.currentUserSignal.set(response.user);
  }

  private normalizeMeUser(user: MeUser): { id: string; email: string; systemRole: 'admin' | 'user' } {
    return {
      id: user.userId,
      email: user.email,
      systemRole: user.systemRole
    };
  }
}