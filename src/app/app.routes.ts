import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // [CONCEPT: Redirects + pathMatch] Sends the empty URL to the simulated login entry point.
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  // [CONCEPT: Lazy loading loadChildren] Auth feature routes are loaded only when the login area is requested.
  {
    path: 'login',
    title: 'Login | Workflow Management',
    loadChildren: () => import('./features/auth/auth.module').then((m) => m.AuthModule),
  },
  // [CONCEPT: Lazy loading loadComponent] Dashboard is a standalone route component loaded on demand.
  {
    path: 'dashboard',
    title: 'Dashboard | Workflow Management',
    // [CONCEPT: Route guard CanActivate] Protects the dashboard user journey step.
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  // [CONCEPT: Lazy loading loadChildren] Tasks use a feature NgModule to demonstrate mixed architecture.
  {
    path: 'tasks',
    canActivate: [authGuard],
    loadChildren: () => import('./features/tasks/tasks.module').then((m) => m.TasksModule),
  },
  // [CONCEPT: Parameterized routes /task/:id] Direct detail URL required by the user journey.
  {
    path: 'task/:id',
    title: 'Task Detail | Workflow Management',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tasks/pages/task-detail.component').then((m) => m.TaskDetailComponent),
  },
  // [CONCEPT: Wildcard 404 path '**'] Catches unknown URLs and renders a dedicated not-found screen.
  {
    path: '**',
    title: 'Not Found | Workflow Management',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
