import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ViewChildren, QueryList, inject } from '@angular/core';
import { Subject, catchError, of, switchMap, takeUntil } from 'rxjs';
import { TaskColumnComponent } from '../components/task-column.component';
import { TaskSearchComponent } from '../components/task-search.component';
import { TaskStateService } from '../../../core/services/task-state.service';
import { TaskService } from '../../../core/services/task.service';
import { Task, TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-kanban-board',
  standalone: false,
  templateUrl: './kanban-board.component.html',
  styleUrl: './kanban-board.component.scss',
})
export class KanbanBoardComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly state = inject(TaskStateService);
  private readonly taskService = inject(TaskService);
  private readonly destroy$ = new Subject<void>();

  protected readonly statuses = Object.values(TaskStatus);
  protected readonly tasks = this.state.visibleTasks;
  protected readonly loading = this.state.loading;
  protected readonly error = this.state.error;
  protected searchError: string | null = null;

  // [CONCEPT: @ViewChildren] Captures all rendered Kanban columns after view initialization.
  @ViewChildren(TaskColumnComponent) private columns?: QueryList<TaskColumnComponent>;
  // [CONCEPT: @ViewChild] Accesses a child component method to clear search from the board.
  @ViewChild(TaskSearchComponent) private searchComponent?: TaskSearchComponent;

  // [CONCEPT: ngOnInit] Loads tasks for the board route.
  async ngOnInit(): Promise<void> {
    await this.state.load();
  }
                                                            
  // [CONCEPT: ngAfterViewInit] Resets column scroll positions once projected task cards exist.
  ngAfterViewInit(): void {
    queueMicrotask(() => this.resetColumns());
  }

  // [CONCEPT: ngOnDestroy] Completes local teardown subject for any manual observable streams.
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected async move(event: { task: Task; status: TaskStatus | string }): Promise<void> {
    await this.state.moveTask(event.task, event.status as TaskStatus);
  }

  protected async deleteTask(task: Task): Promise<void> {
    await this.state.deleteTask(task);
  }

  protected search(query: string): void {
    this.searchError = null;
    this.taskService
      .search$(query)
      .pipe(
        // [CONCEPT: RxJS switchMap] Demonstrates async search chaining before applying filter state.
        switchMap((tasks) => of(tasks)),
        catchError((error) => {
          this.searchError = 'Search failed.';
          return of([]);
        }),
        takeUntil(this.destroy$),
      )
      .subscribe(() => this.state.setFilters({ query }));
  }

  protected resetColumns(): void {
    this.searchError = null;
    this.state.resetFilters();
    this.columns?.forEach((column) => column.resetScroll());
    this.searchComponent?.clear();
  }
}
