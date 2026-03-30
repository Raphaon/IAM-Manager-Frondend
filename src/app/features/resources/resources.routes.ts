import { Routes } from '@angular/router';

export const RESOURCES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/resources-list.page').then((m) => m.ResourcesListPageComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/resource-create.page').then((m) => m.ResourceCreatePageComponent)
  }
];