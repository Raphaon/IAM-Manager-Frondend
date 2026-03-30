import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { MembershipsApiService } from '../memberships-api.service';
import { Membership } from '../../../core/models/membership.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-memberships-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './memberships-list.page.html',
  styleUrl: './memberships-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MembershipsListPageComponent {
  private readonly api = inject(MembershipsApiService);

  protected readonly loading = signal(true);
  protected readonly memberships = signal<Membership[]>([]);
  protected readonly displayedColumns = ['user', 'node', 'role', 'status', 'inherits', 'createdAt', 'actions'];
  protected readonly hasData = computed(() => this.memberships().length > 0);

  constructor() {
    this.api.getMemberships().subscribe({
      next: (memberships) => {
        this.memberships.set(memberships);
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

  protected nodeLabel(value: unknown): string {
    if (!value) return '—';
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null && 'name' in value) {
      return String((value as { name?: unknown }).name ?? '—');
    }
    return '—';
  }

  protected roleLabel(value: unknown): string {
    if (!value) return '—';
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null && 'name' in value) {
      return String((value as { name?: unknown }).name ?? '—');
    }
    return '—';
  }
}