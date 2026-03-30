import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/admin.guard';

export const NODES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/nodes-list.page').then((m) => m.NodesListPageComponent)
  },
  {
    path: 'tree',
    loadComponent: () => import('./pages/nodes-tree.page').then((m) => m.NodesTreePageComponent)
  },
  {
    path: 'new',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/node-create.page').then((m) => m.NodeCreatePageComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/node-detail.page').then((m) => m.NodeDetailPageComponent)
  }
];