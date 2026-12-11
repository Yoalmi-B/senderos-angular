
import { Component, input } from '@angular/core';
import {
  RouterLink,
  RouterOutlet,
  RouterLinkActive
} from '@angular/router';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-detalle-refugio',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  template: `
    <a class="back-link" routerLink="/refugios">
      ← Volver a refugios
    </a>

    <section class="detail-hero">
      <p class="eyebrow">ALOJAMIENTO DEL CLUB</p>
      <h2>{{ refugio().nombre }}</h2>
      <p>{{ refugio().descripcion }}</p>

      <div class="hero-stats">
        <span><b>{{ refugio().capacidad }}</b> personas</span>
        <span><b>{{ refugio().tieneAgua ? 'Sí' : 'No' }}</b> agua</span>
      </div>
    </section>

    <nav class="tabs">
      <a
        routerLink="."
        routerLinkActive="selected"
        [routerLinkActiveOptions]="{ exact: true }"
      >
        Información
      </a>
    </nav>

    <router-outlet />
  `
})
export class DetalleRefugio {
  readonly refugio = input.required<Refugio>();
}
