import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, forkJoin, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ActivityEvent, Comment } from '../../models/comment.model';
import { LoggerService } from './logger.service';

@Injectable({ providedIn: 'root' })
export class CommentService {
  private readonly http = inject(HttpClient);
  private readonly logger = inject(LoggerService);
  private readonly commentsUrl = `${environment.apiUrl}/comments`;
  private readonly activityUrl = `${environment.apiUrl}/activity`;

  public forTask$(taskId: string) {
    return this.http.get<Comment[]>(`${this.commentsUrl}?taskId=${taskId}`).pipe(
      catchError((error) => {
        this.logger.error('Failed to load comments', error);
        return throwError(() => error);
      }),
    );
  }

  // [CONCEPT: combineLatest or forkJoin] Loads comments and activity in parallel for detail screens.
  public detailThreads$(taskId: string) {
    return forkJoin({
      comments: this.http.get<Comment[]>(`${this.commentsUrl}?taskId=${taskId}`),
      activity: this.http.get<ActivityEvent[]>(`${this.activityUrl}?taskId=${taskId}`),
    }).pipe(
      catchError((error) => {
        this.logger.error('Failed to load task threads', error);
        return throwError(() => error);
      }),
    );
  }
}
