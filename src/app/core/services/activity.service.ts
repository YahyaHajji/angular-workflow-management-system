import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, map } from 'rxjs';
import { ActivityEvent, Comment } from '../../models/comment.model';
import { LoggerService } from './logger.service';

interface LocalData {
  comments: Comment[];
  activity: ActivityEvent[];
}

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly http = inject(HttpClient);
  private readonly logger = inject(LoggerService);
  private readonly dataUrl = '/data.json';

  public async loadWithFetch(taskId: string): Promise<{ comments: Comment[]; activity: ActivityEvent[]; fastest: unknown }> {
    try {
      const data = await firstValueFrom(this.http.get<LocalData>(this.dataUrl));
      const comments = data.comments.filter((comment) => comment.taskId === taskId);
      const activity = data.activity.filter((event) => event.taskId === taskId);
      return { comments, activity, fastest: 'local-json' };
    } catch (error) {
      this.logger.error('Load activity from local JSON failed', error);
      throw error;
    }
  }
}
