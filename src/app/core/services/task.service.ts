import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, catchError, firstValueFrom, map, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { CreateTask, Task, TaskFilters, TaskStatus } from '../../models/task.model';
import { ApiState } from '../../models/api.model';
import { LoggerService } from './logger.service';

interface LocalData {
  tasks: Task[];
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly logger = inject(LoggerService);
  private readonly dataUrl = '/data.json';
  private readonly cache = new BehaviorSubject<Task[] | null>(null);
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$ = this.loadingSubject.asObservable();

  public state$(): Observable<ApiState<Task[]>> {
    this.loadingSubject.next(true);
    return this.list$().pipe(
      map((tasks) => ({ data: tasks, loading: false, error: null, success: true })),
      catchError((error) => {
        this.loadingSubject.next(false);
        return throwError(() => ({ data: [], loading: false, error: 'Unable to load tasks.', success: false }));
      }),
    );
  }

  public list$(): Observable<Task[]> {
    this.loadingSubject.next(true);
    return this.loadTasks$().pipe(
      tap(() => this.loadingSubject.next(false)),
      catchError((error) => {
        this.loadingSubject.next(false);
        this.logger.error('Task list observable failed', error);
        return throwError(() => error);
      }),
    );
  }

  public async list(): Promise<Task[]> {
    try {
      return await firstValueFrom(this.list$());
    } catch (error) {
      this.logger.error('Task list failed', error);
      throw error;
    }
  }

  public byId$(id: string): Observable<Task> {
    return this.list$().pipe(
      map((tasks) => tasks.find((task) => task.id === id)),
      switchMap((task) => (task ? of(task) : throwError(() => new Error(`Task ${id} not found`)))),
      catchError((error) => {
        this.logger.error('Failed to load task detail', { id, error });
        return throwError(() => error);
      }),
    );
  }

  public save$(task: Task | CreateTask, id?: string): Observable<Task> {
    const existingTasks = this.cache.value ?? [];
    const savedTask: Task = id
      ? { ...(existingTasks.find((item) => item.id === id) ?? { id, createdAt: new Date().toISOString() }), ...task, id }
      : ({ ...task, id: crypto.randomUUID(), createdAt: new Date().toISOString() } as Task);

    const updatedTasks = id
      ? existingTasks.map((item) => (item.id === id ? savedTask : item))
      : [...existingTasks, savedTask];

    this.cache.next(updatedTasks);
    return of(savedTask);
  }

  public delete$(id: string): Observable<void> {
    return this.loadTasks$().pipe(
      map((tasks) => {
        const taskExists = tasks.some((task) => task.id === id);
        if (!taskExists) {
          throw new Error(`Task ${id} not found`);
        }

        this.cache.next(tasks.filter((task) => task.id !== id));
      }),
      catchError((error) => {
        this.logger.error('Task delete failed', { id, error });
        return throwError(() => error);
      }),
    );
  }

  public async updateStatus(task: Task, status: TaskStatus): Promise<Task> {
    try {
      const tasks = this.cache.value ?? (await firstValueFrom(this.loadTasks$()));
      const existing = tasks.find((item) => item.id === task.id);
      if (!existing) {
        throw new Error(`Task ${task.id} not found`);
      }

      const updated = { ...existing, status };
      this.cache.next(tasks.map((item) => (item.id === task.id ? updated : item)));
      return updated;
    } catch (error) {
      this.logger.error('Failed to update task status', error);
      throw error;
    }
  }

  public matchesFilters(task: Task, filters: TaskFilters): boolean {
    const statusMatches = filters.status === 'all' || task.status === filters.status;
    const priorityMatches = !filters.priority || task.priority === filters.priority;
    const queryMatches = !filters.query || task.title.toLowerCase().includes(filters.query.toLowerCase());
    return statusMatches && priorityMatches && queryMatches;
  }

  public search$(query: string): Observable<Task[]> {
    return this.list$().pipe(
      map((tasks) => tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase()))),
      catchError((error) => {
        this.logger.error('Task search failed', error);
        return throwError(() => error);
      }),
    );
  }

  private loadTasks$(): Observable<Task[]> {
    const cached = this.cache.value;
    if (cached) {
      return of(cached);
    }

    return this.http.get<LocalData>(this.dataUrl).pipe(
      map((data) => data.tasks),
      tap((tasks) => this.cache.next(tasks)),
      catchError((error) => {
        this.logger.error('Failed to load local task data', error);
        return throwError(() => error);
      }),
    );
  }
}
