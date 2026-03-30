import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/users-list.page').then((m) => m.UsersListPageComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/user-detail.page').then((m) => m.UserDetailPageComponent)
  }
];