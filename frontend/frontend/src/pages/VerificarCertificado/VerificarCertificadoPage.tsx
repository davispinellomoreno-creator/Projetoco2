import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, CircleX } from 'lucide-react';
import { FormularioCertificado } from '@/components/home/FormularioCertificado';
import { StatCard } from '@/components/ui';
import { useVerificarCertificado } from '@/hooks/usePublico';
import { formatarData, formatarNumero } from '@/utils/formatos';

function Resultado({ codigo }: { codigo: string }) {
  const { data, isPending, isError } = useVerificarCertificado(codigo);

  if (isPending) return <p className="text-center text-cinza-metal">Consultando...</p>;

  if (isError) {
    return <p className="text-center text-red-700">Não foi possível consultar. Tente novamente.</p>;
  }

  if (!data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <CircleX className="mx-auto h-10 w-10 text-red-600" aria-hidden="true" />
        <h2 className="mt-3 text-xl font-bold text-red-700">Certificado inválido</h2>
        <p className="mt-1 break-words text-red-700">
          Nenhum certificado encontrado com o código <strong>{codigo}</strong>.
        </p>
      </div>
    );
  }

  const { totais } = data;
  return (
    <div className="rounded-2xl border border-verde-medio/30 bg-white p-6 shadow-card">
      <div className="flex items-center gap-3">
        <BadgeCheck className="h-10 w-10 shrink-0 text-verde-medio" aria-hidden="true" />
        <div>
          <h2 className="text-xl font-bold">Certificado válido</h2>
          <p className="text-sm text-cinza-metal">{data.codigo}</p>
        </div>
      </div>
      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-cinza-metal">Destinatário</dt>
          <dd className="font-semibold">{data.destinatario}</dd>
        </div>
        <div>
          <dt className="text-cinza-metal">Período</dt>
          <dd className="font-semibold">
            {formatarData(data.periodoInicio)} a {formatarData(data.periodoFim)}
          </dd>
        </div>
        <div>
          <dt className="text-cinza-metal">Emitido em</dt>
          <dd className="font-semibold">{formatarData(data.emitidoEm)}</dd>
        </div>
      </dl>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard className="border border-gray-100" titulo="Material reciclado" valor={formatarNumero(totais.toneladasRecicladas)} unidade="t" />
        <StatCard className="border border-gray-100" titulo="CO₂ evitado" valor={formatarNumero(totais.co2Evitado)} unidade="t" />
        <StatCard className="border border-gray-100" titulo="Energia economizada" valor={formatarNumero(totais.energiaMWh)} unidade="MWh" />
      </div>
    </div>
  );
}

export function VerificarCertificadoPage() {
  const [parametros] = useSearchParams();
  const codigo = (parametros.get('codigo') ?? '').trim().toUpperCase();

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:py-20">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Verificar certificado</h1>
        <p className="mt-3 text-gray-700">Informe o código para confirmar se o certificado é válido.</p>
      </div>
      {/* A key atualiza o campo quando o código da URL muda. */}
      <FormularioCertificado key={codigo} codigoInicial={codigo} />
      <div aria-live="polite">{codigo && <Resultado codigo={codigo} />}</div>
    </div>
  );
}
