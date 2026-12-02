import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface OpcaoSelect {
  valor: string;
  rotulo: string;
  desabilitada?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  rotulo: string;
  opcoes: OpcaoSelect[];
  /** Texto da primeira opção, vazia (ex.: "Selecione..."). */
  placeholder?: string;
  erro?: string;
  dica?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { rotulo, opcoes, placeholder, erro, dica, id, className, ...props },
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
      <select
        ref={ref}
        id={idCampo}
        aria-invalid={erro ? true : undefined}
        aria-describedby={temDescricao ? idDescricao : undefined}
        className={cn(
          'h-11 w-full rounded-xl border bg-white px-3 text-sm text-gray-900 transition-colors',
          'focus:outline-none focus:ring-2',
          erro
            ? 'border-red-400 focus:ring-red-200'
            : 'border-gray-200 focus:border-verde-medio focus:ring-verde-medio/20',
          className,
        )}
        {...props}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor} disabled={opcao.desabilitada}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
      {temDescricao && (
        <p id={idDescricao} className={cn('text-xs', erro ? 'text-red-600' : 'text-cinza-metal')}>
          {erro ?? dica}
        </p>
      )}
    </div>
  );
});
