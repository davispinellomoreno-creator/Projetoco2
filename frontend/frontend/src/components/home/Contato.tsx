import { Clock, Map, MapPin, Phone } from 'lucide-react';
import { Secao } from './Secao';

// TODO: substituir os dados de exemplo pelos dados reais da empresa.
const CONTATOS = [
  { titulo: 'Endereço', texto: 'Rua Exemplo, 123 – Salvador, BA', icone: MapPin },
  { titulo: 'Telefone', texto: '(71) 0000-0000', icone: Phone },
  { titulo: 'Horário', texto: 'Segunda a sexta, das 8h às 17h', icone: Clock },
];

export function Contato() {
  return (
    <Secao id="contato" fundo="branco" selo="Contato" titulo="Fale com a gente">
      <div className="grid gap-6 lg:grid-cols-2">
        <dl className="space-y-4">
          {CONTATOS.map(({ titulo, texto, icone: Icone }) => (
            <div key={titulo} className="flex items-center gap-4 rounded-2xl bg-cinza-claro p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-verde-escuro text-verde-limao">
                <Icone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-sm text-cinza-metal">{titulo}</dt>
                <dd className="font-semibold text-gray-900">{texto}</dd>
              </div>
            </div>
          ))}
        </dl>
        {/* TODO: inserir o mapa com o endereço real. */}
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-cinza-claro text-cinza-metal">
          <Map className="h-10 w-10" aria-hidden="true" />
          <p className="mt-2 text-sm">Espaço reservado para o mapa</p>
        </div>
      </div>
    </Secao>
  );
}
