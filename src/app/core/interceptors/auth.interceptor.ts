import {
  HttpErrorResponse,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest
} from '@angular/common/http';
import { inject } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError
} from 'rxjs';
import { AuthFacade } from '../auth/auth.facade';
import { AuthService } from '../auth/auth.service';
import { ApiUrlService } from '../services/api-url.service';
import { API_ENDPOINTS } from '../constants/api-endpoints';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

function shouldSkipAuth(req: HttpRequest<unknown>, apiUrl: ApiUrlService): boolean {
  const url = req.url;
  const refreshUrl = apiUrl.build(API_ENDPOINTS.auth.refresh);
  const loginUrl = apiUrl.build(API_ENDPOINTS.auth.login);
  const registerUrl = apiUrl.build(API_ENDPOINTS.auth.register);

  return url === refreshUrl || url === loginUrl || url === registerUrl;
}

function addBearerToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
}

export const authInterceptor: HttpInterceptorFn = (req, next: HttpHandlerFn) => {
  const authFacade = inject(AuthFacade);
  const authService = inject(AuthService);
  const apiUrl = inject(ApiUrlService);

  let authReq = req;
  const accessToken = authFacade.getAccessToken();

  if (accessToken && !shouldSkipAuth(req, apiUrl)) {
    authReq = addBearerToken(req, accessToken);
  }

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }

      if (error.status !== 401 || shouldSkipAuth(req, apiUrl)) {
        return throwError(() => error);
      }

      const refreshToken = authFacade.getRefreshToken();
      if (!refreshToken) {
        authFacade.clearSessionAndNavigate(true);
        return throwError(() => error);
      }

      if (isRefreshing) {
        return refreshTokenSubject.pipe(
          filter((token): token is string => !!token),
          take(1),
          switchMap((token) => next(addBearerToken(req, token)))
        );
      }

      isRefreshing = true;
      refreshTokenSubject.next(null);

      return authService.refresh({ refreshToken }).pipe(
        switchMap((tokens) => {
          authFacade.updateTokens(tokens.accessToken, tokens.refreshToken);
          refreshTokenSubject.next(tokens.accessToken);
          return next(addBearerToken(req, tokens.accessToken));
        }),
        catchError((refreshError) => {
          authFacade.clearSessionAndNavigate(true);
          return throwError(() => refreshError);
        }),
        finalize(() => {
          isRefreshing = false;
        })
      );
    })
  );
};