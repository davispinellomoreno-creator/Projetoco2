import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type VarianteBadge = 'sucesso' | 'info' | 'alerta' | 'perigo' | 'neutro';

export interface BadgeProps {
  variante?: VarianteBadge;
  children: ReactNode;
  className?: string;
}

const estilos: Record<VarianteBadge, string> = {
  sucesso: 'bg-verde-limao/20 text-verde-escuro',
  info: 'bg-verde-medio/10 text-verde-medio',
  alerta: 'bg-amber-100 text-amber-800',
  perigo: 'bg-red-100 text-red-700',
  neutro: 'bg-gray-100 text-cinza-metal',
};

export function Badge({ variante = 'neutro', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        estilos[variante],
        className,
      )}
    >
      {children}
    </span>
  );
}
