import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthFacade } from '../../../core/auth/auth.facade';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './register.page.html',
  styleUrl: './register.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);

  protected readonly hidePassword = signal(true);
  protected readonly hideConfirmPassword = signal(true);
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.group(
    {
      firstName: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(100)]),
      lastName: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(100)]),
      email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
      password: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(6)])
    },
    { validators: passwordMatchValidator }
  );

  protected getError(controlName: 'firstName' | 'lastName' | 'email' | 'password' | 'confirmPassword'): string {
    const control = this.form.get(controlName);
    if (controlName === 'confirmPassword' && this.form.errors?.['passwordMismatch'] && control?.touched) {
      return 'Les mots de passe ne correspondent pas.';
    }
    return getControlErrorMessage(control);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { confirmPassword: _ignored, ...payload } = this.form.getRawValue();

    this.submitting.set(true);

    this.authFacade.register(payload)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => this.router.navigate(['/dashboard'])
      });
  }
}