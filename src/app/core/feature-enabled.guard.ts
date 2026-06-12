import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const featureEnabledGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const enabled = route.data['enabled'] !== false;

  return enabled || router.createUrlTree(['/']);
};
