export type CategoriaMaterial = 'FERROSO' | 'NAO_FERROSO';

export interface Material {
  id: string;
  nome: string;
  categoria: CategoriaMaterial;
  /** Preço de compra em R$ por kg. */
  precoKg: number;
  descricao: string;
  ativo: boolean;
}

export interface HistoricoPreco {
  id: string;
  materialId: string;
  precoAnterior: number;
  precoNovo: number;
  alteradoEm: string;
  usuarioId: string;
}

export interface FatorImpacto {
  id: string;
  materialId: string;
  /** Toneladas de CO₂ equivalente evitadas por tonelada reciclada. */
  co2EvitadoPorTonelada: number;
  /** MWh de energia economizada por tonelada reciclada. */
  energiaMWhPorTonelada: number;
  fonte: string;
  /** Data (ISO) a partir da qual o fator vale. */
  vigenciaInicio: string;
}

export type DadosFatorImpacto = Omit<FatorImpacto, 'id'>;
