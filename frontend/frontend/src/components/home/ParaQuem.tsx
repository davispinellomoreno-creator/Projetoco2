import { Building, CircleCheck, TreePine, Truck } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Secao } from './Secao';

const PUBLICOS = [
  {
    selo: 'Na ponta da coleta',
    titulo: 'Catadores & Fornecedores',
    texto: 'Pesagem registrada com peso bruto, tara e descontos justificados, e valor calculado pelo preço por kg do material.',
    itens: ['Desconto sempre com motivo', 'Cálculo claro do valor', 'Histórico de entradas registrado'],
    icone: Truck,
    corIcone: 'bg-verde-medio/10 text-verde-escuro',
  },
  {
    selo: 'Setor industrial',
    titulo: 'Empresas Compradoras',
    texto: 'Material organizado em lotes com origem registrada e certificados com os totais de impacto do período.',
    itens: ['Lotes com entradas de origem', 'Saídas vinculadas à nota fiscal', 'Certificado com código de verificação'],
    icone: Building,
    corIcone: 'bg-verde-escuro text-verde-limao',
  },
  {
    selo: 'Sociedade & futuro',
    titulo: 'Comunidade & Planeta',
    texto: 'Metais que poderiam ir para aterros e rios voltam à indústria, fortalecendo a economia circular na região.',
    itens: ['Menos resíduos em aterros', 'Menos extração de minério', 'Apoio à renda de quem coleta'],
    icone: TreePine,
    corIcone: 'bg-verde-limao text-verde-escuro',
  },
];

export function ParaQuem() {
  return (
    <Secao
      id="para-quem"
      selo="Para quem"
      titulo="Soluções Sob Medida para Cada Elo da Cadeia"
      descricao="Da coleta à indústria, informação organizada para quem participa da reciclagem."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {PUBLICOS.map(({ selo, titulo, texto, itens, icone: Icone, corIcone }) => (
          <div key={titulo} className="flex flex-col rounded-2xl bg-white p-6 shadow-card">
            <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl', corIcone)}>
              <Icone className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wide text-verde-medio">{selo}</p>
            <h3 className="mt-1 text-2xl font-bold">{titulo}</h3>
            <p className="mb-8 mt-3 text-sm leading-relaxed text-gray-700">{texto}</p>
            <ul className="mt-auto space-y-3">
              {itens.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-gray-900">
                  <CircleCheck className="h-4 w-4 shrink-0 text-verde-medio" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Secao>
  );
}
