import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { MembershipsApiService } from '../memberships-api.service';
import { Membership } from '../../../core/models/membership.model';
import { Node } from '../../../core/models/node.model';
import { Role } from '../../../core/models/role.model';
import { User } from '../../../core/models/user.model';
import { MatCardModule } from '@angular/material/card';

interface MembershipDetailVm {
  membership: Membership;
  user?: User;
  node?: Node;
  role?: Role;
}

@Component({
  selector: 'app-membership-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule
  ],
  templateUrl: './membership-detail.page.html',
  styleUrl: './membership-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MembershipDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(MembershipsApiService);

  protected readonly loading = signal(true);
  protected readonly vm = signal<MembershipDetailVm | null>(null);

  constructor() {
    this.route.paramMap
      .pipe(switchMap((params) => this.api.getDetailVm(params.get('id') ?? '')))
      .subscribe({
        next: (result) => {
          const membership = result.membership;
          const userId = typeof membership.userId === 'string' ? membership.userId : membership.userId._id;
          const nodeId = typeof membership.nodeId === 'string' ? membership.nodeId : membership.nodeId._id;
          const roleId = typeof membership.roleId === 'string' ? membership.roleId : membership.roleId._id;

          this.vm.set({
            membership,
            user: result.users.find((item) => item._id === userId),
            node: result.nodes.find((item) => item._id === nodeId),
            role: result.roles.find((item) => item._id === roleId)
          });
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }
}