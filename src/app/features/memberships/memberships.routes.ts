import { Routes } from '@angular/router';

export const MEMBERSHIPS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/memberships-list.page').then((m) => m.MembershipsListPageComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/membership-create.page').then((m) => m.MembershipCreatePageComponent)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/membership-detail.page').then((m) => m.MembershipDetailPageComponent)
  }
];