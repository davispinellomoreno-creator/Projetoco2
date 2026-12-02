import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

export function NaoEncontradaPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cinza-claro px-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-verde-medio shadow-card">
        <SearchX className="h-8 w-8" aria-hidden="true" />
      </span>
      <p className="mt-6 text-sm font-semibold text-verde-medio">Erro 404</p>
      <h1 className="mt-1 text-3xl font-extrabold">Página não encontrada</h1>
      <p className="mt-2 max-w-md text-cinza-metal">O endereço acessado não existe ou foi alterado.</p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center rounded-xl bg-verde-escuro px-5 text-sm font-semibold text-white transition-colors hover:bg-verde-escuro/90"
      >
        Voltar para o início
      </Link>
    </div>
  );
}
