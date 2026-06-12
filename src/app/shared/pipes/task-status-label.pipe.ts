import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from '../../models/task.model';

@Pipe({ name: 'taskStatusLabel', standalone: true })
export class TaskStatusLabelPipe implements PipeTransform {
  // [CONCEPT: Custom Pipe implementing PipeTransform] Converts status enum values into readable labels.
  transform(value: TaskStatus | string): string {
    const label = String(value).replace('-', ' ');
    return label === 'todo' ? 'to do' : label;
  }
}
