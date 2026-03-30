import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { RolesApiService } from '../roles-api.service';
import { Permission } from '../../../core/models/permission.model';
import { Role } from '../../../core/models/role.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';

interface RoleDetailVm {
  role: Role | null;
  assignedPermissions: Permission[];
  allPermissions: Permission[];
}

@Component({
  selector: 'app-role-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    StatusChipComponent
  ],
  templateUrl: './role-detail.page.html',
  styleUrl: './role-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoleDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(RolesApiService);
  private readonly snackbar = inject(SnackbarService);

  protected readonly loading = signal(true);
  protected readonly vm = signal<RoleDetailVm | null>(null);
  protected readonly selectedPermissionId = signal<string | null>(null);
  protected readonly displayedColumns = ['key', 'resource', 'action', 'description'];

  protected readonly availablePermissions = computed(() => {
    const state = this.vm();
    if (!state) {
      return [];
    }

    const assignedIds = new Set(state.assignedPermissions.map((item) => item._id));
    return state.allPermissions.filter((item) => !assignedIds.has(item._id));
  });

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const roleId = params.get('id') ?? '';
          return this.api.getRoleDetailVm(roleId);
        })
      )
      .subscribe({
        next: (result) => {
          const roleId = this.route.snapshot.paramMap.get('id') ?? '';
          const role = result.roles.find((item) => item._id === roleId) ?? null;

          this.vm.set({
            role,
            assignedPermissions: result.rolePermissions,
            allPermissions: result.allPermissions
          });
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

  protected assignPermission(): void {
    const vm = this.vm();
    const permissionId = this.selectedPermissionId();
    if (!vm?.role || !permissionId) {
      return;
    }

    this.api.assignPermission(vm.role._id, permissionId).subscribe({
      next: () => {
        this.snackbar.success('Permission assignée au rôle.');
        this.reload(vm.role!._id);
      }
    });
  }

  private reload(roleId: string): void {
    this.loading.set(true);
    this.api.getRoleDetailVm(roleId).subscribe({
      next: (result) => {
        const role = result.roles.find((item) => item._id === roleId) ?? null;
        this.vm.set({
          role,
          assignedPermissions: result.rolePermissions,
          allPermissions: result.allPermissions
        });
        this.selectedPermissionId.set(null);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}