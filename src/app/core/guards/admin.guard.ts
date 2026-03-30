import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlSegment } from '@angular/router';
import { AuthFacade } from '../auth/auth.facade';

export const adminGuard: CanMatchFn = (_route, _segments: UrlSegment[]) => {
  const authFacade = inject(AuthFacade);
  const router = inject(Router);

  if (authFacade.isAuthenticated() && authFacade.isAdmin()) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};