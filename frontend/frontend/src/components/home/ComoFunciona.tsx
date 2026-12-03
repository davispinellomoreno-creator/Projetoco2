import { Award, Boxes, Factory, Scale } from 'lucide-react';
import { Secao } from './Secao';

const ETAPAS = [
  { titulo: 'Recebimento e pesagem', texto: 'O balanceiro registra o fornecedor, o material, o peso bruto, a tara e os descontos.', icone: Scale },
  { titulo: 'Organização em lotes rastreáveis', texto: 'O material é reunido em lotes que guardam as entradas de origem.', icone: Boxes },
  { titulo: 'Venda para siderúrgicas e fundições', texto: 'A saída registra o comprador, os lotes, o peso e a nota fiscal.', icone: Factory },
  { titulo: 'Cálculo de impacto e certificado', texto: 'O peso vendido gera os totais de impacto e o certificado com código de verificação.', icone: Award },
];

export function ComoFunciona() {
  return (
    <Secao
      id="como-funciona"
      fundo="branco"
      selo="Como funciona"
      titulo="Da balança ao certificado"
      descricao="Quatro etapas acompanham o metal desde a chegada até a volta à indústria."
    >
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ETAPAS.map(({ titulo, texto, icone: Icone }, indice) => (
          <li key={titulo} className="rounded-2xl bg-cinza-claro p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-verde-escuro text-verde-limao">
                <Icone className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-3xl font-extrabold text-verde-medio/40" aria-hidden="true">
                {indice + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold">{titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{texto}</p>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
