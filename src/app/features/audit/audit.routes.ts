import { Routes } from '@angular/router';

export const AUDIT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/audit-logs.page').then((m) => m.AuditLogsPageComponent)
  }
];