// [CONCEPT: Generics] Reuses the same API state wrapper for tasks, users, comments, and activity.
export interface ApiState<T> {
  data: T;
  loading: boolean;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
}
