import { SENHA_TESTE, usuariosMock } from '@/mocks/usuarios';
import type { CredenciaisLogin, Perfil, Usuario } from '@/types/usuario';
import { simularLatencia } from './simularLatencia';

/** Autenticação simulada. Quando houver backend, trocar pelo POST de login. */
export async function login({ email, senha }: CredenciaisLogin): Promise<Usuario> {
  await simularLatencia();

  const encontrado = usuariosMock.find(
    (usuario) => usuario.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (!encontrado || encontrado.senha !== senha) {
    throw new Error('E-mail ou senha incorretos.');
  }
  if (!encontrado.ativo) {
    throw new Error('Este usuário está inativo. Procure o administrador.');
  }

  // Remove a senha antes de devolver o usuário para a interface.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { senha: _senha, ...usuario } = encontrado;
  return usuario;
}

export interface CredencialTeste {
  perfil: Perfil;
  email: string;
  senha: string;
}

/** Credenciais exibidas na tela de login (somente usuários ativos do mock). */
export function listarCredenciaisTeste(): CredencialTeste[] {
  return usuariosMock
    .filter((usuario) => usuario.ativo)
    .map((usuario) => ({ perfil: usuario.perfil, email: usuario.email, senha: SENHA_TESTE }));
}
