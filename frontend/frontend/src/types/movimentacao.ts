export type StatusEntrada = 'CONFIRMADA' | 'ESTORNADA';

export interface ItemEntrada {
  id: string;
  materialId: string;
  /** Pesos em kg. */
  pesoBruto: number;
  tara: number;
  /** (pesoBruto − tara) × (1 − descontoPercentual / 100) */
  pesoLiquido: number;
  /** 0 a 100. */
  descontoPercentual: number;
  motivoDesconto?: string;
  precoKgAplicado: number;
  /** pesoLiquido × precoKgAplicado */
  valor: number;
  /** Lote em que o item foi armazenado. */
  loteId: string;
}

export interface Entrada {
  id: string;
  /** Código legível, ex.: ENT-000123. */
  codigo: string;
  fornecedorId: string;
  data: string;
  usuarioId: string;
  itens: ItemEntrada[];
  status: StatusEntrada;
  justificativaEstorno?: string;
  estornadaEm?: string;
  estornadaPorId?: string;
}

/** Item informado no formulário, antes dos cálculos. */
export interface NovoItemEntrada {
  materialId: string;
  pesoBruto: number;
  tara: number;
  descontoPercentual: number;
  motivoDesconto?: string;
}

export interface NovaEntrada {
  fornecedorId: string;
  itens: NovoItemEntrada[];
}

export type StatusLote = 'ABERTO' | 'FECHADO' | 'VENDIDO';

export interface OrigemLote {
  entradaId: string;
  itemId: string;
  fornecedorId: string;
  /** kg que o item contribuiu para o lote. */
  peso: number;
  data: string;
}

export interface Lote {
  id: string;
  /** Código legível, ex.: LT-2026-0007. */
  codigo: string;
  materialId: string;
  /** kg recebidos (descontados os estornos). */
  pesoTotal: number;
  /** kg ainda não vendidos. */
  pesoDisponivel: number;
  status: StatusLote;
  entradasOrigem: OrigemLote[];
  abertoEm: string;
  fechadoEm?: string;
}

export interface LoteSaida {
  loteId: string;
  /** kg retirados deste lote. */
  peso: number;
}

export interface Saida {
  id: string;
  /** Código legível, ex.: SAI-000045. */
  codigo: string;
  compradorId: string;
  lotes: LoteSaida[];
  /** kg totais vendidos. */
  peso: number;
  notaFiscal: string;
  data: string;
  usuarioId: string;
}

export interface NovaSaida {
  compradorId: string;
  lotes: LoteSaida[];
  notaFiscal: string;
}
