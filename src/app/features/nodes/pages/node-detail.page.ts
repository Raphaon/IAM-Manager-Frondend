import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { NodesApiService } from '../nodes-api.service';
import { Membership } from '../../../core/models/membership.model';
import { Node } from '../../../core/models/node.model';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { prettyJson } from '../../../shared/utils/json.util';

interface NodeDetailVm {
  node: Node;
  memberships: Membership[];
}

@Component({
  selector: 'app-node-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatTableModule
  ],
  templateUrl: './node-detail.page.html',
  styleUrl: './node-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NodeDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(NodesApiService);

  protected readonly loading = signal(true);
  protected readonly vm = signal<NodeDetailVm | null>(null);
  protected readonly displayedColumns = ['user', 'role', 'status', 'inherits'];

  constructor() {
    this.route.paramMap
      .pipe(switchMap((params) => this.api.getNodeDetailWithMemberships(params.get('id') ?? '')))
      .subscribe({
        next: (result) => {
          this.vm.set(result);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  protected prettyJson = prettyJson;

  protected userLabel(value: unknown): string {
    if (!value) return '—';
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null && 'email' in value) {
      return String((value as { email?: unknown }).email ?? '—');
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