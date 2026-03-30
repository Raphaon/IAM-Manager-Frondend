import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from '@core/models/api-error.model';

export function normalizeApiError(error: unknown): ApiError {
  if (!(error instanceof HttpErrorResponse)) {
    return {
      status: 0,
      message: 'Erreur inconnue.'
    };
  }

  const backendMessage =
    typeof error.error?.message === 'string'
      ? error.error.message
      : typeof error.error?.error === 'string'
        ? error.error.error
        : null;

  return {
    status: error.status,
    message: backendMessage ?? defaultErrorMessage(error.status),
    details: error.error,
    validationErrors:
      typeof error.error?.errors === 'object' && error.error?.errors !== null
        ? (error.error.errors as Record<string, string[]>)
        : undefined
  };
}

function defaultErrorMessage(status: number): string {
  switch (status) {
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