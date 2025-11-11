// Mapeia faixas de CEP (2 primeiros dígitos) para UF (simplificado)
const CEP_UF: Record<string,string> = {
  '01':'SP','02':'SP','03':'SP','04':'SP','05':'SP','06':'SP','07':'SP','08':'SP','09':'SP',
  '10':'RJ','11':'RJ','12':'RJ','13':'RJ','14':'RJ',
  '20':'MG','30':'MG',
  '40':'BA','41':'BA','42':'BA','43':'BA','44':'BA',
  '50':'PE','51':'PE',
  '60':'CE','61':'CE',
  '70':'DF','71':'DF',
  '80':'PR','81':'PR','82':'PR',
  '90':'RS','91':'RS',
  '65':'MA','68':'AC','69':'AM','66':'PA','67':'MS','64':'PI','59':'RN','58':'PB','57':'AL','56':'SE',
  '62':'GO','63':'TO','72':'RO','77':'RR','78':'MT','79':'AP'
};

// PSH (Peak Sun Hours) médio/dia e tarifa média R$/kWh (valores didáticos/simulados)
export const UF_PARAMS: Record<string,{psh:number; tarifa:number}> = {
  'SP': { psh: 4.8, tarifa: 0.95 },
  'RJ': { psh: 5.1, tarifa: 1.05 },
  'MG': { psh: 5.4, tarifa: 0.92 },
  'BA': { psh: 5.6, tarifa: 0.88 },
  'PE': { psh: 5.7, tarifa: 0.90 },
  'CE': { psh: 5.8, tarifa: 0.85 },
  'DF': { psh: 5.6, tarifa: 0.94 },
  'PR': { psh: 4.7, tarifa: 0.98 },
  'RS': { psh: 4.5, tarifa: 0.99 },
  'PA': { psh: 4.9, tarifa: 0.89 },
  'AM': { psh: 4.6, tarifa: 0.86 },
  'MS': { psh: 5.2, tarifa: 0.93 },
  'MT': { psh: 5.5, tarifa: 0.91 },
  'GO': { psh: 5.5, tarifa: 0.92 },
  'TO': { psh: 5.7, tarifa: 0.89 },
  'RO': { psh: 5.1, tarifa: 0.90 },
  'RR': { psh: 5.5, tarifa: 0.87 },
  'AP': { psh: 5.2, tarifa: 0.88 },
  'PI': { psh: 5.8, tarifa: 0.87 },
  'RN': { psh: 5.8, tarifa: 0.90 },
  'PB': { psh: 5.7, tarifa: 0.89 },
  'AL': { psh: 5.6, tarifa: 0.89 },
  'SE': { psh: 5.6, tarifa: 0.90 },
  'MA': { psh: 5.6, tarifa: 0.89 },
  'BAZ': { psh: 5.2, tarifa: 0.92 } // fallback
};

export function cepToUF(cep: string): string {
  const d2 = (cep||'').replace(/\D/g,'').slice(0,2);
  return CEP_UF[d2] || 'SP';
}

export function estimarSistema(contaMensal: number, cep: string) {
  const uf = cepToUF(cep);
  const params = UF_PARAMS[uf] || UF_PARAMS['SP'];
  const psh = params.psh;
  const tarifa = params.tarifa;

  // Consumo mensal estimado em kWh:
  const consumoKWh = contaMensal / tarifa;

  // Geração mensal por kWp ~ PSH * 30 * PR (PR ~ 0.8)
  const geracaoPorKwp = psh * 30 * 0.8;

  // Tamanho do sistema (kWp)
  const kwp = Math.max( (consumoKWh / geracaoPorKwp), 0.5);

  // Custo por kWp (simulado)
  const custoPorKwp = 4500; // R$/kWp (demonstrativo)
  const custoTotal = kwp * custoPorKwp;

  // Economia mensal (assumindo compensação ~90% da conta)
  const economiaMensal = contaMensal * 0.9;

  // Payback em meses
  const paybackMeses = Math.max(custoTotal / economiaMensal, 1);

  return {
    uf, psh, tarifa,
    consumoKWh: Number(consumoKWh.toFixed(0)),
    kwp: Number(kwp.toFixed(2)),
    custoTotal: Number(custoTotal.toFixed(0)),
    economiaMensal: Number(economiaMensal.toFixed(0)),
    paybackMeses: Number(paybackMeses.toFixed(1))
  };
}
