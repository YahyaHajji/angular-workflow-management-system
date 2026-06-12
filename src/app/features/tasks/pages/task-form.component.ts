import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { TaskService } from '../../../core/services/task.service';
import { TaskStateService } from '../../../core/services/task-state.service';
import { LoggerService } from '../../../core/services/logger.service';
import { blockedReasonRequired, dueDateNotInPast, uniqueTitleValidator } from '../../../core/validators/task.validators';
import { Priority, Task, TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(TaskService);
  private readonly state = inject(TaskStateService);
  private readonly logger = inject(LoggerService);

  protected readonly statuses = Object.values(TaskStatus);
  protected readonly priorities = Object.values(Priority);
  protected taskId: string | null = null;
  protected loading = false;
  protected error: string | null = null;

  // [CONCEPT: @ViewChild] Focuses the first field after view rendering.
  @ViewChild('titleInput') private titleInput?: ElementRef<HTMLInputElement>;

  // [CONCEPT: FormBuilder] Creates the reactive task form with sync and async validators.
  protected readonly form = this.fb.group(
    {
      title: ['', [Validators.required, Validators.minLength(4)], [uniqueTitleValidator(['duplicate task'])]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      status: [TaskStatus.Todo, Validators.required],
      priority: [Priority.Medium, Validators.required],
      assigneeId: ['u1', Validators.required],
      dueDate: ['', [Validators.required, dueDateNotInPast()]],
      budget: [0, [Validators.required, Validators.min(1)]],
      blockReason: [''],
    },
    { validators: [blockedReasonRequired()] },
  );

  async ngOnInit(): Promise<void> {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.loading = true;
      try {
        const task = await firstValueFrom(this.api.byId$(this.taskId));
        // [CONCEPT: setValue] Populates every form field when editing an existing task.
        this.form.setValue({
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          assigneeId: task.assigneeId,
          dueDate: task.dueDate.slice(0, 10),
          budget: task.budget,
          blockReason: task.blockReason ?? '',
        });
      } catch {
        this.error = 'Unable to load task for editing.';
      } finally {
        this.loading = false;
      }
    }
    queueMicrotask(() => this.titleInput?.nativeElement.focus());
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = null;
    try {
      const raw = this.form.getRawValue();
      const task = await firstValueFrom(
        this.api.save$(
          {
            title: raw.title ?? '',
            description: raw.description ?? '',
            status: raw.status ?? TaskStatus.Todo,
            priority: raw.priority ?? Priority.Medium,
            assigneeId: raw.assigneeId ?? 'u1',
            dueDate: new Date(raw.dueDate ?? '').toISOString(),
            budget: Number(raw.budget ?? 0),
            blockReason: raw.blockReason ?? '',
          },
          this.taskId ?? undefined,
        ),
      );
      this.state.upsert(task);
      // [CONCEPT: patchValue] Applies a partial post-save update without touching all controls.
      this.form.patchValue({ blockReason: task.blockReason ?? '' });
      this.logger.log('Task saved; redirecting to board', { id: task.id });
      await this.router.navigate(['/tasks/board']);
    } catch {
      this.error = 'Unable to save task.';
    } finally {
      this.loading = false;
    }
  }

  protected hasError(name: keyof TaskFormValue, error: string): boolean {
    const control = this.form.get(name);
    return !!control?.hasError(error) && control.touched;
  }
}

type TaskFormValue = {
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: string;
  dueDate: string;
  budget: number;
  blockReason: string;
};
