import { Routes } from '@angular/router';
import { guestGuard } from './core/guards/guest.guard';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const appRoutes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES)
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./core/layout/authenticated-layout.component').then(
        (m) => m.AuthenticatedLayoutComponent
      ),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES)
      },
      {
        path: 'users',
        canMatch: [adminGuard],
        loadChildren: () => import('./features/users/users.routes').then((m) => m.USERS_ROUTES)
      },
      {
        path: 'nodes',
        loadChildren: () => import('./features/nodes/nodes.routes').then((m) => m.NODES_ROUTES)
      },
      {
        path: 'roles',
        canMatch: [adminGuard],
        loadChildren: () => import('./features/roles/roles.routes').then((m) => m.ROLES_ROUTES)
      },
      {
        path: 'resources',
        canMatch: [adminGuard],
        loadChildren: () =>
          import('./features/resources/resources.routes').then((m) => m.RESOURCES_ROUTES)
      },
      {
        path: 'permissions',
        canMatch: [adminGuard],
        loadChildren: () =>
          import('./features/permissions/permissions.routes').then((m) => m.PERMISSIONS_ROUTES)
      },
      {
        path: 'memberships',
        canMatch: [adminGuard],
        loadChildren: () =>
          import('./features/memberships/memberships.routes').then((m) => m.MEMBERSHIPS_ROUTES)
      },
      {
        path: 'policies',
        canMatch: [adminGuard],
        loadChildren: () => import('./features/policies/policies.routes').then((m) => m.POLICIES_ROUTES)
      },
      {
        path: 'audit',
        canMatch: [adminGuard],
        loadChildren: () => import('./features/audit/audit.routes').then((m) => m.AUDIT_ROUTES)
      },
      {
        path: 'iam-debug',
        canMatch: [adminGuard],
        loadChildren: () =>
          import('./features/iam-debug/iam-debug.routes').then((m) => m.IAM_DEBUG_ROUTES)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];