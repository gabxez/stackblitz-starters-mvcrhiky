import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="nav">
      <span class="badge">Renova+</span>
      <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
      <a routerLink="/guia" routerLinkActive="active">Guia</a>
      <a routerLink="/calculadora" routerLinkActive="active">Calculadora Solar</a>
      <a routerLink="/mapa" routerLinkActive="active">Mapa</a>
      <span style="margin-left:auto" class="small">SPA Angular • Dados simulados</span>
    </nav>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
