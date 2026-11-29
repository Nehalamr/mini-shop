import { AbstractControl, ValidationErrors } from '@angular/forms';

export function positivePrice(control: AbstractControl): ValidationErrors | null {
  if (control.value === null || control.value === '') {
    return null;
  }

  if (Number(control.value) > 0) {
    return null;
  }

  return { positivePrice: true };
}