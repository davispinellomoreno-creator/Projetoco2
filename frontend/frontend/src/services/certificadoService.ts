import { certificadosMock } from '@/mocks/certificados';
import { fatoresImpactoMock } from '@/mocks/materiais';
import { lotesMock, saidasMock } from '@/mocks/movimentacoes';
import { compradoresMock } from '@/mocks/parceiros';
import type { CertificadoVerificado } from '@/types/certificado';
import { calcularImpacto } from '@/utils/calculos';
import { simularLatencia } from './simularLatencia';

/** Devolve null quando o código não corresponde a nenhum certificado. */
export async function verificarCertificado(codigo: string): Promise<CertificadoVerificado | null> {
  await simularLatencia();
  const certificado = certificadosMock.find((c) => c.codigo === codigo.trim().toUpperCase());
  const comprador = compradoresMock.find((c) => c.id === certificado?.compradorId);
  if (!certificado || !comprador) return null;

  const { periodoInicio, periodoFim, emitidoEm } = certificado;
  const saidas = saidasMock.filter((saida) => {
    const dia = saida.data.slice(0, 10);
    return saida.compradorId === comprador.id && dia >= periodoInicio && dia <= periodoFim;
  });

  return {
    codigo: certificado.codigo,
    destinatario: comprador.nome,
    periodoInicio,
    periodoFim,
    emitidoEm,
    totais: calcularImpacto(saidas, lotesMock, fatoresImpactoMock),
  };
}
