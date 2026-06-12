// [CONCEPT: Enums] Enumerates the finite workflow states used by routes, forms, and Kanban columns.
export enum TaskStatus {
  Todo = 'todo',
  InProgress = 'in-progress',
  Done = 'done',
  Blocked = 'blocked',
}

export enum Priority {
  Low = 'low',
  Medium = 'medium',
  High = 'high',
  Urgent = 'urgent',
}

// [CONCEPT: Type aliases] Keeps repeated identifier shapes explicit across API models.
export type EntityId = string;
export type TaskStatusFilter = TaskStatus | 'all';

// [CONCEPT: Interfaces for data models] Defines the task payload returned by json-server.
export interface Task {
  id: EntityId;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: EntityId;
  createdAt: string;
  dueDate: string;
  budget: number;
  blockReason?: string;
}

// [CONCEPT: Intersections] Combines filter fields with optional UI-only search text.
export type TaskFilters = {
  status: TaskStatusFilter;
  priority?: Priority;
} & {
  query?: string;
};

export type CreateTask = Omit<Task, 'id' | 'createdAt'>;
