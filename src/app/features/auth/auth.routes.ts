import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';

export const authRoutes: Routes = [
  // [CONCEPT: Child routes] Auth module owns the login child route under /login.
  { path: '', title: 'Login | Workflow Management', component: LoginComponent },
];
