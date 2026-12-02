import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Award,
  Boxes,
  Factory,
  FileText,
  LayoutDashboard,
  Leaf,
  Package,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Perfil } from '@/types/usuario';

export type GrupoMenu = 'Operação' | 'Gestão' | 'Administração';

export interface ItemNavegacao {
  caminho: string;
  titulo: string;
  icone: LucideIcon;
  grupo: GrupoMenu;
  /** Perfis que podem ver o item no menu e abrir a rota. */
  perfis: readonly Perfil[];
}

const GESTAO: readonly Perfil[] = ['GESTOR', 'ADMIN'];
const SOMENTE_ADMIN: readonly Perfil[] = ['ADMIN'];

/**
 * Fonte única das permissões (regras do CLAUDE.md):
 * BALANCEIRO só entradas; GESTOR entradas, estoque, saídas, dashboard, relatórios e
 * certificados; ADMIN tudo. O menu e as rotas protegidas leem esta lista.
 */
export const NAVEGACAO = [
  { caminho: '/app/dashboard', titulo: 'Dashboard', icone: LayoutDashboard, grupo: 'Gestão', perfis: GESTAO },
  { caminho: '/app/entradas', titulo: 'Entradas', icone: ArrowDownToLine, grupo: 'Operação', perfis: ['BALANCEIRO', 'GESTOR', 'ADMIN'] },
  { caminho: '/app/estoque', titulo: 'Estoque e lotes', icone: Boxes, grupo: 'Operação', perfis: GESTAO },
  { caminho: '/app/saidas', titulo: 'Saídas', icone: ArrowUpFromLine, grupo: 'Operação', perfis: GESTAO },
  { caminho: '/app/relatorios', titulo: 'Relatórios', icone: FileText, grupo: 'Gestão', perfis: GESTAO },
  { caminho: '/app/certificados', titulo: 'Certificados', icone: Award, grupo: 'Gestão', perfis: GESTAO },
  { caminho: '/app/fornecedores', titulo: 'Fornecedores', icone: Truck, grupo: 'Administração', perfis: SOMENTE_ADMIN },
  { caminho: '/app/compradores', titulo: 'Compradores', icone: Factory, grupo: 'Administração', perfis: SOMENTE_ADMIN },
  { caminho: '/app/materiais', titulo: 'Materiais e preços', icone: Package, grupo: 'Administração', perfis: SOMENTE_ADMIN },
  { caminho: '/app/fatores', titulo: 'Fatores de impacto', icone: Leaf, grupo: 'Administração', perfis: SOMENTE_ADMIN },
  { caminho: '/app/usuarios', titulo: 'Usuários', icone: Users, grupo: 'Administração', perfis: SOMENTE_ADMIN },
] as const satisfies readonly ItemNavegacao[];

export type CaminhoApp = (typeof NAVEGACAO)[number]['caminho'];

export const ORDEM_GRUPOS: GrupoMenu[] = ['Operação', 'Gestão', 'Administração'];

export function itensPermitidos(perfil: Perfil): ItemNavegacao[] {
  return NAVEGACAO.filter((item) => (item.perfis as readonly Perfil[]).includes(perfil));
}

/** Primeira tela a abrir após o login, conforme o perfil. */
export function rotaInicial(perfil: Perfil): string {
  return itensPermitidos(perfil)[0]?.caminho ?? '/';
}
