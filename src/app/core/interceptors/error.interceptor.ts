import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { SnackbarService } from '../services/snackbar.service';

function mapErrorMessage(error: HttpErrorResponse): string {
  const backendMessage =
    typeof error.error?.message === 'string'
      ? error.error.message
      : typeof error.error?.error === 'string'
        ? error.error.error
        : null;

  if (backendMessage) {
    return backendMessage;
  }

  switch (error.status) {
    case 0:
      return 'Impossible de contacter l’API.';
    case 400:
      return 'Requête invalide.';
    case 401:
      return 'Session expirée ou authentification requise.';
    case 403:
      return 'Accès refusé.';
    case 404:
      return 'Ressource introuvable.';
    case 409:
      return 'Conflit détecté.';
    default:
      return 'Une erreur inattendue est survenue.';
  }
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackbar = inject(SnackbarService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status !== 401) {
        const message = mapErrorMessage(error);
        snackbar.error(message);
        console.error('API error', {
          url: req.url,
          status: error.status,
          body: error.error
        });
      }

      return throwError(() => error);
    })
  );
};