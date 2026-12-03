import type { Entrada, ItemEntrada, Lote, Saida } from '@/types/movimentacao';
import { calcularPesoLiquido } from '@/utils/calculos';
import { materiaisMock } from './materiais';

const idLote = (materialId: string) => materialId.replace('mat-', 'lot-');

function item(id: string, materialId: string, pesoBruto: number, tara: number, descontoPercentual = 0): ItemEntrada {
  const precoKgAplicado = materiaisMock.find((m) => m.id === materialId)?.precoKg ?? 0;
  const pesoLiquido = calcularPesoLiquido(pesoBruto, tara, descontoPercentual);
  return {
    id,
    materialId,
    pesoBruto,
    tara,
    descontoPercentual,
    motivoDesconto: descontoPercentual > 0 ? 'Impurezas' : undefined,
    pesoLiquido,
    precoKgAplicado,
    valor: pesoLiquido * precoKgAplicado,
    loteId: idLote(materialId),
  };
}

export const entradasMock: Entrada[] = [
  { id: 'ent-1', codigo: 'ENT-000001', fornecedorId: 'for-4', data: '2026-08-04T09:20:00', usuarioId: 'usr-3', status: 'CONFIRMADA', itens: [item('i1', 'mat-ferro', 22000, 8000), item('i2', 'mat-aluminio', 4200, 200)] },
  { id: 'ent-2', codigo: 'ENT-000002', fornecedorId: 'for-5', data: '2026-09-11T14:05:00', usuarioId: 'usr-3', status: 'CONFIRMADA', itens: [item('i3', 'mat-aco', 28000, 8000, 5), item('i4', 'mat-cobre', 1300, 100)] },
  { id: 'ent-3', codigo: 'ENT-000003', fornecedorId: 'for-3', data: '2026-10-08T10:40:00', usuarioId: 'usr-3', status: 'CONFIRMADA', itens: [item('i5', 'mat-inox', 2600, 100), item('i6', 'mat-latao', 900, 50)] },
  { id: 'ent-4', codigo: 'ENT-000004', fornecedorId: 'for-2', data: '2026-11-26T16:10:00', usuarioId: 'usr-3', status: 'ESTORNADA', justificativaEstorno: 'Material lançado incorretamente.', estornadaEm: '2026-11-26T16:30:00', estornadaPorId: 'usr-2', itens: [item('i7', 'mat-cobre', 80, 5)] },
  { id: 'ent-5', codigo: 'ENT-000005', fornecedorId: 'for-1', data: '2026-11-25T11:15:00', usuarioId: 'usr-3', status: 'CONFIRMADA', itens: [item('i8', 'mat-aluminio', 152, 12, 2)] },
];

export const saidasMock: Saida[] = [
  { id: 'sai-1', codigo: 'SAI-000001', compradorId: 'com-1', data: '2026-09-18T09:00:00', usuarioId: 'usr-2', notaFiscal: '000101', peso: 12000, lotes: [{ loteId: 'lot-ferro', peso: 12000 }] },
  { id: 'sai-2', codigo: 'SAI-000002', compradorId: 'com-1', data: '2026-10-15T09:30:00', usuarioId: 'usr-2', notaFiscal: '000102', peso: 16000, lotes: [{ loteId: 'lot-aco', peso: 16000 }] },
  { id: 'sai-3', codigo: 'SAI-000003', compradorId: 'com-2', data: '2026-10-22T13:00:00', usuarioId: 'usr-2', notaFiscal: '000103', peso: 4500, lotes: [{ loteId: 'lot-aluminio', peso: 3500 }, { loteId: 'lot-cobre', peso: 1000 }] },
  { id: 'sai-4', codigo: 'SAI-000004', compradorId: 'com-2', data: '2026-11-12T15:20:00', usuarioId: 'usr-2', notaFiscal: '000104', peso: 2000, lotes: [{ loteId: 'lot-inox', peso: 1500 }, { loteId: 'lot-latao', peso: 500 }] },
];

/** Um lote por material, montado a partir das entradas confirmadas e das saídas. */
export const lotesMock: Lote[] = materiaisMock.map((material, indice) => {
  const loteId = idLote(material.id);
  const entradasOrigem = entradasMock
    .filter((entrada) => entrada.status === 'CONFIRMADA')
    .flatMap((entrada) =>
      entrada.itens
        .filter((i) => i.loteId === loteId)
        .map((i) => ({ entradaId: entrada.id, itemId: i.id, fornecedorId: entrada.fornecedorId, peso: i.pesoLiquido, data: entrada.data })),
    );
  const pesoTotal = entradasOrigem.reduce((soma, origem) => soma + origem.peso, 0);
  const vendido = saidasMock
    .flatMap((saida) => saida.lotes)
    .filter((l) => l.loteId === loteId)
    .reduce((soma, l) => soma + l.peso, 0);

  return {
    id: loteId,
    codigo: `LT-2026-${String(indice + 1).padStart(4, '0')}`,
    materialId: material.id,
    pesoTotal,
    pesoDisponivel: pesoTotal - vendido,
    status: 'ABERTO',
    entradasOrigem,
    abertoEm: entradasOrigem[0].data,
  };
});
