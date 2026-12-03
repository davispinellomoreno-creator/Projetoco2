import type { FatorImpacto, Material } from '@/types/material';

export const materiaisMock: Material[] = [
  { id: 'mat-ferro', nome: 'Ferro', categoria: 'FERROSO', precoKg: 0.8, descricao: 'Vergalhões, chapas e peças fundidas.', ativo: true },
  { id: 'mat-aco', nome: 'Aço', categoria: 'FERROSO', precoKg: 1.1, descricao: 'Perfis, estruturas e retalhos industriais.', ativo: true },
  { id: 'mat-aluminio', nome: 'Alumínio', categoria: 'NAO_FERROSO', precoKg: 7.5, descricao: 'Latas, esquadrias, perfis e panelas.', ativo: true },
  { id: 'mat-cobre', nome: 'Cobre', categoria: 'NAO_FERROSO', precoKg: 38, descricao: 'Fios, cabos, tubos e bobinas.', ativo: true },
  { id: 'mat-latao', nome: 'Latão', categoria: 'NAO_FERROSO', precoKg: 24, descricao: 'Torneiras, conexões e válvulas.', ativo: true },
  { id: 'mat-inox', nome: 'Inox', categoria: 'FERROSO', precoKg: 4.5, descricao: 'Pias, tubos, utensílios e equipamentos.', ativo: true },
];

const FONTE = 'Valor de exemplo – fonte a definir';
const VIGENCIA = '2026-01-01';

// TODO: substituir os valores de exemplo por fatores publicados e citar a fonte de cada um.
export const fatoresImpactoMock: FatorImpacto[] = [
  { id: 'fat-1', materialId: 'mat-ferro', co2EvitadoPorTonelada: 1.5, energiaMWhPorTonelada: 3.5, fonte: FONTE, vigenciaInicio: VIGENCIA },
  { id: 'fat-2', materialId: 'mat-aco', co2EvitadoPorTonelada: 1.5, energiaMWhPorTonelada: 3.8, fonte: FONTE, vigenciaInicio: VIGENCIA },
  { id: 'fat-3', materialId: 'mat-aluminio', co2EvitadoPorTonelada: 9, energiaMWhPorTonelada: 14, fonte: FONTE, vigenciaInicio: VIGENCIA },
  { id: 'fat-4', materialId: 'mat-cobre', co2EvitadoPorTonelada: 3, energiaMWhPorTonelada: 8, fonte: FONTE, vigenciaInicio: VIGENCIA },
  { id: 'fat-5', materialId: 'mat-latao', co2EvitadoPorTonelada: 2.5, energiaMWhPorTonelada: 6, fonte: FONTE, vigenciaInicio: VIGENCIA },
  { id: 'fat-6', materialId: 'mat-inox', co2EvitadoPorTonelada: 3, energiaMWhPorTonelada: 5, fonte: FONTE, vigenciaInicio: VIGENCIA },
];
