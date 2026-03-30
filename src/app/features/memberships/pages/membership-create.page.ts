import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { MembershipsApiService } from '../memberships-api.service';
import { MembershipStatus } from '../../../core/models/membership.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-membership-create-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './membership-create.page.html',
  styleUrl: './membership-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MembershipCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(MembershipsApiService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly submitting = signal(false);

  protected readonly users = signal<Array<{ _id: string; email: string }>>([]);
  protected readonly nodes = signal<Array<{ _id: string; name: string; path: string }>>([]);
  protected readonly roles = signal<Array<{ _id: string; name: string }>>([]);

  protected readonly statuses: MembershipStatus[] = ['active', 'inactive'];

  protected readonly form = this.fb.group({
    userId: this.fb.nonNullable.control('', [Validators.required]),
    nodeId: this.fb.nonNullable.control('', [Validators.required]),
    roleId: this.fb.nonNullable.control('', [Validators.required]),
    status: this.fb.nonNullable.control<MembershipStatus>('active', [Validators.required]),
    inheritsToDescendants: this.fb.nonNullable.control(false)
  });

  constructor() {
    this.api.getCreateVm().subscribe({
      next: (vm) => {
        this.users.set(vm.users.map((u) => ({ _id: u._id, email: u.email })));
        this.nodes.set(vm.nodes.map((n) => ({ _id: n._id, name: n.name, path: n.path })));
        this.roles.set(vm.roles.map((r) => ({ _id: r._id, name: r.name })));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected getError(controlName: 'userId' | 'nodeId' | 'roleId' | 'status'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    this.api.createMembership(this.form.getRawValue()).subscribe({
      next: (membership) => {
        this.snackbar.success('Membership créé avec succès.');
        this.router.navigate(['/memberships', membership._id]);
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }
}