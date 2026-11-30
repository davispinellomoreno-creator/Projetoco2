/** Quem vende sucata para a empresa. */
export type TipoFornecedor = 'CATADOR' | 'PESSOA_FISICA' | 'EMPRESA';

export interface Fornecedor {
  id: string;
  tipo: TipoFornecedor;
  nome: string;
  /** CPF (11 dígitos) ou CNPJ (14 dígitos), somente números. */
  documento: string;
  /** Somente números, com DDD. */
  telefone: string;
  endereco: string;
  ativo: boolean;
  criadoEm: string;
}

export type DadosFornecedor = Omit<Fornecedor, 'id' | 'ativo' | 'criadoEm'>;

/** Quem compra o material reciclado (siderúrgicas, fundições, indústrias). */
export interface Comprador {
  id: string;
  /** Razão social ou nome. */
  nome: string;
  /** CPF (11 dígitos) ou CNPJ (14 dígitos), somente números. */
  documento: string;
  telefone: string;
  email: string;
  endereco: string;
  ativo: boolean;
  criadoEm: string;
}

export type DadosComprador = Omit<Comprador, 'id' | 'ativo' | 'criadoEm'>;
