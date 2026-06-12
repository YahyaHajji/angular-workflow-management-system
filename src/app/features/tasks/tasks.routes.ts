import { Routes } from '@angular/router';
import { KanbanBoardComponent } from './pages/kanban-board.component';
import { TaskFormComponent } from './pages/task-form.component';
import { TasksLayoutComponent } from './pages/tasks-layout.component';

export const taskRoutes: Routes = [
  {
    path: '',
    component: TasksLayoutComponent,
    children: [
      // [CONCEPT: Redirects + pathMatch] Sends /tasks to the board child route.
      { path: '', redirectTo: 'board', pathMatch: 'full' },
      { path: 'board', title: 'Kanban Board | Workflow Management', component: KanbanBoardComponent },
      { path: 'new', title: 'Create Task | Workflow Management', component: TaskFormComponent },
      { path: ':id/edit', title: 'Edit Task | Workflow Management', component: TaskFormComponent },
    ],
  },
];
