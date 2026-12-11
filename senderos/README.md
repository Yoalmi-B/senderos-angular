# Senderos · Proyecto Angular

Aplicación académica del club de montaña Senderos, construida con Angular 21 y organizada según los 11 niveles de la guía «Rutas en Angular 22».

## Requisitos del computador
- Node.js 22.15.0 (el que ya tienes instalado)
- npm 11.8.0
- Angular CLI 21.2.29 (global)

## Primer inicio
Abre CMD dentro de la carpeta `senderos` y ejecuta:

```bash
npm install
ng version
ng serve
```

Abre `http://localhost:4200`.

## Pruebas y compilación
```bash
ng test --watch=false
ng build
```

La salida de producción queda en `dist/senderos/browser/`.

## Recorrido de los 11 niveles
1. Proyecto standalone, arranque `main.ts` → `App`, título y servidor local.
2. Modelos `Sendero`, `Opinion`, `Refugio`, tipos unión y datos tipados.
3. Componentes, inputs/outputs y control de flujo `@if`, `@for`, `@switch` (tarjeta reutilizable).
4. Servicios singleton con `@Injectable`, `inject`, `signal` y `computed` (favoritos, catálogo, recientes).
5. Rutas, menú, `RouterOutlet`, `RouterLink`, títulos, redirección y 404.
6. Parámetro `:id`, consulta `?dificultad=`, `withComponentInputBinding` y ruta por región.
7. Rutas hijas, outlet anidado, `loadComponent` y `loadChildren`.
8. `CanActivate`, `CanMatch`, redirección de sesión y guard de favoritos.
9. `httpResource`, estados de carga/error, JSON estático y resolver con `RedirectCommand`.
10. Formularios validados y `CanDeactivate` para evitar salir con cambios.
11. Pruebas, build, chunks diferidos y configuración de despliegue SPA.

## Adaptaciones necesarias de Angular 22 a Angular 21
- `@Service()` se reemplazó por `@Injectable({ providedIn: 'root' })`, que ofrece el mismo servicio compartido.
- Signal Forms se implementó con `FormsModule`, `ngModel` y signals para conservar compatibilidad con Angular 21. La validación y el guard `CanDeactivate` sí están implementados.
- Se conserva `httpResource`, el router funcional, `withComponentInputBinding`, resolvers, `RedirectCommand`, guards y carga diferida.

## Rutas para probar manualmente
- `/` inicio
- `/senderos` catálogo
- `/senderos?dificultad=alta` filtro
- `/senderos/canon-viento` detalle
- `/senderos/canon-viento/opiniones` y `/senderos/canon-viento/fotos` pestañas diferidas
- `/senderos/canon-viento/planear` formulario y guard de cambios
- `/refugios` refugios desde JSON
- `/regiones/valle-verde` filtro por región
- `/admin` redirige al login si no hay sesión
- `/beta` ruta beta desactivada
- `/cualquier-cosa` página 404

## Nota sobre verificación
Este paquete contiene el código fuente y los comandos de verificación. En el entorno de preparación no fue posible descargar dependencias npm, por lo que no afirmo que `npm install`, `ng test` o `ng build` se hayan ejecutado aquí. Corre esos comandos en el computador de clase y conserva la salida como evidencia. Si aparece un error, comparte la terminal completa para corregirlo.
