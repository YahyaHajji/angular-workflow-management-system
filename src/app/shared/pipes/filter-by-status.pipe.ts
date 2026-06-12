import { Pipe, PipeTransform } from '@angular/core';
import { Task, TaskStatus } from '../../models/task.model';

@Pipe({ name: 'filterByStatus', standalone: true })
export class FilterByStatusPipe implements PipeTransform {
  // [CONCEPT: Custom Pipe implementing PipeTransform] Filters tasks by a Kanban status column.
  transform(tasks: Task[], status: TaskStatus): Task[] {
    return tasks.filter((task) => task.status === status);
  }
}
