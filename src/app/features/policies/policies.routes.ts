import { Routes } from '@angular/router';

export const POLICIES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/policies-list.page').then((m) => m.PoliciesListPageComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/policy-create.page').then((m) => m.PolicyCreatePageComponent)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/policy-detail.page').then((m) => m.PolicyDetailPageComponent)
  }
];