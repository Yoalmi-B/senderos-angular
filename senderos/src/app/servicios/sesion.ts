import { Injectable, computed, signal } from '@angular/core';
@Injectable({providedIn:'root'}) export class Sesion {private readonly usuario=signal<string|null>(null);readonly nombre=this.usuario.asReadonly();readonly activa=computed(()=>this.usuario()!==null);iniciar(nombre='Guía de montaña'):void{this.usuario.set(nombre);}cerrar():void{this.usuario.set(null);}}
