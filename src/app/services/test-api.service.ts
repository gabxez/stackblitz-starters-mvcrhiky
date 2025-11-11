import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type EnergiaTipo = 'Solar' | 'Eólica' | 'Biomassa' | 'Hídrica' | 'Geotérmica' | 'Resíduos';

export interface Noticia {
  id: string; titulo: string; resumo: string; fonte: string; url?: string; data: string;
}

export interface EmpresaVerde {
  id: string;
  nome: string;
  tipo: EnergiaTipo;
  descricao: string;
  lat: number;
  lon: number;
}

@Injectable({ providedIn: 'root' })
export class FakeApiService {

  getMatrizAtual(): Observable<{labels: EnergiaTipo[]; valores: number[]}> {
    return of({
      labels: ['Solar','Eólica','Biomassa','Hídrica','Geotérmica','Resíduos'],
      valores: [22, 28, 8, 36, 2, 4] // % simulados
    });
  }

  getSerieHistoricaRenovaveis(): Observable<{anos:number[]; renovaveis:number[]; naoRenovaveis:number[]}> {
    const anos = [2016,2018,2020,2022,2024];
    const renov = [39, 42, 46, 51, 56];
    const nao = renov.map(v => 100 - v);
    return of({ anos, renovaveis: renov, naoRenovaveis: nao });
  }

  getCuriosidades(): Observable<string[]> {
    return of([
      'Cada 1 kWp fotovoltaico pode gerar ~100–160 kWh/mês no Brasil, dependendo da região.',
      'Turbinas eólicas modernas aproveitam ventos a partir de ~3 m/s e podem desligar acima de 25 m/s por segurança.',
      'Biomassa aproveita resíduos agroindustriais e urbanos para gerar energia e reduzir aterros.',
      'Energia geotérmica é estável (base-load), porém depende de gradiente térmico local.'
    ]);
  }

  getNoticias(): Observable<Noticia[]> {
    return of([
      { id:'n1', titulo:'Nova usina solar distribuída em SP',
        resumo:'Projeto-piloto amplia acesso à geração compartilhada para residências de baixa renda.',
        fonte:'Simulado', data:'2025-08-15' },
      { id:'n2', titulo:'Parque eólico offshore em estudo',
        resumo:'Pesquisa avalia potencial offshore no litoral nordestino e impactos ambientais.',
        fonte:'Simulado', data:'2025-07-20' },
      { id:'n3', titulo:'Resíduos viram energia',
        resumo:'Cidade adota usina de biogás a partir de aterro sanitário, reduzindo metano.',
        fonte:'Simulado', data:'2025-06-02' }
    ]);
  }

  getEmpresas(): Observable<EmpresaVerde[]> {
    return of([
      { id:'e1', nome:'Sol&Vida', tipo:'Solar', descricao:'Instalação residencial e comercial', lat:-23.5329, lon:-46.7910 },
      { id:'e2', nome:'Ventos do Sul', tipo:'Eólica', descricao:'Projetos e manutenção', lat:-12.9777, lon:-38.5016 },
      { id:'e3', nome:'BioPower', tipo:'Biomassa', descricao:'Soluções industriais', lat:-22.9068, lon:-43.1729 },
      { id:'e4', nome:'Hidro+Labs', tipo:'Hídrica', descricao:'PCHs e estudos', lat:-19.9167, lon:-43.9345 },
      { id:'e5', nome:'GeoFlux', tipo:'Geotérmica', descricao:'Aquecimento e trocadores', lat:-23.5505, lon:-46.6333 },
      { id:'e6', nome:'EcoResíduos', tipo:'Resíduos', descricao:'Biogás e compostagem', lat:-25.4284, lon:-49.2733 }
    ]);
  }
}
