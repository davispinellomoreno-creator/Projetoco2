import { economiaReciclagemMock } from '@/mocks/economiaReciclagem';
import { fatoresImpactoMock, materiaisMock } from '@/mocks/materiais';
import { entradasMock, lotesMock, saidasMock } from '@/mocks/movimentacoes';
import { fornecedoresMock } from '@/mocks/parceiros';
import type { Material } from '@/types/material';
import type { EconomiaMaterial, ResumoImpacto, UltimaPesagem } from '@/types/publico';
import { calcularImpacto } from '@/utils/calculos';
import { simularLatencia } from './simularLatencia';

/** Consultas da página pública. Não devolvem dados pessoais nem preços. */
export async function obterResumoImpacto(): Promise<ResumoImpacto> {
  await simularLatencia();
  return {
    ...calcularImpacto(saidasMock, lotesMock, fatoresImpactoMock),
    fornecedoresCadastrados: fornecedoresMock.length,
  };
}

export async function obterUltimaPesagem(): Promise<UltimaPesagem | null> {
  await simularLatencia();
  const entrada = entradasMock
    .filter((e) => e.status === 'CONFIRMADA')
    .sort((a, b) => b.data.localeCompare(a.data))[0];
  const item = entrada?.itens[entrada.itens.length - 1];
  const material = materiaisMock.find((m) => m.id === item?.materialId);
  const fornecedor = fornecedoresMock.find((f) => f.id === entrada?.fornecedorId);
  if (!entrada || !item || !material || !fornecedor) return null;

  return {
    codigo: entrada.codigo,
    data: entrada.data,
    tipoFornecedor: fornecedor.tipo,
    material: material.nome,
    pesoBruto: item.pesoBruto,
    tara: item.tara,
    descontoPercentual: item.descontoPercentual,
    pesoLiquido: item.pesoLiquido,
  };
}

export async function listarEconomiaReciclagem(): Promise<EconomiaMaterial[]> {
  await simularLatencia();
  return economiaReciclagemMock;
}

export type MaterialPublico = Pick<Material, 'id' | 'nome' | 'categoria' | 'descricao'>;

export async function listarMateriaisAceitos(): Promise<MaterialPublico[]> {
  await simularLatencia();
  return materiaisMock
    .filter((m) => m.ativo)
    .map(({ id, nome, categoria, descricao }) => ({ id, nome, categoria, descricao }));
}
