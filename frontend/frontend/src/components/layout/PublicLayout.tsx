import { Link, NavLink, Outlet } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { rotaInicial } from '@/routes/navegacao';
import { cn } from '@/utils/cn';
import { Logo } from './Logo';

export function PublicLayout() {
  const { usuario } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-conteudo items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="EcoMetal SGI – página inicial">
            <Logo />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4" aria-label="Principal">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'hidden rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:inline-block',
                  isActive ? 'text-verde-escuro' : 'text-cinza-metal hover:text-verde-escuro',
                )
              }
            >
              Início
            </NavLink>
            {usuario ? (
              <Link
                to={rotaInicial(usuario.perfil)}
                className="inline-flex h-10 items-center rounded-xl bg-verde-escuro px-4 text-sm font-semibold text-white transition-colors hover:bg-verde-escuro/90"
              >
                Acessar sistema
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-verde-escuro px-4 text-sm font-semibold text-white transition-colors hover:bg-verde-escuro/90"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Entrar
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto flex max-w-conteudo flex-col gap-4 px-4 py-8 text-sm text-cinza-metal sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-col gap-2">
            <Logo />
            <p>Gestão de compra e venda de sucatas e metais, com rastreio de lotes e impacto ambiental.</p>
          </div>
          <div className="sm:text-right">
            <p>Projeto de extensão – Centro Universitário Jorge Amado (UNIJORGE)</p>
            <p>Alinhado à ODS 12 da ONU (meta 12.5) · © {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
