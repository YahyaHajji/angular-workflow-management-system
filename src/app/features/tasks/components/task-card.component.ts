import { NgClass, NgStyle, UpperCasePipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Priority, Task, TaskStatus } from '../../../models/task.model';
import { HighlightOverdueDirective } from '../../../shared/directives/highlight-overdue.directive';
import { TaskStatusLabelPipe } from '../../../shared/pipes/task-status-label.pipe';
import { DueDatePipe } from '../../../shared/pipes/due-date.pipe';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [
    NgClass,
    NgStyle,
    UpperCasePipe,
    DatePipe,
    RouterLink,
    HighlightOverdueDirective,
    TaskStatusLabelPipe,
    DueDatePipe,
  ],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
})
export class TaskCardComponent implements OnChanges {
  // [CONCEPT: @Input / @Output] Receives a task and emits status changes to the Kanban board.
  @Input({ required: true }) 
  task!: Task;
  @Output() statusChange = new EventEmitter<{ task: Task; status: TaskStatus }>();
  @Output() deleteTask = new EventEmitter<Task>();

  protected readonly statuses = Object.values(TaskStatus);
  protected borderColor = '#94a3b8';

  // [CONCEPT: ngOnChanges] Updates priority styling whenever the task input changes.
  ngOnChanges(): void {
    this.borderColor =
      this.task.priority === Priority.Urgent
        ? '#dc2626'
        : this.task.priority === Priority.High
          ? '#f59e0b'
          : '#94a3b8';
  }

  protected move(status: TaskStatus | string): void {
    this.statusChange.emit({ task: this.task, status: status as TaskStatus });
  }

  protected remove(): void {
    this.deleteTask.emit(this.task);
  }
}
