import { format, parseISO } from 'date-fns';

export function formatarNumero(valor: number, casasMaximas = 1): string {
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: casasMaximas });
}

export function formatarData(iso: string): string {
  return format(parseISO(iso), 'dd/MM/yyyy');
}

export function formatarDataHora(iso: string): string {
  return format(parseISO(iso), "dd/MM/yyyy 'às' HH:mm");
}
