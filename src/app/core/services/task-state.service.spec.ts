import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TaskStateService } from './task-state.service';
import { TaskService } from './task.service';
import { Priority, Task, TaskStatus } from '../../models/task.model';

describe('TaskStateService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        {
          provide: TaskService,
          useValue: {
            delete$: vi.fn().mockReturnValue(of(undefined)),
            matchesFilters: vi.fn().mockReturnValue(true),
          },
        },
      ],
    });
  });

  it('resets Kanban filters without reloading the page', () => {
    const service = TestBed.inject(TaskStateService);

    service.setFilters({ query: 'dashboard' });
    service.resetFilters();

    expect(service.filters()).toEqual({ status: 'all', query: '' });
  });

  it('removes a deleted task from signal state', async () => {
    const service = TestBed.inject(TaskStateService);
    const task: Task = {
      id: 't-delete',
      title: 'Delete me',
      description: 'Task to remove from the board',
      status: TaskStatus.Todo,
      priority: Priority.Low,
      assigneeId: 'u1',
      createdAt: '2026-06-07T00:00:00.000Z',
      dueDate: '2026-06-30T00:00:00.000Z',
      budget: 10,
    };

    service.upsert(task);
    await service.deleteTask(task);

    expect(service.tasks()).toEqual([]);
  });
});
