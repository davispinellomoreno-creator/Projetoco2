import type { TotaisImpacto } from './certificado';
import type { TipoFornecedor } from './parceiros';

export interface ResumoImpacto extends TotaisImpacto {
  fornecedoresCadastrados: number;
}

/** Última pesagem sem dados que identifiquem o fornecedor. */
export interface UltimaPesagem {
  codigo: string;
  data: string;
  tipoFornecedor: TipoFornecedor;
  material: string;
  pesoBruto: number;
  tara: number;
  descontoPercentual: number;
  pesoLiquido: number;
}

export interface EconomiaMaterial {
  id: string;
  nome: string;
  /** Economia de energia em relação à produção primária, em %. */
  economiaEnergiaPercentual: number;
  descricao: string;
  fonte: string;
}
