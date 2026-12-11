import { inject } from '@angular/core'; import { CanActivateFn, Router } from '@angular/router'; import { Sesion } from '../servicios/sesion';
export const sesionGuard:CanActivateFn=(_route,state)=>{const sesion=inject(Sesion);const router=inject(Router);return sesion.activa()?true:router.createUrlTree(['/login'],{queryParams:{volver:state.url}});};
