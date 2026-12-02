import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

type Variante = 'primario' | 'secundario' | 'contorno' | 'fantasma' | 'perigo';
type Tamanho = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  tamanho?: Tamanho;
  carregando?: boolean;
  iconeEsquerda?: ReactNode;
  larguraTotal?: boolean;
}

const estilosVariante: Record<Variante, string> = {
  primario: 'bg-verde-escuro text-white hover:bg-verde-escuro/90',
  secundario: 'bg-verde-medio text-white hover:bg-verde-medio/90',
  contorno: 'border border-verde-escuro/20 bg-white text-verde-escuro hover:bg-cinza-claro',
  fantasma: 'text-verde-escuro hover:bg-verde-escuro/5',
  perigo: 'bg-red-600 text-white hover:bg-red-700',
};

const estilosTamanho: Record<Tamanho, string> = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variante = 'primario',
    tamanho = 'md',
    carregando = false,
    iconeEsquerda,
    larguraTotal = false,
    disabled,
    className,
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-semibold transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-60',
        estilosVariante[variante],
        estilosTamanho[tamanho],
        larguraTotal && 'w-full',
        className,
      )}
      {...props}
    >
      {carregando ? (
        <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        iconeEsquerda
      )}
      {children}
    </button>
  );
});
