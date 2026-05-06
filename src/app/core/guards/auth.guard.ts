import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  // ✅ If already logged in → redirect to role page
  if (auth.isLoggedIn()) {
    const role = auth.getRole();
    router.navigate([`/${role}`]);
    return false;
  }

  // ✅ Allow access to login
  return true;
};