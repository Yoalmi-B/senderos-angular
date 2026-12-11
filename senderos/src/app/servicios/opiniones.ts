import { Injectable, signal } from '@angular/core';
import { Opinion } from '../modelos/opinion';
@Injectable({providedIn:'root'}) export class Opiniones {private readonly datos=signal<Opinion[]>([]);readonly lista=this.datos.asReadonly();agregar(o:Opinion):void{this.datos.update(xs=>[...xs,o]);}}
