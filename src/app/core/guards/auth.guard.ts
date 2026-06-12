import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// [CONCEPT: Route guard CanActivate] Protects workflow routes from unauthenticated access.
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }

  // [CONCEPT: Programmatic navigation Router.navigate()] Redirects guests to the login page.
  void router.navigate(['/login']);
  return false;
};
