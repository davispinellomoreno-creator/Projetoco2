import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { login } from '@/services/authService';
import type { CredenciaisLogin, Perfil, Usuario } from '@/types/usuario';
import { AuthContext, type AuthContextValor } from './AuthContext';

const CHAVE_STORAGE = 'ecometal:usuario';
const PERFIS_VALIDOS: Perfil[] = ['BALANCEIRO', 'GESTOR', 'ADMIN'];

/** Lê o usuário salvo, descartando dados corrompidos ou de formato antigo. */
function lerUsuarioSalvo(): Usuario | null {
  try {
    const bruto = localStorage.getItem(CHAVE_STORAGE);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as Partial<Usuario>;
    if (typeof dados.id === 'string' && dados.perfil && PERFIS_VALIDOS.includes(dados.perfil)) {
      return dados as Usuario;
    }
  } catch {
    // JSON inválido: trata como deslogado.
  }
  localStorage.removeItem(CHAVE_STORAGE);
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(lerUsuarioSalvo);
  const queryClient = useQueryClient();

  const entrar = useCallback(async (credenciais: CredenciaisLogin) => {
    const autenticado = await login(credenciais);
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(autenticado));
    setUsuario(autenticado);
    return autenticado;
  }, []);

  const sair = useCallback(() => {
    localStorage.removeItem(CHAVE_STORAGE);
    setUsuario(null);
    // Não deixa dados em cache visíveis para o próximo usuário.
    queryClient.clear();
  }, [queryClient]);

  const valor = useMemo<AuthContextValor>(
    () => ({ usuario, autenticado: usuario !== null, entrar, sair }),
    [usuario, entrar, sair],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
