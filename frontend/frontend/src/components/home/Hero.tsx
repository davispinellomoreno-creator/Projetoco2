import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { useUltimaPesagem } from '@/hooks/usePublico';
import type { TipoFornecedor } from '@/types/parceiros';
import { formatarDataHora, formatarNumero } from '@/utils/formatos';

const ROTULO_TIPO: Record<TipoFornecedor, string> = {
  CATADOR: 'Catador',
  PESSOA_FISICA: 'Pessoa física',
  EMPRESA: 'Empresa',
};

function CardUltimaPesagem() {
  const { data, isPending, isError } = useUltimaPesagem();

  return (
    <div className="min-h-[25rem] rounded-3xl bg-white p-6 shadow-card-hover sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-verde-escuro text-verde-limao">
          <Scale className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-bold">Última pesagem registrada</h2>
          {data && <p className="text-sm text-cinza-metal">{data.codigo}</p>}
        </div>
      </div>

      {data ? (
        <>
          <p className="mt-6 text-sm text-cinza-metal">Peso líquido · {data.material}</p>
          <p className="text-5xl font-extrabold text-verde-escuro">
            {formatarNumero(data.pesoLiquido)} <span className="text-2xl text-verde-medio">kg</span>
          </p>
          <dl className="mt-6 divide-y divide-gray-100 text-sm">
            {[
              ['Peso bruto', `${formatarNumero(data.pesoBruto)} kg`],
              ['Tara', `${formatarNumero(data.tara)} kg`],
              ['Desconto', `${formatarNumero(data.descontoPercentual)}%`],
              ['Fornecedor', ROTULO_TIPO[data.tipoFornecedor]],
              ['Data', formatarDataHora(data.data)],
            ].map(([rotulo, valor]) => (
              <div key={rotulo} className="flex justify-between gap-4 py-2.5">
                <dt className="text-cinza-metal">{rotulo}</dt>
                <dd className="text-right font-semibold text-gray-900">{valor}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="mt-6 text-cinza-metal" role="status">
          {isPending
            ? 'Carregando...'
            : isError
              ? 'Não foi possível carregar a pesagem.'
              : 'Nenhuma pesagem registrada.'}
        </p>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="bg-cinza-claro py-12 lg:py-20">
      <div className="mx-auto grid max-w-conteudo items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="inline-block rounded-full bg-verde-medio/10 px-3 py-1.5 text-xs font-bold text-verde-escuro">
            Projeto de extensão universitária • ODS 12 ONU
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Cada quilo reciclado conta.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-gray-700">
            Um sistema para registrar a compra e a venda de sucatas e metais, rastrear os lotes e calcular o
            impacto ambiental da reciclagem.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/#como-funciona"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-verde-escuro px-6 font-semibold text-white transition-colors hover:bg-verde-escuro/90"
            >
              Conheça o sistema
            </Link>
            <Link
              to="/verificar-certificado"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-verde-escuro/20 bg-white px-6 font-semibold text-verde-escuro transition-colors hover:border-verde-escuro"
            >
              Verificar certificado
            </Link>
          </div>
        </div>
        <CardUltimaPesagem />
      </div>
    </section>
  );
}
