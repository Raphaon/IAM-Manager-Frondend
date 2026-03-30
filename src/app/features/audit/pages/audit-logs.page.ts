import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { AuditApiService } from '../audit-api.service';
import { AuditLog } from '../../../core/models/audit-log.model';
import { PaginationMeta } from '../../../core/models/common.model';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-audit-logs-page',
  standalone: true,
  imports: [
    CommonModule,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule
  ],
  templateUrl: './audit-logs.page.html',
  styleUrl: './audit-logs.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuditLogsPageComponent {
  private readonly api = inject(AuditApiService);

  protected readonly loading = signal(true);
  protected readonly items = signal<AuditLog[]>([]);
  protected readonly meta = signal<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  protected readonly displayedColumns = ['user', 'action', 'resource', 'result', 'createdAt'];

  constructor() {
    this.loadPage(1, 10);
  }

  protected onPageChange(event: PageEvent): void {
    this.loadPage(event.pageIndex + 1, event.pageSize);
  }

  protected loadPage(page: number, limit: number): void {
    this.loading.set(true);

    this.api.getAuditLogs(page, limit).subscribe({
      next: (response) => {
        this.items.set(response.items);
        this.meta.set(response.meta);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected userLabel(value: unknown): string {
    if (!value) return '—';
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null && 'email' in value) {
      return String((value as { email?: unknown }).email ?? '—');
    }
    return '—';
  }
}