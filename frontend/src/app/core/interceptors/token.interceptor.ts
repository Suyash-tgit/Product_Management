import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  // Get the token from localStorage (or an auth service)
  const token = localStorage.getItem('accessToken');

  if (token) {
    // Clone the request and add the new header
    const clonedReq = req.clone({
      headers: req.headers.set('x-access-token', token)
    });
    return next(clonedReq);
  }

  // If no token, pass the original request
  return next(req);
};