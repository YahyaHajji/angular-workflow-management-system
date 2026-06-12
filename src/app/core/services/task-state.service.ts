import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Task, TaskFilters, TaskStatus } from '../../models/task.model';
import { DashboardStats } from '../../models/dashboard.model';
import { LoggerService } from './logger.service';
import { TaskService } from './task.service';

@Injectable({ providedIn: 'root' })
export class TaskStateService {
  private readonly api = inject(TaskService);
  private readonly logger = inject(LoggerService);

  // [CONCEPT: signal()] Creates a writable signal holding the task list.
  private readonly tasksSignal = signal<Task[]>([]);
  private readonly filtersSignal = signal<TaskFilters>(this.restoreFilters());
  private readonly errorSignal = signal<string | null>(null);
  private readonly loadingSignal = signal(false);

  // [CONCEPT: .asReadonly()] Exposes immutable signal views to components.
  readonly tasks = this.tasksSignal.asReadonly();
  readonly filters = this.filtersSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();

  // [CONCEPT: computed()] Derives dashboard stats reactively from tasks.
  readonly stats = computed<DashboardStats>(() => {
    const now = Date.now();
    const tasks = this.tasksSignal();
    return {
      total: tasks.length,
      done: tasks.filter((task) => task.status === TaskStatus.Done).length,
      inProgress: tasks.filter((task) => task.status === TaskStatus.InProgress).length,
      overdue: tasks.filter((task) => new Date(task.dueDate).getTime() < now && task.status !== TaskStatus.Done).length,
      blocked: tasks.filter((task) => task.status === TaskStatus.Blocked).length,
      budget: tasks.reduce((sum, task) => sum + task.budget, 0),
    };
  });

  readonly visibleTasks = computed(() =>
    this.tasksSignal().filter((task) => this.api.matchesFilters(task, this.filtersSignal())),
  );

  constructor() {
    // [CONCEPT: effect()] Persists filters to localStorage whenever filter signals change.
    effect(() => localStorage.setItem('workflow-task-filters', JSON.stringify(this.filtersSignal())));
  }

  public async load(): Promise<void> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    try {
      const tasks = await this.api.list();
      // [CONCEPT: .set()] Replaces the task list after a successful API load.
      this.tasksSignal.set(tasks);
    } catch (error) {
      this.errorSignal.set('Unable to load tasks.');
      this.logger.error('Task state load failed', error);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  public setFilters(filters: Partial<TaskFilters>): void {
    // [CONCEPT: .update()] Merges partial filter changes without replacing unrelated fields.
    this.filtersSignal.update((current) => ({ ...current, ...filters }));
  }

  public resetFilters(): void {
    this.logger.log('Kanban filters reset');
    this.filtersSignal.set({ status: 'all', query: '' });
  }

  public async moveTask(task: Task, status: TaskStatus): Promise<void> {
    try {
      const updated = await this.api.updateStatus(task, status);
      this.tasksSignal.update((tasks) => tasks.map((item) => (item.id === updated.id ? updated : item)));
    } catch (error) {
      this.errorSignal.set('Unable to move task.');
      this.logger.error('Task move failed', error);
    }
  }

  public async deleteTask(task: Task): Promise<void> {
    try {
      await firstValueFrom(this.api.delete$(task.id));
      this.tasksSignal.update((tasks) => tasks.filter((item) => item.id !== task.id));
      this.logger.log('Task deleted', { id: task.id });
    } catch (error) {
      this.errorSignal.set('Unable to delete task.');
      this.logger.error('Task delete failed', error);
    }
  }

  public upsert(task: Task): void {
    this.tasksSignal.update((tasks) => {
      const exists = tasks.some((item) => item.id === task.id);
      return exists ? tasks.map((item) => (item.id === task.id ? task : item)) : [...tasks, task];
    });
  }

  private restoreFilters(): TaskFilters {
    const fallback: TaskFilters = { status: 'all', query: '' };
    try {
      const raw = localStorage.getItem('workflow-task-filters');
      return raw ? ({ ...fallback, ...JSON.parse(raw) } as TaskFilters) : fallback;
    } catch (error) {
      this.logger.warn('Task filters could not be restored', error);
      return fallback;
    }
  }
}
