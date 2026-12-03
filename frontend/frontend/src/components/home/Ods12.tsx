import { GraduationCap, Recycle } from 'lucide-react';
import { Secao } from './Secao';

const DESTAQUES = [
  { titulo: 'Ponte academia-empresa', texto: 'O conhecimento da universidade aplicado à rotina de uma empresa de reciclagem.', icone: GraduationCap },
  { titulo: 'Desvio de aterros', texto: 'O metal volta à indústria em vez de ser descartado.', icone: Recycle },
];

export function Ods12() {
  return (
    <Secao id="ods-12" fundo="branco" selo="Agenda 2030" titulo="Compromisso com a ODS 12">
      <div className="grid overflow-hidden rounded-3xl bg-cinza-claro lg:grid-cols-[18rem_1fr]">
        <div className="flex flex-col justify-center bg-verde-escuro p-8 text-white">
          <p className="text-sm font-bold uppercase tracking-wider text-verde-limao">ODS</p>
          <p className="text-8xl font-extrabold leading-none">12</p>
          <p className="mt-4 text-xl font-bold">Consumo e produção responsáveis</p>
        </div>
        <div className="p-6 sm:p-10">
          <p className="font-bold text-verde-medio">
            Projeto de extensão – Centro Universitário Jorge Amado (UNIJORGE)
          </p>
          <blockquote className="mt-4 border-l-4 border-verde-limao pl-4 text-lg text-gray-800">
            <p>
              “Até 2030, reduzir substancialmente a geração de resíduos por meio da prevenção, redução,
              reciclagem e reuso.”
            </p>
            <footer className="mt-2 text-sm text-cinza-metal">Meta 12.5 – Agenda 2030 da ONU</footer>
          </blockquote>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {DESTAQUES.map(({ titulo, texto, icone: Icone }) => (
              <div key={titulo} className="rounded-2xl bg-white p-5">
                <Icone className="h-6 w-6 text-verde-medio" aria-hidden="true" />
                <h3 className="mt-3 font-bold">{titulo}</h3>
                <p className="mt-1 text-sm text-gray-700">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Secao>
  );
}
