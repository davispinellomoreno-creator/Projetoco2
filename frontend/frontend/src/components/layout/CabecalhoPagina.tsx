import type { ReactNode } from 'react';

interface CabecalhoPaginaProps {
  titulo: string;
  descricao?: string;
  /** Botões à direita do título (ex.: "Nova entrada"). */
  acoes?: ReactNode;
}

export function CabecalhoPagina({ titulo, descricao, acoes }: CabecalhoPaginaProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{titulo}</h1>
        {descricao && <p className="mt-1 text-cinza-metal">{descricao}</p>}
      </div>
      {acoes && <div className="flex flex-wrap gap-2">{acoes}</div>}
    </div>
  );
}
