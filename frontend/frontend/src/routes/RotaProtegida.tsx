import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import type { Perfil } from '@/types/usuario';
import { AcessoNegadoPage } from '@/pages/AcessoNegado/AcessoNegadoPage';

interface RotaProtegidaProps {
  children: ReactNode;
  /** Se omitido, basta estar logado. */
  perfis?: readonly Perfil[];
}

export function RotaProtegida({ children, perfis }: RotaProtegidaProps) {
  const { usuario } = useAuth();
  const location = useLocation();

  if (!usuario) {
    // Guarda a página pedida para voltar a ela depois do login.
    return <Navigate to="/login" replace state={{ de: location.pathname }} />;
  }

  if (perfis && !perfis.includes(usuario.perfil)) {
    return <AcessoNegadoPage />;
  }

  return <>{children}</>;
}
