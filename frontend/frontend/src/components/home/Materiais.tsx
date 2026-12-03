import { Package } from 'lucide-react';
import { Badge } from '@/components/ui';
import { useMateriaisAceitos } from '@/hooks/usePublico';
import { Secao } from './Secao';

export function Materiais() {
  const { data, isPending } = useMateriaisAceitos();

  return (
    <Secao id="materiais" selo="Materiais" titulo="O que recebemos" descricao="Metais ferrosos e não ferrosos aceitos na compra de sucata.">
      {data ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((material) => (
            <li key={material.id} className="rounded-2xl bg-white p-6 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-verde-medio/10 text-verde-medio">
                  <Package className="h-6 w-6" aria-hidden="true" />
                </span>
                <Badge variante={material.categoria === 'FERROSO' ? 'neutro' : 'sucesso'}>
                  {material.categoria === 'FERROSO' ? 'Ferroso' : 'Não ferroso'}
                </Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold">{material.nome}</h3>
              <p className="mt-1 text-sm text-gray-700">{material.descricao}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="min-h-96 text-center text-cinza-metal" role="status">
          {isPending ? 'Carregando...' : 'Não foi possível carregar os materiais.'}
        </p>
      )}
    </Secao>
  );
}
