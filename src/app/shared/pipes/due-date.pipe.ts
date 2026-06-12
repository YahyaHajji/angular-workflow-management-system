import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dueDate', standalone: true })
export class DueDatePipe implements PipeTransform {
  // [CONCEPT: Custom Pipe implementing PipeTransform] Labels due dates as overdue or remaining days.
  transform(value: string): string {
    const diff = new Date(value).getTime() - Date.now();
    const days = Math.ceil(diff / 86_400_000);
    if (days < 0) {
      return `${Math.abs(days)} day(s) overdue`;
    }
    if (days === 0) {
      return 'Due today';
    }
    return `${days} day(s) left`;
  }
}
