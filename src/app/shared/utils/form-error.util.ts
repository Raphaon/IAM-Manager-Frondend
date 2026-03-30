import { AbstractControl, ValidationErrors } from '@angular/forms';

export function getControlErrorMessage(control: AbstractControl | null): string {
  if (!control || !control.errors || !control.touched) {
    return '';
  }

  const errors: ValidationErrors = control.errors;

  if (errors['required']) {
    return 'Ce champ est obligatoire.';
  }

  if (errors['email']) {
    return 'Adresse email invalide.';
  }

  if (errors['minlength']) {
    return `Minimum ${errors['minlength'].requiredLength} caractères.`;
  }

  if (errors['maxlength']) {
    return `Maximum ${errors['maxlength'].requiredLength} caractères.`;
  }

  if (errors['passwordMismatch']) {
    return 'Les mots de passe ne correspondent pas.';
  }

  return 'Valeur invalide.';
}