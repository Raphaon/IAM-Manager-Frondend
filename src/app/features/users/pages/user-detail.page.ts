import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { UsersApiService } from '../users-api.service';
import { Membership } from '../../../core/models/membership.model';
import { User } from '../../../core/models/user.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

interface UserDetailVm {
  user: User;
  memberships: Membership[];
}

@Component({
  selector: 'app-user-detail-page',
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
  templateUrl: './user-detail.page.html',
  styleUrl: './user-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(UsersApiService);

  protected readonly loading = signal(true);
  protected readonly vm = signal<UserDetailVm | null>(null);
  protected readonly displayedColumns = ['node', 'role', 'status', 'inherits'];

  constructor() {
    this.route.paramMap
      .pipe(switchMap((params) => this.api.getUserDetailWithMemberships(params.get('id') ?? '')))
      .subscribe({
        next: (result) => {
          this.vm.set(result);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });
  }

  protected userLabel(value: string | User | null | undefined): string {
    if (!value) return '—';
    return typeof value === 'string' ? value : value.email;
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