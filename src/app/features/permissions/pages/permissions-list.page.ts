import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { PermissionsApiService } from '../permissions-api.service';
import { Permission } from '../../../core/models/permission.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-permissions-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    MatCardModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './permissions-list.page.html',
  styleUrl: './permissions-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PermissionsListPageComponent {
  private readonly api = inject(PermissionsApiService);

  protected readonly loading = signal(true);
  protected readonly permissions = signal<Permission[]>([]);
  protected readonly displayedColumns = ['key', 'resource', 'action', 'description', 'createdAt'];
  protected readonly hasData = computed(() => this.permissions().length > 0);

  constructor() {
    this.api.getPermissions().subscribe({
      next: (permissions) => {
        this.permissions.set(permissions);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected resourceLabel(resourceId: Permission['resourceId']): string {
    if (typeof resourceId === 'string') {
      return resourceId;
    }
    return resourceId?.name ?? '—';
  }
}