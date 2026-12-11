import { Injectable, signal } from '@angular/core';
export interface Salida {senderoId:string;responsable:string;correo:string;personas:number;}
@Injectable({providedIn:'root'}) export class Salidas {private readonly datos=signal<Salida[]>([]);readonly lista=this.datos.asReadonly();agendar(s:Salida):void{this.datos.update(xs=>[...xs,s]);}}
