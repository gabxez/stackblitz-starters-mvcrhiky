import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes, withComponentInputBinding } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { DashboardComponent } from './app/pages/dashboard.component';
import { GuiaComponent } from './app/pages/guia.component';
import { CalculadoraComponent } from './app/pages/calculadora.component';
import { MapaComponent } from './app/pages/mapa.component';


const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
  { path: 'guia', component: GuiaComponent, title: 'Guia' },
  { path: 'calculadora', component: CalculadoraComponent, title: 'Calculadora Solar' },
  { path: 'mapa', component: MapaComponent, title: 'Mapa de Empresas' },
  { path: '**', redirectTo: 'dashboard' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideAnimations()
  ]
}).catch(err => console.error(err));
