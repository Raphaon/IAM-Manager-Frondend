import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppPageHeaderComponent } from '../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../shared/ui/status-chip.component';
import { DashboardApiService } from './dashboard-api.service';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatTableModule } from '@angular/material/table';

interface DashboardVm {
  stats: Array<{ label: string; value: number }>;
  latestAudits: Array<{
    action: string;
    resource: string;
    result: 'success' | 'denied' | 'error';
    createdAt: string;
  }>;
}

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatGridListModule,
    MatTableModule
  ],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardPageComponent {
  private readonly api = inject(DashboardApiService);

  protected readonly loading = signal(true);
  protected readonly vm = signal<DashboardVm | null>(null);

  protected readonly displayedColumns = ['action', 'resource', 'result', 'createdAt'];

  constructor() {
    this.api.getSummary().subscribe({
      next: (data) => {
        this.vm.set({
          stats: [
            { label: 'Users', value: data.users.length },
            { label: 'Nodes', value: data.nodes.length },
            { label: 'Roles', value: data.roles.length },
            { label: 'Resources', value: data.resources.length },
            { label: 'Permissions', value: data.permissions.length },
            { label: 'Memberships', value: data.memberships.length },
            { label: 'Policies', value: data.policies.length }
          ],
          latestAudits: data.latestAudits.items.map((item) => ({
            action: item.action,
            resource: item.resource,
            result: item.result,
            createdAt: item.createdAt
          }))
        });
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}