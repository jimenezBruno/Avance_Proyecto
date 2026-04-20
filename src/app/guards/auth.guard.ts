import { CanActivateFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // ✅ Verificar si estamos en navegador
  if (isPlatformBrowser(platformId)) {

    const isLogged = localStorage.getItem('login') === 'true';

    if (isLogged) return true;

    router.navigate(['/login']);
    return false;
  }

  // 👉 Si es servidor, permite (evita error)
  return true;
};