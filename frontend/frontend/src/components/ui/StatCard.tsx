import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface StatCardProps {
  titulo: string;
  /** Valor já formatado (ex.: "12,4"). */
  valor: string;
  unidade?: string;
  descricao?: string;
  icone?: LucideIcon;
  /** Destaca o card como indicador positivo. */
  destaque?: boolean;
  className?: string;
}

export function StatCard({
  titulo,
  valor,
  unidade,
  descricao,
  icone: Icone,
  destaque = false,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-5 shadow-card',
        destaque ? 'bg-verde-escuro text-white' : 'bg-white',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={cn('text-sm font-medium', destaque ? 'text-white/80' : 'text-cinza-metal')}>
          {titulo}
        </p>
        {Icone && (
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
              destaque ? 'bg-verde-limao text-verde-escuro' : 'bg-verde-medio/10 text-verde-medio',
            )}
          >
            <Icone className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span className={cn('text-3xl font-extrabold', destaque ? 'text-white' : 'text-verde-escuro')}>
          {valor}
        </span>
        {unidade && (
          <span className={cn('text-sm font-semibold', destaque ? 'text-verde-limao' : 'text-verde-medio')}>
            {unidade}
          </span>
        )}
      </p>
      {descricao && (
        <p className={cn('mt-1 text-xs', destaque ? 'text-white/70' : 'text-cinza-metal')}>{descricao}</p>
      )}
    </div>
  );
}
