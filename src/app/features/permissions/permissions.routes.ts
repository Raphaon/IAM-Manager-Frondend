import { Routes } from '@angular/router';

export const PERMISSIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/permissions-list.page').then((m) => m.PermissionsListPageComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/permission-create.page').then((m) => m.PermissionCreatePageComponent)
  }
];