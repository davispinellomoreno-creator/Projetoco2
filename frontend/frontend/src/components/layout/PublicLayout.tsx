import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { rotaInicial } from '@/routes/navegacao';
import { Logo } from './Logo';

const LINKS = [
  { para: '/#inicio', rotulo: 'Início' },
  { para: '/#como-funciona', rotulo: 'Como funciona' },
  { para: '/#impacto', rotulo: 'Impacto' },
  { para: '/#ods-12', rotulo: 'ODS 12' },
  { para: '/#verificar-certificado', rotulo: 'Verificar certificado' },
  { para: '/#contato', rotulo: 'Contato' },
];

export function PublicLayout() {
  const { usuario } = useAuth();
  const { pathname, hash, key } = useLocation();
  const [menuAberto, setMenuAberto] = useState(false);

  // "key" muda a cada clique: permite rolar de novo para a mesma seção.
  useEffect(() => {
    setMenuAberto(false);
    const secao = hash ? document.getElementById(hash.slice(1)) : null;
    if (!secao) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Sem "behavior": usa a rolagem suave do CSS, que respeita prefers-reduced-motion.
    secao.scrollIntoView();

    // O conteúdo que carrega depois muda a altura da página: reposiciona por um
    // curto período, parando se a pessoa rolar por conta própria.
    const observador = new ResizeObserver(() => secao.scrollIntoView());
    observador.observe(document.body);
    const parar = () => observador.disconnect();
    const eventos = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    eventos.forEach((evento) => window.addEventListener(evento, parar, { passive: true }));
    const temporizador = setTimeout(parar, 2000);

    return () => {
      parar();
      clearTimeout(temporizador);
      eventos.forEach((evento) => window.removeEventListener(evento, parar));
    };
  }, [pathname, hash, key]);

  useEffect(() => {
    if (!menuAberto) return;
    const aoPressionar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuAberto(false);
    };
    document.addEventListener('keydown', aoPressionar);
    return () => document.removeEventListener('keydown', aoPressionar);
  }, [menuAberto]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-16 max-w-conteudo items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/#inicio" aria-label="EcoMetal SGI – página inicial">
            <Logo subtitulo="ODS 12 • Economia circular" />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
            {LINKS.map(({ para, rotulo }) => (
              <Link
                key={para}
                to={para}
                className="rounded text-sm font-medium text-gray-900 transition-colors hover:text-verde-medio"
              >
                {rotulo}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to={usuario ? rotaInicial(usuario.perfil) : '/login'}
              className="inline-flex h-10 items-center whitespace-nowrap rounded-lg bg-verde-escuro px-4 text-sm font-bold text-white transition-colors hover:bg-verde-escuro/90"
            >
              {usuario ? 'Sistema' : 'Entrar'}
            </Link>
            <button
              type="button"
              onClick={() => setMenuAberto((aberto) => !aberto)}
              className="rounded-lg p-2 text-verde-escuro hover:bg-cinza-claro lg:hidden"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuAberto}
              aria-controls="menu-publico"
            >
              {menuAberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuAberto && (
          <nav
            id="menu-publico"
            aria-label="Principal"
            className="absolute inset-x-0 top-full border-b border-gray-100 bg-white p-3 shadow-card lg:hidden"
          >
            {LINKS.map(({ para, rotulo }) => (
              <Link
                key={para}
                to={para}
                className="block rounded-xl px-4 py-3 font-medium text-gray-900 hover:bg-cinza-claro"
              >
                {rotulo}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto flex max-w-conteudo flex-col gap-6 px-4 py-10 text-sm text-cinza-metal sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md space-y-3">
            <Logo subtitulo="ODS 12 • Economia circular" />
            <p>Gestão de compra e venda de sucatas e metais, com rastreio de lotes e impacto ambiental.</p>
          </div>
          <div className="space-y-1 md:text-right">
            <p>Projeto de extensão – Centro Universitário Jorge Amado (UNIJORGE)</p>
            <p>Alinhado à ODS 12 da ONU (meta 12.5) · © {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
