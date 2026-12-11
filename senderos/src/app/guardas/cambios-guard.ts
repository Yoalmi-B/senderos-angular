import { CanDeactivateFn } from '@angular/router';
export interface FormularioConCambios { tieneCambios():boolean; }
export const cambiosGuard:CanDeactivateFn<FormularioConCambios>=(component)=>component.tieneCambios()?confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?'):true;
