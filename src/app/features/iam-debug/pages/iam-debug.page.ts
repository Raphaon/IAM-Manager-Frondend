import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppPageHeaderComponent } from '../../../../app/shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../../app/shared/ui/app-loading-state.component';
import { safeJsonParse, prettyJson } from '../../../../app/shared/utils/json.util';
import { IamDebugApiService } from '../iam-debug-api.service';
import { DebugAccessResponse } from '../../../../app/core/models/iam-debug.model';
import { SnackbarService } from '../../../../app/core/services/snackbar.service';
import { getControlErrorMessage } from '../../../../app/shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { StatusChipComponent } from '../../../../app/shared/ui/status-chip.component';

@Component({
  selector: 'app-iam-debug-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    StatusChipComponent
  ],
  templateUrl: './iam-debug.page.html',
  styleUrl: './iam-debug.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IamDebugPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(IamDebugApiService);
  private readonly snackbar = inject(SnackbarService);

  protected readonly loading = signal(true);
  protected readonly submitting = signal(false);
  protected readonly jsonError = signal('');
  protected readonly response = signal<DebugAccessResponse | null>(null);

  protected readonly users = signal<Array<{ _id: string; email: string; systemRole: 'admin' | 'user' }>>([]);
  protected readonly nodes = signal<Array<{ _id: string; name: string; path: string }>>([]);

  protected readonly finalDecision = computed(() => {
    const result = this.response();
    if (!result) {
      return null;
    }

    if (typeof result.finalDecision === 'boolean') {
      return result.finalDecision;
    }

    if (typeof result.decision === 'string') {
      return result.decision.toLowerCase().includes('allow');
    }

    return null;
  });

  protected readonly form = this.fb.group({
    userId: this.fb.nonNullable.control('', [Validators.required]),
    systemRole: this.fb.nonNullable.control<'admin' | 'user'>('user', [Validators.required]),
    action: this.fb.nonNullable.control('read', [Validators.required]),
    resource: this.fb.nonNullable.control('invoice', [Validators.required]),
    nodeId: this.fb.control<string | null>(null),
    resourceDataText: this.fb.nonNullable.control('{}')
  });

  protected readonly selectedUser = computed(() => {
    const id = this.form.controls.userId.value;
    return this.users().find((item) => item._id === id) ?? null;
  });

  constructor() {
    this.api.getVm().subscribe({
      next: (vm) => {
        this.users.set(
          vm.users.map((user) => ({
            _id: user._id,
            email: user.email,
            systemRole: user.systemRole
          }))
        );
        this.nodes.set(
          vm.nodes.map((node) => ({
            _id: node._id,
            name: node.name,
            path: node.path
          }))
        );
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });

    this.form.controls.userId.valueChanges.subscribe((userId) => {
      const user = this.users().find((item) => item._id === userId);
      if (user) {
        this.form.controls.systemRole.setValue(user.systemRole);
      }
    });
  }

  protected getError(controlName: 'userId' | 'systemRole' | 'action' | 'resource'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const parsedResourceData = safeJsonParse<Record<string, unknown>>(raw.resourceDataText);

    if (parsedResourceData === null) {
      this.jsonError.set('Le JSON de resourceData est invalide.');
      return;
    }

    this.jsonError.set('');
    this.submitting.set(true);
    this.response.set(null);

    this.api.debugAccess({
      userId: raw.userId,
      systemRole: raw.systemRole,
      action: raw.action,
      resource: raw.resource,
      nodeId: raw.nodeId || undefined,
      resourceData: parsedResourceData
    }).subscribe({
      next: (result) => {
        this.response.set({
          ...result,
          raw: result
        });
        this.snackbar.success('Analyse IAM terminée.');
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }

  protected listFromUnknown(value: unknown): unknown[] {
    return Array.isArray(value) ? value : [];
  }

  protected prettyJson = prettyJson;
}