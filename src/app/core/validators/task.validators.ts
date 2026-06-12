import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, map, of } from 'rxjs';

// [CONCEPT: Custom ValidatorFn] Rejects dates earlier than the current day.
export function dueDateNotInPast(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(control.value).getTime() < today.getTime() ? { dueDatePast: true } : null;
  };
}

// [CONCEPT: Cross-field validator] Requires blockReason when a task is BLOCKED.
export function blockedReasonRequired(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const status = control.get('status')?.value;
    const reason = control.get('blockReason')?.value;
    return status === 'blocked' && !reason?.trim() ? { blockReasonRequired: true } : null;
  };
}

// [CONCEPT: Async validator] Simulates an async title uniqueness rule.
export function uniqueTitleValidator(existingTitles: string[] = []): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> =>
    of(control.value ?? '').pipe(
      map((value) => (existingTitles.includes(String(value).trim().toLowerCase()) ? { titleTaken: true } : null)),
    );
}
