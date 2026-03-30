import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { RolesApiService } from '../roles-api.service';
import { Role } from '../../../core/models/role.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';

@Component({
  selector: 'app-roles-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    StatusChipComponent
  ],
  templateUrl: './roles-list.page.html',
  styleUrl: './roles-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RolesListPageComponent {
  private readonly api = inject(RolesApiService);

  protected readonly loading = signal(true);
  protected readonly roles = signal<Role[]>([]);
  protected readonly displayedColumns = ['name', 'description', 'isSystem', 'permissionsCount', 'createdAt', 'actions'];
  protected readonly hasData = computed(() => this.roles().length > 0);

  constructor() {
    this.api.getRoles().subscribe({
      next: (roles) => {
        this.roles.set(roles);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected permissionCount(role: Role): number {
    return Array.isArray(role.permissionIds) ? role.permissionIds.length : 0;
  }
}