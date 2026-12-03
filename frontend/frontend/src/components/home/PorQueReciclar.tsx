import { useEconomiaReciclagem } from '@/hooks/usePublico';
import { formatarNumero } from '@/utils/formatos';
import { Secao } from './Secao';

export function PorQueReciclar() {
  const { data, isPending } = useEconomiaReciclagem();

  return (
    <Secao
      id="por-que-reciclar"
      selo="Por que reciclar"
      titulo="Menos energia para produzir o mesmo metal"
      descricao="Economia aproximada de energia em relação à produção a partir do minério."
    >
      {data ? (
        <div className="grid gap-6 md:grid-cols-3">
          {data.map((material) => (
            <div key={material.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-card">
              <h3 className="text-xl font-bold">{material.nome}</h3>
              <p className="mt-4 text-5xl font-extrabold text-verde-medio">
                {formatarNumero(material.economiaEnergiaPercentual)}%
              </p>
              <p className="text-sm font-semibold text-verde-escuro">menos energia</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-cinza-claro" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-verde-limao"
                  style={{ width: `${material.economiaEnergiaPercentual}%` }}
                />
              </div>
              <p className="mb-4 mt-4 text-sm leading-relaxed text-gray-700">{material.descricao}</p>
              <p className="mt-auto text-xs text-cinza-metal">Fonte: {material.fonte}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="min-h-72 text-center text-cinza-metal" role="status">
          {isPending ? 'Carregando...' : 'Não foi possível carregar os dados.'}
        </p>
      )}
    </Secao>
  );
}
