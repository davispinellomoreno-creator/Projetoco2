import { Recycle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface LogoProps {
  /** "claro" para fundos escuros (menu lateral). */
  tema?: 'escuro' | 'claro';
  className?: string;
}

// TODO: trocar o ícone pela imagem oficial quando src/assets/logo.png for adicionado:
// import logo from '@/assets/logo.png';  →  <img src={logo} alt="EcoMetal SGI" className="h-9" />
export function Logo({ tema = 'escuro', className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-xl',
          tema === 'claro' ? 'bg-verde-limao text-verde-escuro' : 'bg-verde-escuro text-verde-limao',
        )}
      >
        <Recycle className="h-5 w-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'text-lg font-extrabold tracking-tight',
          tema === 'claro' ? 'text-white' : 'text-verde-escuro',
        )}
      >
        EcoMetal <span className={tema === 'claro' ? 'text-verde-limao' : 'text-verde-medio'}>SGI</span>
      </span>
    </span>
  );
}
