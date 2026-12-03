import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SecaoProps {
  id: string;
  selo: string;
  titulo: string;
  descricao?: string;
  fundo?: 'claro' | 'branco' | 'escuro';
  children: ReactNode;
}

const fundos = { claro: 'bg-cinza-claro', branco: 'bg-white', escuro: 'bg-verde-escuro' } as const;

/** Moldura comum das seções: selo, título e descrição centralizados. */
export function Secao({ id, selo, titulo, descricao, fundo = 'claro', children }: SecaoProps) {
  const escuro = fundo === 'escuro';

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn('py-16 lg:py-20', fundos[fundo])}>
      <div className="mx-auto max-w-conteudo px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p
            className={cn(
              'inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider',
              escuro ? 'bg-white/10 text-verde-limao' : 'bg-verde-medio/10 text-verde-escuro',
            )}
          >
            {selo}
          </p>
          <h2
            id={`${id}-titulo`}
            className={cn('mt-3 text-3xl font-bold tracking-tight sm:text-4xl', escuro && 'text-white')}
          >
            {titulo}
          </h2>
          {descricao && (
            <p className={cn('mt-3 sm:text-lg', escuro ? 'text-white/80' : 'text-gray-700')}>{descricao}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
