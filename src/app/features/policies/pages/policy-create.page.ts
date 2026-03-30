import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { PoliciesApiService } from '../policies-api.service';
import { PolicyEffect, PolicyScope } from '../../../core/models/policy.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { safeJsonParse } from '../../../shared/utils/json.util';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-policy-create-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    MatSlideToggleModule
  ],
  templateUrl: './policy-create.page.html',
  styleUrl: './policy-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PolicyCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(PoliciesApiService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly submitting = signal(false);
  protected readonly jsonError = signal('');

  protected readonly effects: PolicyEffect[] = ['allow', 'deny'];
  protected readonly scopes: PolicyScope[] = ['global', 'node', 'descendants', 'self'];

  protected readonly roles = signal<Array<{ _id: string; name: string }>>([]);
  protected readonly users = signal<Array<{ _id: string; email: string }>>([]);
  protected readonly nodes = signal<Array<{ _id: string; name: string; path: string }>>([]);

  protected readonly form = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(150)]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(500)]),
    effect: this.fb.nonNullable.control<PolicyEffect>('allow', [Validators.required]),
    resource: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(120)]),
    action: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(120)]),
    scope: this.fb.nonNullable.control<PolicyScope>('global', [Validators.required]),
    roleIds: this.fb.nonNullable.control<string[]>([]),
    userIds: this.fb.nonNullable.control<string[]>([]),
    nodeIds: this.fb.nonNullable.control<string[]>([]),
    conditionsText: this.fb.nonNullable.control('{}', [Validators.required]),
    isActive: this.fb.nonNullable.control(true),
    priority: this.fb.nonNullable.control(0, [Validators.required, Validators.min(0)])
  });

  constructor() {
    this.api.getCreateVm().subscribe({
      next: (vm) => {
        this.roles.set(vm.roles.map((item) => ({ _id: item._id, name: item.name })));
        this.users.set(vm.users.map((item) => ({ _id: item._id, email: item.email })));
        this.nodes.set(vm.nodes.map((item) => ({ _id: item._id, name: item.name, path: item.path })));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected getError(
    controlName:
      | 'name'
      | 'description'
      | 'effect'
      | 'resource'
      | 'action'
      | 'scope'
      | 'priority'
      | 'conditionsText'
  ): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const parsedConditions = safeJsonParse<Record<string, unknown>>(raw.conditionsText);

    if (!parsedConditions) {
      this.jsonError.set('Le JSON des conditions est invalide.');
      return;
    }

    this.jsonError.set('');
    this.submitting.set(true);

    this.api.createPolicy({
      name: raw.name,
      description: raw.description || undefined,
      effect: raw.effect,
      resource: raw.resource,
      action: raw.action,
      scope: raw.scope,
      appliesTo: {
        roleIds: raw.roleIds.length ? raw.roleIds : undefined,
        userIds: raw.userIds.length ? raw.userIds : undefined,
        nodeIds: raw.nodeIds.length ? raw.nodeIds : undefined
      },
      conditions: parsedConditions,
      isActive: raw.isActive,
      priority: raw.priority
    }).subscribe({
      next: (policy) => {
        this.snackbar.success('Policy créée avec succès.');
        this.router.navigate(['/policies', policy._id]);
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }
}