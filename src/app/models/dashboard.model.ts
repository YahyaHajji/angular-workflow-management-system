import { TaskStatus } from './task.model';

export interface StatusCount {
  status: TaskStatus;
  count: number;
}

export interface DashboardStats {
  readonly total: number;
  done: number;
  inProgress: number;
  overdue: number;
  blocked: number;
  budget: number;
}
