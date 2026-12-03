import type { TotaisImpacto } from '@/types/certificado';
import type { FatorImpacto } from '@/types/material';
import type { Lote, Saida } from '@/types/movimentacao';

export function calcularPesoLiquido(pesoBruto: number, tara: number, descontoPercentual: number): number {
  return (pesoBruto - tara) * (1 - descontoPercentual / 100);
}

/** Fator vigente do material na data da saída. */
function fatorVigente(fatores: FatorImpacto[], materialId: string, data: string) {
  return fatores
    .filter((f) => f.materialId === materialId && f.vigenciaInicio.slice(0, 10) <= data.slice(0, 10))
    .sort((a, b) => b.vigenciaInicio.localeCompare(a.vigenciaInicio))[0];
}

/** Impacto só sobre saídas: peso vendido (t) × fator do material. */
export function calcularImpacto(saidas: Saida[], lotes: Lote[], fatores: FatorImpacto[]): TotaisImpacto {
  const totais: TotaisImpacto = { toneladasRecicladas: 0, co2Evitado: 0, energiaMWh: 0 };

  for (const saida of saidas) {
    for (const item of saida.lotes) {
      const toneladas = item.peso / 1000;
      totais.toneladasRecicladas += toneladas;

      const lote = lotes.find((l) => l.id === item.loteId);
      const fator = lote && fatorVigente(fatores, lote.materialId, saida.data);
      if (fator) {
        totais.co2Evitado += toneladas * fator.co2EvitadoPorTonelada;
        totais.energiaMWh += toneladas * fator.energiaMWhPorTonelada;
      }
    }
  }
  return totais;
}
