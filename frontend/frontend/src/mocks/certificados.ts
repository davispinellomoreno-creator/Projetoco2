import type { Certificado } from '@/types/certificado';

export const certificadosMock: Certificado[] = [
  { id: 'cer-1', codigo: 'ECO-2026-0001', compradorId: 'com-1', periodoInicio: '2026-09-01', periodoFim: '2026-10-31', emitidoEm: '2026-11-03' },
  { id: 'cer-2', codigo: 'ECO-2026-0002', compradorId: 'com-2', periodoInicio: '2026-10-01', periodoFim: '2026-11-30', emitidoEm: '2026-12-01' },
];
