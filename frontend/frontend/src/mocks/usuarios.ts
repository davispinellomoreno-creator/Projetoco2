import type { Usuario } from '@/types/usuario';

/** Usuário do mock com senha. A senha nunca sai da camada de services. */
export interface UsuarioMock extends Usuario {
  senha: string;
}

/** Senha de teste usada por todos os usuários do mock. */
export const SENHA_TESTE = 'ecometal123';

export const usuariosMock: UsuarioMock[] = [
  {
    id: 'usr-1',
    nome: 'Ana Souza',
    email: 'admin@ecometal.com.br',
    perfil: 'ADMIN',
    ativo: true,
    criadoEm: '2026-01-05T09:00:00.000Z',
    senha: SENHA_TESTE,
  },
  {
    id: 'usr-2',
    nome: 'Carlos Lima',
    email: 'gestor@ecometal.com.br',
    perfil: 'GESTOR',
    ativo: true,
    criadoEm: '2026-01-05T09:10:00.000Z',
    senha: SENHA_TESTE,
  },
  {
    id: 'usr-3',
    nome: 'João Santos',
    email: 'balanceiro@ecometal.com.br',
    perfil: 'BALANCEIRO',
    ativo: true,
    criadoEm: '2026-01-06T08:00:00.000Z',
    senha: SENHA_TESTE,
  },
  {
    id: 'usr-4',
    nome: 'Marcos Pereira',
    email: 'inativo@ecometal.com.br',
    perfil: 'BALANCEIRO',
    ativo: false,
    criadoEm: '2026-02-10T08:00:00.000Z',
    senha: SENHA_TESTE,
  },
];
