export interface Comment {
  id: string;
  taskId: string;
  authorId: string;
  body: string;
  createdAt: string;
}

// [CONCEPT: Type unions] Discriminates activity events by workflow action.
export type ActivityType = 'created' | 'updated' | 'commented' | 'status-changed';

export interface ActivityEvent {
  id: string;
  taskId: string;
  type: ActivityType;
  message: string;
  createdAt: string;
}
