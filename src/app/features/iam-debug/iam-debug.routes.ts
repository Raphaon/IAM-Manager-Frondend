import { Routes } from '@angular/router';

export const IAM_DEBUG_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/iam-debug.page').then((m) => m.IamDebugPageComponent)
  }
];