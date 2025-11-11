import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { estimarSistema } from '../services/cep-utils';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h1>Calculadora de Economia Solar 🧮</h1>
    <div class="card">
      <form [formGroup]="form" (ngSubmit)="calcular()" class="grid grid-2">
        <div>
          <label>Valor médio da sua conta (R$)</label>
          <input type="number" min="50" step="1" placeholder="Ex.: 250"
                 formControlName="conta" required />
          <div class="small" *ngIf="form.controls.conta.invalid && form.controls.conta.touched">
            Informe um valor válido (≥ 50).
          </div>
        </div>

        <div>
          <label>CEP</label>
          <input type="text" placeholder="Ex.: 06000-000" formControlName="cep" required />
          <div class="small" *ngIf="form.controls.cep.invalid && form.controls.cep.touched">
            CEP com ao menos 5 dígitos.
          </div>
        </div>

        <div style="grid-column: 1 / -1; display:flex; gap:12px; align-items:center">
          <button class="btn" [disabled]="form.invalid">Calcular</button>
          <span class="small">Estimativas ilustrativas (PSH e tarifas simuladas por UF).</span>
        </div>
      </form>
    </div>

    <div class="grid" *ngIf="resultado">
      <div class="card">
        <h3>Resumo</h3>
        <div class="grid grid-2">
          <div><div class="small">UF estimada</div><div class="kpi">{{resultado.uf}}</div></div>
          <div><div class="small">PSH (h/dia)</div><div class="kpi">{{resultado.psh}}</div></div>
          <div><div class="small">Tarifa (R$/kWh)</div><div class="kpi">{{resultado.tarifa | number:'1.2-2'}}</div></div>
          <div><div class="small">Consumo (kWh/mês)</div><div class="kpi">{{resultado.consumoKWh}}</div></div>
        </div>
      </div>

      <div class="card">
        <h3>Sistema sugerido</h3>
        <div class="grid grid-2">
          <div><div class="small">Potência (kWp)</div><div class="kpi">{{resultado.kwp}}</div></div>
          <div><div class="small">Custo estimado (R$)</div><div class="kpi">{{resultado.custoTotal | number:'1.0-0'}}</div></div>
          <div><div class="small">Economia mensal (R$)</div><div class="kpi">{{resultado.economiaMensal | number:'1.0-0'}}</div></div>
          <div><div class="small">Payback (meses)</div><div class="kpi">{{resultado.paybackMeses}}</div></div>
        </div>
        <p class="small">Observação: valores são demonstrativos para o vídeo. Para projeto real, usar dados oficiais e vistoria técnica.</p>
      </div>
    </div>
  `
})
export class CalculadoraComponent {
  form = this.fb.group({
    conta: [250, [Validators.required, Validators.min(50)]],
    cep: ['06000-000', [Validators.required, Validators.minLength(5)]]
  });

  resultado: ReturnType<typeof estimarSistema> | null = null;

  constructor(private fb: FormBuilder) {}

  calcular() {
    const conta = Number(this.form.value.conta);
    const cep = String(this.form.value.cep);
    if (this.form.valid) {
      this.resultado = estimarSistema(conta, cep);
    } else {
      this.resultado = null;
      this.form.markAllAsTouched();
    }
  }
}
