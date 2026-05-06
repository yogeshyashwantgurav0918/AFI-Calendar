import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedRole = route.data?.['role'];
  const currentRole = auth.getRole();

  if (!currentRole) {
    router.navigate(['/login']);
    return false;  }

 
  if (expectedRole && currentRole !== expectedRole) {
    router.navigate([`/${currentRole}`]); // better UX
    return false;
  }

  return true;
};