import { inject } from '@angular/core';
import { firstValueFrom, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthFacade } from './auth.facade';

export function initializeAuth(): () => Promise<void> {
  return async () => {
    const authFacade = inject(AuthFacade);

    authFacade.hydrateFromStorage();

    if (!authFacade.isAuthenticated()) {
      return;
    }

    try {
      await firstValueFrom(
        authFacade.fetchMe().pipe(
          catchError(() => {
            authFacade.clearSessionAndNavigate(false);
            return of(null);
          })
        )
      );
    } catch {
      authFacade.clearSessionAndNavigate(false);
    }
  };
}