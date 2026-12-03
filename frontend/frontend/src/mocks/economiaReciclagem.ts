import type { EconomiaMaterial } from '@/types/publico';

// TODO: conferir cada percentual e citar a fonte (publicação, ano e link) no campo "fonte".
export const economiaReciclagemMock: EconomiaMaterial[] = [
  { id: 'aluminio', nome: 'Alumínio', economiaEnergiaPercentual: 95, descricao: 'Pode ser reciclado repetidas vezes e dispensa uma nova extração de bauxita.', fonte: 'a definir' },
  { id: 'aco-ferro', nome: 'Aço e ferro', economiaEnergiaPercentual: 60, descricao: 'A sucata volta às siderúrgicas e reduz o consumo de minério de ferro.', fonte: 'a definir' },
  { id: 'cobre', nome: 'Cobre', economiaEnergiaPercentual: 85, descricao: 'Mantém a condutividade depois de refinado e reduz a mineração.', fonte: 'a definir' },
];
