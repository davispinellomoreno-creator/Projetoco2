import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  rotulo: string;
  erro?: string;
  dica?: string;
  /** Elemento exibido à direita, dentro do campo (ex.: botão de mostrar senha). */
  adorno?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { rotulo, erro, dica, adorno, id, className, ...props },
  ref,
) {
  const idGerado = useId();
  const idCampo = id ?? idGerado;
  const idDescricao = `${idCampo}-descricao`;
  const temDescricao = Boolean(erro || dica);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={idCampo} className="text-sm font-medium text-verde-escuro">
        {rotulo}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={idCampo}
          aria-invalid={erro ? true : undefined}
          aria-describedby={temDescricao ? idDescricao : undefined}
          className={cn(
            'h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-gray-900 transition-colors',
            'placeholder:text-cinza-metal/70 focus:outline-none focus:ring-2',
            erro
              ? 'border-red-400 focus:ring-red-200'
              : 'border-gray-200 focus:border-verde-medio focus:ring-verde-medio/20',
            adorno ? 'pr-11' : undefined,
            className,
          )}
          {...props}
        />
        {adorno && <div className="absolute inset-y-0 right-0 flex items-center pr-2">{adorno}</div>}
      </div>
      {temDescricao && (
        <p id={idDescricao} className={cn('text-xs', erro ? 'text-red-600' : 'text-cinza-metal')}>
          {erro ?? dica}
        </p>
      )}
    </div>
  );
});
