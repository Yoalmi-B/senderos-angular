import { Routes } from '@angular/router'; import { Inicio } from './paginas/inicio/inicio'; import { ListaSenderos } from './paginas/lista-senderos/lista-senderos'; import { MisFavoritos } from './paginas/favoritos/favoritos'; import { NoEncontrada } from './paginas/no-encontrada/no-encontrada'; import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero'; import { Resumen } from './paginas/detalle-sendero/resumen/resumen'; import { sesionGuard } from './guardas/sesion-guard'; import { favoritosGuard } from './guardas/favoritos-guard'; import { betaGuard } from './guardas/beta-guard'; import { cambiosGuard } from './guardas/cambios-guard'; import { ResolveFn, RedirectCommand, Router } from '@angular/router'; import { inject } from '@angular/core'; import { DetalleRefugio } from './paginas/refugios/detalle-refugio'; import { Refugio } from './modelos/refugio'; import { HttpClient } from '@angular/common/http'; import { Sendero } from './modelos/sendero'; import { map } from 'rxjs';
const refugioResolver:ResolveFn<Refugio|RedirectCommand>=(route)=>{const http=inject(HttpClient);const router=inject(Router);const id=route.paramMap.get('id');return http.get<Refugio[]>('/datos/refugios.json').pipe(map(lista=>{const refugio=lista.find(r=>r.id===id);return refugio??new RedirectCommand(router.parseUrl('/no-encontrada'));}));};
const senderoResolver:ResolveFn<Sendero|RedirectCommand>=(route)=>{const http=inject(HttpClient);const router=inject(Router);const id=route.paramMap.get('id');return http.get<Sendero[]>('/datos/senderos.json').pipe(map(lista=>{const sendero=lista.find(s=>s.id===id);return sendero??new RedirectCommand(router.parseUrl('/no-encontrada'));}));};
export const routes:Routes=[
{path:'',component:Inicio,title:'Senderos · Inicio'},
{path:'senderos',component:ListaSenderos,title:'Todos los senderos'},
{path:'senderos/:id',component:DetalleSendero,title:'Detalle del sendero',resolve:{sendero:senderoResolver},children:[{path:'',component:Resumen,title:'Resumen del sendero'},{path:'opiniones',loadComponent:()=>import('./paginas/detalle-sendero/opiniones/opiniones').then(m=>m.default),title:'Opiniones'},{path:'fotos',loadComponent:()=>import('./paginas/detalle-sendero/fotos/fotos').then(m=>m.Fotos),title:'Fotos'},{path:'planear',loadComponent:()=>import('./paginas/detalle-sendero/planear/planear').then(m=>m.default),canDeactivate:[cambiosGuard],title:'Planear salida'}]},
{path:'favoritos',component:MisFavoritos,title:'Mis favoritos',canActivate:[favoritosGuard]},
{path:'refugios',loadComponent:()=>import('./paginas/refugios/refugios-page').then(m=>m.RefugiosPage),title:'Refugios'},
{path:'refugios/:id',component:DetalleRefugio,title:'Detalle del refugio',resolve:{refugio:refugioResolver},children:[{path:'',loadComponent:()=>import('./paginas/refugios/refugio-info').then(m=>m.RefugioInfo),title:'Información del refugio'}]},
{path:'regiones/:region',loadComponent:()=>import('./paginas/por-region/por-region').then(m=>m.PorRegion),title:'Senderos por región'},
{path:'contacto',loadComponent:()=>import('./paginas/contacto/contacto').then(m=>m.Contacto),canDeactivate:[cambiosGuard],title:'Contacto'},
{path:'login',loadComponent:()=>import('./paginas/login/login').then(m=>m.Login),title:'Acceso para guías'},
{path:'admin',canActivate:[sesionGuard],loadChildren:()=>import('./admin/admin.routes').then(m=>m.default),title:'Panel de guías'},
{path:'beta',canMatch:[betaGuard],loadComponent:()=>import('./paginas/contacto/contacto').then(m=>m.Contacto),title:'Función beta'},
{path:'inicio',redirectTo:'',pathMatch:'full'},
{path:'no-encontrada',component:NoEncontrada,title:'No encontrado'},
{path:'**',component:NoEncontrada,title:'Página no encontrada'}
];
