import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { PoliciesApiService } from '../policies-api.service';
import { Policy } from '../../../core/models/policy.model';
import { MatCardModule } from '@angular/material/card';
import { prettyJson } from '../../../shared/utils/json.util';

@Component({
  selector: 'app-policy-detail-page',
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
  templateUrl: './policy-detail.page.html',
  styleUrl: './policy-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PolicyDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(PoliciesApiService);

  protected readonly loading = signal(true);
  protected readonly policy = signal<Policy | null>(null);
  protected readonly prettyJson = prettyJson;

  constructor() {
    this.route.paramMap
      .pipe(switchMap((params) => this.api.getPolicy(params.get('id') ?? '')))
      .subscribe({
        next: (policy) => {
          this.policy.set(policy);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }
}