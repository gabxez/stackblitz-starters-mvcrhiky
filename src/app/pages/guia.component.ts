import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type GuiaItem = {
  nome: string; icone: string; comoFunciona: string;
  vantagens: string[]; limitacoes: string[];
};

@Component({
  selector: 'app-guia',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Guia de Energias Renováveis 🌬️</h1>
    <div class="grid">
      <div class="card" *ngFor="let g of guia">
        <div style="display:flex; align-items:center; gap:12px;">
          <span class="badge">{{ g.icone }}</span>
          <h3 style="margin:0">{{ g.nome }}</h3>
        </div>
        <p>{{ g.comoFunciona }}</p>

        <div class="grid grid-2">
          <div class="card">
            <strong>Vantagens</strong>
            <ul><li *ngFor="let v of g.vantagens">• {{ v }}</li></ul>
          </div>
          <div class="card">
            <strong>Limitações</strong>
            <ul><li *ngFor="let l of g.limitacoes">• {{ l }}</li></ul>
          </div>
        </div>
      </div>
    </div>
  `
})
export class GuiaComponent {
  guia: GuiaItem[] = [
    {
      nome: 'Solar Fotovoltaica', icone: '☀️',
      comoFunciona: 'Painéis convertem luz solar em eletricidade por efeito fotovoltaico.',
      vantagens: ['Baixa manutenção', 'Geração no local de consumo', 'Escalável (residencial a usinas)'],
      limitacoes: ['Intermitência (noite/nuvens)', 'Área de telhado', 'Sombras reduzem rendimento']
    },
    {
      nome: 'Eólica', icone: '🌀',
      comoFunciona: 'Turbinas convertem energia cinética do vento em eletricidade.',
      vantagens: ['Alto fator de capacidade em regiões ventosas', 'Baixa emissão'],
      limitacoes: ['Variabilidade do vento', 'Ruído/visual', 'Requer avaliação ambiental']
    },
    {
      nome: 'Biomassa', icone: '🌱',
      comoFunciona: 'Queima/fermentação de resíduos orgânicos gera calor/biogás para eletricidade.',
      vantagens: ['Aproveita resíduos', 'Reduz metano de aterros', 'Geração despachável'],
      limitacoes: ['Logística de suprimento', 'Emissões se não controladas', 'Cinzas/resíduos']
    },
    {
      nome: 'Hídrica', icone: '💧',
      comoFunciona: 'Queda d’água move turbinas acopladas a geradores.',
      vantagens: ['Madura e eficiente', 'Possível armazenamento (reservatórios)'],
      limitacoes: ['Impacto ecossistêmico', 'Dependência hidrológica']
    },
    {
      nome: 'Geotérmica', icone: '🌋',
      comoFunciona: 'Calor do subsolo aquece fluido para acionar turbina ou aquecimento direto.',
      vantagens: ['Base-load estável', 'Pegada pequena'],
      limitacoes: ['Recurso localizado', 'Alto CAPEX de perfuração']
    }
  ];
}
