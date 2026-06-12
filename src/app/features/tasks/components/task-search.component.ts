import { Component, DestroyRef, EventEmitter, Output, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-task-search',
  standalone: false,
  templateUrl: './task-search.component.html',
  styleUrl: './task-search.component.scss',
})
export class TaskSearchComponent {
  private readonly destroyRef = inject(DestroyRef);

  // [CONCEPT: FormControl] Captures task search text as a reactive control.
  readonly search = new FormControl('', { nonNullable: true });
  @Output() queryChange = new EventEmitter<string>();

  constructor() {
    this.search.valueChanges
      .pipe(
        // [CONCEPT: RxJS debounceTime] Waits 300ms before emitting search text.
        debounceTime(300),
        distinctUntilChanged(),
        // [CONCEPT: ngOnDestroy] Automatically unsubscribes when the component is destroyed.
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((query) => this.queryChange.emit(query));
  }

  clear(): void {
    this.search.setValue('');
  }
}
