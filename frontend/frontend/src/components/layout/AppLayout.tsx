import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { itensPermitidos, ORDEM_GRUPOS, rotaInicial } from '@/routes/navegacao';
import type { Usuario } from '@/types/usuario';
import { cn } from '@/utils/cn';
import { ROTULO_PERFIL } from '@/utils/perfis';
import { Logo } from './Logo';

/** Conteúdo do menu, usado tanto na barra fixa (computador) quanto na gaveta (celular). */
function ConteudoMenu({ usuario, aoSair }: { usuario: Usuario; aoSair: () => void }) {
  const itens = itensPermitidos(usuario.perfil);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Link to={rotaInicial(usuario.perfil)} aria-label="Ir para a tela inicial do sistema">
          <Logo tema="claro" />
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4" aria-label="Menu do sistema">
        {ORDEM_GRUPOS.map((grupo) => {
          const doGrupo = itens.filter((item) => item.grupo === grupo);
          if (doGrupo.length === 0) return null;
          return (
            <div key={grupo}>
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-white/50">{grupo}</p>
              <ul className="space-y-1">
                {doGrupo.map(({ caminho, titulo, icone: Icone }) => (
                  <li key={caminho}>
                    <NavLink
                      to={caminho}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-white text-verde-escuro'
                            : 'text-white/80 hover:bg-white/10 hover:text-white',
                        )
                      }
                    >
                      <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
                      {titulo}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <p className="truncate text-sm font-semibold text-white">{usuario.nome}</p>
        <p className="truncate text-xs text-verde-limao">{ROTULO_PERFIL[usuario.perfil]}</p>
        <button
          type="button"
          onClick={aoSair}
          className="mt-3 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sair
        </button>
      </div>
    </div>
  );
}

export function AppLayout() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuAberto, setMenuAberto] = useState(false);

  // Fecha a gaveta ao trocar de página.
  useEffect(() => {
    setMenuAberto(false);
  }, [pathname]);

  // Fecha com Esc e trava a rolagem do fundo enquanto a gaveta está aberta.
  useEffect(() => {
    if (!menuAberto) return;
    const aoPressionar = (e: KeyboardEvent) => e.key === 'Escape' && setMenuAberto(false);
    document.addEventListener('keydown', aoPressionar);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', aoPressionar);
      document.body.style.overflow = '';
    };
  }, [menuAberto]);

  // RotaProtegida garante o usuário; a checagem só satisfaz o TypeScript.
  if (!usuario) return null;

  function aoSair() {
    sair();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-cinza-claro">
      {/* Computador: menu fixo */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-verde-escuro lg:block">
        <ConteudoMenu usuario={usuario} aoSair={aoSair} />
      </aside>

      {/* Celular: barra superior + gaveta */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-verde-escuro px-4 lg:hidden">
        <Logo tema="claro" />
        <button
          type="button"
          onClick={() => setMenuAberto(true)}
          className="rounded-xl p-2 text-white transition-colors hover:bg-white/10"
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
          aria-controls="menu-movel"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </header>

      {menuAberto && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuAberto(false)} aria-hidden="true" />
          <aside id="menu-movel" className="relative h-full w-72 max-w-[85vw] bg-verde-escuro shadow-xl">
            <button
              type="button"
              onClick={() => setMenuAberto(false)}
              className="absolute right-3 top-3.5 rounded-xl p-2 text-white transition-colors hover:bg-white/10"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <ConteudoMenu usuario={usuario} aoSair={aoSair} />
          </aside>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-conteudo px-4 py-6 sm:px-6 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
