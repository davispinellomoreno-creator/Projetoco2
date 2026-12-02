import { createContext } from 'react';
import type { CredenciaisLogin, Usuario } from '@/types/usuario';

export interface AuthContextValor {
  usuario: Usuario | null;
  autenticado: boolean;
  entrar: (credenciais: CredenciaisLogin) => Promise<Usuario>;
  sair: () => void;
}

export const AuthContext = createContext<AuthContextValor | null>(null);
