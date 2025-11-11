import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FakeApiService } from '../services/fake-api.service';

// usar Chart global (CDN)
declare const Chart: any;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1 style="margin:8px 0">Dashboard de Energias Limpas ☀️</h1>
    <div class="grid grid-2">
      <div class="card">
        <h3>Matriz energética – participação por fonte</h3>
        <canvas #pie></canvas>
        <p class="small">Dados simulados para fins didáticos.</p>
      </div>
      <div class="card">
        <h3>Evolução % renováveis x não-renováveis</h3>
        <canvas #line></canvas>
        <p class="small">Tendência ilustrativa (2016–2024).</p>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('pie') pieRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('line') lineRef!: ElementRef<HTMLCanvasElement>;
  noticias: any[] = [];
  curiosidades: string[] = [];
  private pieChart?: any;
  private lineChart?: any;

  constructor(private api: FakeApiService) {}

  ngOnInit(): void {
    this.api.getNoticias().subscribe(v => this.noticias = v);
    this.api.getCuriosidades().subscribe(v => this.curiosidades = v);
  }

  ngAfterViewInit(): void {
    this.api.getMatrizAtual().subscribe(({labels, valores}) => {
      this.pieChart = new Chart(this.pieRef.nativeElement, {
        type: 'doughnut',
        data: { labels, datasets: [{ data: valores }] },
        options: { plugins: { legend: { position: 'bottom' } } }
      });
    });

    this.api.getSerieHistoricaRenovaveis().subscribe(({anos, renovaveis, naoRenovaveis}) => {
      this.lineChart = new Chart(this.lineRef.nativeElement, {
        type: 'line',
        data: {
          labels: anos,
          datasets: [
            { label: '% Renováveis', data: renovaveis },
            { label: '% Não Renováveis', data: naoRenovaveis }
          ]
        },
        options: { plugins: { legend: { position: 'bottom' } }, scales: { y: { min: 0, max: 100 } } }
      });
    });
  }

  ngOnDestroy(): void {
    this.pieChart?.destroy();
    this.lineChart?.destroy();
  }
}
