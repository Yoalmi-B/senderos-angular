import { inject } from '@angular/core'; import { CanActivateFn, Router } from '@angular/router'; import { Favoritos } from '../servicios/favoritos';
export const favoritosGuard:CanActivateFn=()=>{const favoritos=inject(Favoritos);const router=inject(Router);return favoritos.total()>0?true:router.createUrlTree(['/senderos'],{queryParams:{aviso:'sin-favoritos'}});};
