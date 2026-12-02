import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface ColunaTabela<T> {
  /** Identificador único da coluna. */
  chave: string;
  titulo: string;
  /** Conteúdo da célula. Se omitido, usa item[chave]. */
  render?: (item: T) => ReactNode;
  alinhamento?: 'esquerda' | 'centro' | 'direita';
  className?: string;
}

export interface TableProps<T> {
  colunas: ColunaTabela<T>[];
  dados: T[];
  obterChave: (item: T) => string;
  /** Texto curto que descreve a tabela para leitores de tela. */
  legenda?: string;
  mensagemVazia?: string;
  carregando?: boolean;
}

const classesAlinhamento = {
  esquerda: 'text-left',
  centro: 'text-center',
  direita: 'text-right',
} as const;

export function Table<T>({
  colunas,
  dados,
  obterChave,
  legenda,
  mensagemVazia = 'Nenhum registro encontrado.',
  carregando = false,
}: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-card">
      <table className="min-w-full text-sm">
        {legenda && <caption className="sr-only">{legenda}</caption>}
        <thead className="bg-cinza-claro">
          <tr>
            {colunas.map((coluna) => (
              <th
                key={coluna.chave}
                scope="col"
                className={cn(
                  'whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-cinza-metal',
                  classesAlinhamento[coluna.alinhamento ?? 'esquerda'],
                )}
              >
                {coluna.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {carregando || dados.length === 0 ? (
            <tr>
              <td colSpan={colunas.length} className="px-4 py-10 text-center text-cinza-metal">
                {carregando ? 'Carregando...' : mensagemVazia}
              </td>
            </tr>
          ) : (
            dados.map((item) => (
              <tr key={obterChave(item)} className="transition-colors hover:bg-cinza-claro/60">
                {colunas.map((coluna) => (
                  <td
                    key={coluna.chave}
                    className={cn(
                      'whitespace-nowrap px-4 py-3 text-gray-800',
                      classesAlinhamento[coluna.alinhamento ?? 'esquerda'],
                      coluna.className,
                    )}
                  >
                    {coluna.render
                      ? coluna.render(item)
                      : String((item as Record<string, unknown>)[coluna.chave] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
