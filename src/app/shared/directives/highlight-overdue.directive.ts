import { Directive, HostBinding, Input } from '@angular/core';

@Directive({ selector: '[appHighlightOverdue]', standalone: true })
export class HighlightOverdueDirective {
  // [CONCEPT: Custom attribute directive] Highlights elements whose due date is in the past.
  @Input('appHighlightOverdue') dueDate = '';

  @HostBinding('class.is-overdue')
  get isOverdue(): boolean {
    return !!this.dueDate && new Date(this.dueDate).getTime() < Date.now();
  }
}
