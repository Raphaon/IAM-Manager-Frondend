import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { ResourcesApiService } from '../resources-api.service';
import { ResourceAction } from '../../../core/models/resource.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-resource-create-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppPageHeaderComponent,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './resource-create.page.html',
  styleUrl: './resource-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResourceCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ResourcesApiService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  protected readonly submitting = signal(false);
  protected readonly fieldInput = signal('');

  protected readonly actions: ResourceAction[] = ['create', 'read', 'update', 'delete', 'approve'];

  protected readonly form = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(120)]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(500)]),
    allowedActions: this.fb.nonNullable.control<ResourceAction[]>([], [Validators.required]),
    allowedFields: this.fb.nonNullable.control<string[]>([])
  });

  protected getError(controlName: 'name' | 'description' | 'allowedActions'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected addField(rawValue: string): void {
    const value = rawValue.trim();
    if (!value) {
      return;
    }

    const current = this.form.controls.allowedFields.value;
    if (!current.includes(value)) {
      this.form.controls.allowedFields.setValue([...current, value]);
    }
    this.fieldInput.set('');
  }

  protected removeField(field: string): void {
    this.form.controls.allowedFields.setValue(
      this.form.controls.allowedFields.value.filter((item) => item !== field)
    );
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    const raw = this.form.getRawValue();

    this.api.createResource({
      name: raw.name,
      description: raw.description || undefined,
      allowedActions: raw.allowedActions,
      allowedFields: raw.allowedFields
    }).subscribe({
      next: () => {
        this.snackbar.success('Ressource créée avec succès.');
        this.router.navigate(['/resources']);
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }
}