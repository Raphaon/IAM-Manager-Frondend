import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { RolesApiService } from '../roles-api.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-role-create-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppPageHeaderComponent,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './role-create.page.html',
  styleUrl: './role-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoleCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(RolesApiService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);

  protected readonly submitting = signal(false);

  protected readonly form = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(120)]),
    description: this.fb.nonNullable.control('', [Validators.maxLength(500)])
  });

  protected getError(controlName: 'name' | 'description'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    const raw = this.form.getRawValue();

    this.api.createRole({
      name: raw.name,
      description: raw.description || undefined
    }).subscribe({
      next: (role) => {
        this.snackbar.success('Rôle créé avec succès.');
        this.router.navigate(['/roles', role._id]);
      },
      error: () => this.submitting.set(false),
      complete: () => this.submitting.set(false)
    });
  }
}