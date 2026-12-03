import { Recycle } from 'lucide-react';
import { cn } from '@/utils/cn';

// O glob não quebra o build se a imagem ainda não existir. Ao adicionar
// src/assets/logo.png, ela passa a ser usada em todos os layouts.
const [logo] = Object.values(
  import.meta.glob<string>('../../assets/logo.png', { eager: true, import: 'default' }),
);

interface LogoProps {
  /** "claro" para fundos escuros (menu lateral). */
  tema?: 'escuro' | 'claro';
  subtitulo?: string;
  className?: string;
}

export function Logo({ tema = 'escuro', subtitulo, className }: LogoProps) {
  const claro = tema === 'claro';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {logo ? (
        <img
          src={logo}
          alt=""
          className={cn('h-10 w-auto max-w-20 shrink-0 object-contain', claro && 'rounded-xl bg-white p-1')}
        />
      ) : (
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
            claro ? 'bg-verde-limao text-verde-escuro' : 'bg-verde-escuro text-verde-limao',
          )}
        >
          <Recycle className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <span className="flex flex-col">
        <span
          className={cn('text-lg font-extrabold leading-tight tracking-tight', claro ? 'text-white' : 'text-verde-escuro')}
        >
          EcoMetal SGI
        </span>
        {subtitulo && (
          <span className="text-[10px] font-semibold uppercase tracking-wide text-verde-medio">{subtitulo}</span>
        )}
      </span>
    </span>
  );
}
