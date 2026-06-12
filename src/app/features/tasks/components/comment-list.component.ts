import { ChangeDetectorRef, Component, Input, OnChanges, inject } from '@angular/core';
import { CommonModule, DatePipe, LowerCasePipe } from '@angular/common';
import { ActivityEvent, Comment } from '../../../models/comment.model';
import { ActivityService } from '../../../core/services/activity.service';

@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [CommonModule, DatePipe, LowerCasePipe],
  templateUrl: './comment-list.component.html',
  styleUrl: './comment-list.component.scss',
})
export class CommentListComponent implements OnChanges {
  private readonly activityService = inject(ActivityService);
  private readonly cd = inject(ChangeDetectorRef);

  @Input({ required: true }) taskId = '';
  protected comments: Comment[] = [];
  protected activity: ActivityEvent[] = [];
  protected loading = false;
  protected error: string | null = null;

  // [CONCEPT: ngOnChanges] Reloads comments whenever the parent task id changes.
  async ngOnChanges(): Promise<void> {
    if (!this.taskId) return;
    this.loading = true;
    this.error = null;
    try {
      const data = await this.activityService.loadWithFetch(this.taskId);
      this.comments = data.comments;
      this.activity = data.activity;
    } catch {
      this.error = 'Unable to load comments.';
    } finally {
      this.loading = false;
      this.cd.detectChanges();
    }
  }
}
