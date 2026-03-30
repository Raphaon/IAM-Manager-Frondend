import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { PoliciesApiService } from '../policies-api.service';
import { Policy } from '../../../core/models/policy.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-policies-list-page',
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
  templateUrl: './policies-list.page.html',
  styleUrl: './policies-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PoliciesListPageComponent {
  private readonly api = inject(PoliciesApiService);

  protected readonly loading = signal(true);
  protected readonly policies = signal<Policy[]>([]);
  protected readonly displayedColumns = ['name', 'effect', 'resource', 'action', 'scope', 'priority', 'isActive', 'actions'];
  protected readonly hasData = computed(() => this.policies().length > 0);

  constructor() {
    this.api.getPolicies().subscribe({
      next: (policies) => {
        this.policies.set(policies);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}