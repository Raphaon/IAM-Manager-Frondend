import { Routes } from '@angular/router';

export const ROLES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/roles-list.page').then((m) => m.RolesListPageComponent)
  },
  {
    path: 'new',
    loadComponent: () => import('./pages/role-create.page').then((m) => m.RoleCreatePageComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/role-detail.page').then((m) => m.RoleDetailPageComponent)
  }
];