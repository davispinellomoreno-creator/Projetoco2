import { CloudOff, Recycle, Users, Zap } from 'lucide-react';
import { useResumoImpacto } from '@/hooks/usePublico';
import { formatarNumero } from '@/utils/formatos';
import { Secao } from './Secao';

export function Impacto() {
  const { data, isPending, isError } = useResumoImpacto();

  const cards = [
    { titulo: 'Toneladas recicladas', valor: data?.toneladasRecicladas, unidade: 't', icone: Recycle },
    { titulo: 'CO₂ evitado', valor: data?.co2Evitado, unidade: 't', icone: CloudOff },
    { titulo: 'Energia economizada', valor: data?.energiaMWh, unidade: 'MWh', icone: Zap },
    { titulo: 'Fornecedores cadastrados', valor: data?.fornecedoresCadastrados, unidade: '', icone: Users },
  ];

  return (
    <Secao
      id="impacto"
      fundo="escuro"
      selo="Impacto"
      titulo="O resultado da reciclagem em números"
      descricao="O impacto ambiental é calculado sobre o material efetivamente vendido para reciclagem."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-busy={isPending}>
        {cards.map(({ titulo, valor, unidade, icone: Icone }) => (
          <div key={titulo} className="rounded-2xl border border-white/10 bg-white/10 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-verde-limao text-verde-escuro">
              <Icone className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-5 text-4xl font-extrabold text-white">
              {valor === undefined ? '—' : formatarNumero(valor)}{' '}
              <span className="text-lg text-verde-limao">{unidade}</span>
            </p>
            <p className="mt-1 text-sm text-white/80">{titulo}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-white/70" role={isError ? 'alert' : undefined}>
        {isError ? 'Não foi possível carregar os números.' : 'Dados de demonstração.'}
      </p>
    </Secao>
  );
}
