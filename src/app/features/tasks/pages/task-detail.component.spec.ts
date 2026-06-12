import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TaskDetailComponent } from './task-detail.component';
import { ActivityService } from '../../../core/services/activity.service';
import { TaskService } from '../../../core/services/task.service';
import { Priority, TaskStatus } from '../../../models/task.model';

describe('TaskDetailComponent', () => {
  let fixture: ComponentFixture<TaskDetailComponent>;
  const taskService = {
    byId$: vi.fn(),
  };
  const activityService = {
    loadWithFetch: vi.fn().mockResolvedValue({ comments: [], activity: [], fastest: null }),
  };

  beforeEach(async () => {
    taskService.byId$.mockReset();
    taskService.byId$.mockReturnValue(
      of({
        id: 't3',
        title: 'Close validation gaps',
        description: 'Finish form validators and inline error states.',
        status: TaskStatus.Done,
        priority: Priority.Urgent,
        assigneeId: 'u1',
        createdAt: '2026-05-18T12:00:00.000Z',
        dueDate: '2026-05-25T17:00:00.000Z',
        blockReason: 'Waiting for rubric clarification',
        budget: 650,
      }),
    );

    await TestBed.configureTestingModule({
      imports: [TaskDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 't3' })),
            snapshot: { paramMap: convertToParamMap({ id: 't3' }) },
          },
        },
        {
          provide: TaskService,
          useValue: taskService,
        },
        {
          provide: ActivityService,
          useValue: activityService,
        },
      ],
    }).compileComponents();
  });

  const createComponent = (): ComponentFixture<TaskDetailComponent> => {
    fixture = TestBed.createComponent(TaskDetailComponent);
    fixture.detectChanges();
    return fixture;
  };

  it('shows task data and clears the loading state after the detail request resolves', () => {
    createComponent();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Close validation gaps');
    expect(element.textContent).not.toContain('Loading...');
  });

  it('shows an error state and clears loading when the detail request fails', () => {
    taskService.byId$.mockReturnValueOnce(throwError(() => new Error('Request failed')));
    createComponent();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Unable to load task detail.');
    expect(element.textContent).not.toContain('Loading...');
  });
});
