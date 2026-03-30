import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { PermissionsApiService } from '../permissions-api.service';
import { Resource, ResourceAction } from '../../../core/models/resource.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-permission-create-page',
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
    MatInputModule
  ],
  templateUrl: './permission-create.page.html',
  styleUrl: './permission-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PermissionCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(PermissionsApiService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly submitting = signal(false);
  protected readonly resources = signal<Resource[]>([]);

  protected readonly resourceActions = computed<ResourceAction[]>(() => {
    const resource = this.resources().find((item) => item._id === this.form.controls.resourceId.value);
    return resource?.allowedActions ?? [];
  });

  protected readonly form = this.fb.group({
    resourceId: this.fb.nonNullable.control('', [Validators.required]),
    action: this.fb.nonNullable.control<ResourceAction | ''>('', [Validators.required]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(500)])
  });

  constructor() {
    this.api.getResources().subscribe({
      next: (resources) => {
        this.resources.set(resources);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });

    this.form.controls.resourceId.valueChanges.subscribe(() => {
      this.form.controls.action.setValue('');
    });
  }

  protected getError(controlName: 'resourceId' | 'action' | 'description'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    this.submitting.set(true);

    this.api.createPermission({
      resourceId: raw.resourceId,
      action: raw.action as ResourceAction,
      description: raw.description || undefined
    }).subscribe({
      next: () => {
        this.snackbar.success('Permission créée avec succès.');
        this.router.navigate(['/permissions']);
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }
}