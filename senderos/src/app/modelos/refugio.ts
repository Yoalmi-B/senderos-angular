export type ServicioRefugio = 'camas' | 'cocina' | 'baños';
export interface Refugio { readonly id:string; nombre:string; capacidad:number; senderoId:string; tieneAgua:boolean; servicios:ServicioRefugio[]; descripcion?:string; }
