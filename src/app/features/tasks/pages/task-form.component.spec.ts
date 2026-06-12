import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TaskFormComponent } from './task-form.component';
import { TasksModule } from '../tasks.module';
import { TaskService } from '../../../core/services/task.service';
import { Priority, TaskStatus } from '../../../models/task.model';

describe('TaskFormComponent', () => {
  let fixture: ComponentFixture<TaskFormComponent>;
  let router: Pick<Router, 'navigate'>;
  let taskService: Pick<TaskService, 'save$'>;

  beforeEach(async () => {
    router = { navigate: vi.fn().mockResolvedValue(true) };
    taskService = {
      save$: vi.fn().mockReturnValue(
        of({
        id: 't99',
        title: 'New task',
        description: 'Long enough description',
        status: TaskStatus.Todo,
        priority: Priority.Medium,
        assigneeId: 'u1',
        createdAt: '2026-05-29T00:00:00.000Z',
        dueDate: '2026-06-30T00:00:00.000Z',
        budget: 100,
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [TasksModule],
      providers: [
        provideHttpClient(),
        { provide: Router, useValue: router },
        { provide: TaskService, useValue: taskService },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: new Map() } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    fixture.detectChanges();
  });

  it('redirects to the board after a successful save', async () => {
    const component = fixture.componentInstance as unknown as {
      form: { setValue(value: unknown): void };
      submit(): Promise<void>;
    };

    component.form.setValue({
      title: 'New task',
      description: 'Long enough description',
      status: TaskStatus.Todo,
      priority: Priority.Medium,
      assigneeId: 'u1',
      dueDate: '2026-06-30',
      budget: 100,
      blockReason: '',
    });

    await component.submit();

    expect(router.navigate).toHaveBeenCalledWith(['/tasks/board']);
  });
});
