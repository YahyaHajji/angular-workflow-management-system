import { HttpInterceptorFn } from '@angular/common/http';

// [CONCEPT: Arrow functions] Functional interceptor keeps the HTTP pipeline concise and testable.
export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('workflow-token');
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq);
};
