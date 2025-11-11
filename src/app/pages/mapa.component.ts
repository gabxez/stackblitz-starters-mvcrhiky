import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FakeApiService, EmpresaVerde, EnergiaTipo } from '../services/fake-api.service';

// Leaflet vem da CDN (index.html). Sem tipos.
declare const L: any;

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Mapa de Empresas Verdes 🗺️</h1>

    <div class="card" style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
      <label>Filtrar por tipo:</label>
      <button class="btn" (click)="aplicarFiltro(null)">Todas</button>
      <button class="btn" *ngFor="let t of tipos" (click)="aplicarFiltro(t)">{{t}}</button>
      <span class="small" *ngIf="filtro">Filtrando: <strong>{{filtro}}</strong></span>
    </div>

    <div id="map" class="map card"></div>
    <p class="small">Arraste/zoom no mapa. Clique nos marcadores para ver detalhes.</p>
  `
})
export class MapaComponent implements OnInit, OnDestroy {
  private map!: any;              // <— antes era L.Map
  private markers: any[] = [];    // <— antes era L.Marker[]
  empresas: EmpresaVerde[] = [];
  tipos: EnergiaTipo[] = ['Solar','Eólica','Biomassa','Hídrica','Geotérmica','Resíduos'];
  filtro: EnergiaTipo | null = null;

  constructor(private api: FakeApiService) {}

  ngOnInit(): void {
    this.map = L.map('map', { zoomControl: true }).setView([-23.55, -46.63], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { attribution: '© OpenStreetMap' }).addTo(this.map);

    this.api.getEmpresas().subscribe(list => {
      this.empresas = list;
      this.renderMarkers();
    });
  }

  aplicarFiltro(tipo: EnergiaTipo | null) {
    this.filtro = tipo;
    this.renderMarkers();
  }

  private renderMarkers() {
    this.markers.forEach(m => m.remove());
    this.markers = [];

    const data = this.filtro ? this.empresas.filter(e => e.tipo === this.filtro) : this.empresas;

    data.forEach(e => {
      const m = L.marker([e.lat, e.lon], {
        title: e.nome,
        icon: L.icon({
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
          iconAnchor: [12, 41]
        })
      }).addTo(this.map);
      m.bindPopup(`<b>${e.nome}</b><br>${e.tipo}<br><span class="small">${e.descricao}</span>`);
      this.markers.push(m);
    });

    if (data.length) {
      const group = L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.2));
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
