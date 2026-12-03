import type { Comprador, Fornecedor } from '@/types/parceiros';

// Dados fictícios.
function fornecedor(n: number, tipo: Fornecedor['tipo'], nome: string, ativo = true): Fornecedor {
  return {
    id: `for-${n}`,
    tipo,
    nome,
    documento: String(n).padStart(tipo === 'EMPRESA' ? 14 : 11, '0'),
    telefone: `7100000000${n}`.slice(0, 11),
    endereco: 'Salvador – BA',
    ativo,
    criadoEm: '2026-01-10T09:00:00',
  };
}

export const fornecedoresMock: Fornecedor[] = [
  fornecedor(1, 'CATADOR', 'Fornecedor Exemplo 1'),
  fornecedor(2, 'CATADOR', 'Fornecedor Exemplo 2'),
  fornecedor(3, 'PESSOA_FISICA', 'Fornecedor Exemplo 3'),
  fornecedor(4, 'EMPRESA', 'Oficina Exemplo Ltda.'),
  fornecedor(5, 'EMPRESA', 'Construtora Exemplo Ltda.'),
  fornecedor(6, 'CATADOR', 'Fornecedor Exemplo 6', false),
];

export const compradoresMock: Comprador[] = [
  { id: 'com-1', nome: 'Siderúrgica Exemplo S.A.', documento: '00000000000101', telefone: '7100000001', email: 'compras@siderurgica.example', endereco: 'Camaçari – BA', ativo: true, criadoEm: '2026-01-12T09:00:00' },
  { id: 'com-2', nome: 'Fundição Exemplo Ltda.', documento: '00000000000202', telefone: '7100000002', email: 'compras@fundicao.example', endereco: 'Simões Filho – BA', ativo: true, criadoEm: '2026-01-15T09:00:00' },
];
