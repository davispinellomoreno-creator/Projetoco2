import { Link } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { rotaInicial } from '@/routes/navegacao';
import { ROTULO_PERFIL } from '@/utils/perfis';

/** Exibida dentro do AppLayout quando o perfil não tem permissão para a rota. */
export function AcessoNegadoPage() {
  const { usuario } = useAuth();

  return (
    <div className="flex flex-col items-center py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-red-600 shadow-card">
        <ShieldX className="h-8 w-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-2xl font-extrabold">Acesso não permitido</h1>
      <p className="mt-2 max-w-md text-cinza-metal">
        {usuario
          ? `O perfil ${ROTULO_PERFIL[usuario.perfil]} não tem permissão para abrir esta tela.`
          : 'Você não tem permissão para abrir esta tela.'}
      </p>
      {usuario && (
        <Link
          to={rotaInicial(usuario.perfil)}
          className="mt-8 inline-flex h-11 items-center rounded-xl bg-verde-escuro px-5 text-sm font-semibold text-white transition-colors hover:bg-verde-escuro/90"
        >
          Ir para minha tela inicial
        </Link>
      )}
    </div>
  );
}
