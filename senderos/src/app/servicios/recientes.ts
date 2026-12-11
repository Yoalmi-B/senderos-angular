import { Injectable, computed, signal } from '@angular/core';
@Injectable({providedIn:'root'}) export class Recientes {private readonly ids=signal<string[]>([]);readonly lista=this.ids.asReadonly();readonly hayRecientes=computed(()=>this.ids().length>0);visitar(id:string):void{this.ids.update(ids=>[id,...ids.filter(x=>x!==id)].slice(0,3));}}
