import { DatePipe, JsonPipe, KeyValuePipe, LowerCasePipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap, tap, timeout } from 'rxjs';
import { Task } from '../../../models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';
import { CardShellComponent } from '../../../shared/components/card-shell/card-shell.component';
import { CommentListComponent } from '../components/comment-list.component';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    DatePipe,
    JsonPipe,
    KeyValuePipe,
    LowerCasePipe,
    UpperCasePipe,
    RouterLink,
    LoadingStateComponent,
    CardShellComponent,
    CommentListComponent,
  ],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss',
})
export class TaskDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly tasks = inject(TaskService);
  private readonly cd = inject(ChangeDetectorRef);

  protected task: Task | null = null;
  protected loading = true;
  protected error: string | null = null;

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params: import('@angular/router').ParamMap) => {
          const id = params.get('id')?.trim();
          if (!id) {
            this.error = 'Invalid task detail URL.';
            return of(null);
          }

          this.loading = true;
          this.error = null;
          this.task = null;

          return this.tasks.byId$(id).pipe(
            timeout(10000),
            catchError((error) => {
              console.error('Task detail load failed, falling back to list lookup', { id, error });
              return this.tasks.list$().pipe(
                map((tasks) => tasks.find((task) => task.id === id) ?? null),
                catchError((fallbackError) => {
                  console.error('Task detail fallback failed', { id, fallbackError });
                  return of(null);
                }),
              );
            }),
          );
        }),
      )
      .subscribe({
        next: (task: Task | null) => {
          this.task = task;
          this.loading = false;
          if (!task && !this.error) {
            this.error = 'Unable to load task detail.';
          }
          this.cd.detectChanges();
        },
        error: (err: unknown) => {
          console.error('Task detail subscription error', err);
          this.error = 'Unable to load task detail.';
          this.loading = false;
          this.cd.detectChanges();
        },
      });
  }
}
