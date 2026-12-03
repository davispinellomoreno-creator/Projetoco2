export interface TotaisImpacto {
  toneladasRecicladas: number;
  /** Toneladas de CO₂. */
  co2Evitado: number;
  energiaMWh: number;
}

export interface Certificado {
  id: string;
  codigo: string;
  compradorId: string;
  /** Datas no formato AAAA-MM-DD, inclusivas. */
  periodoInicio: string;
  periodoFim: string;
  emitidoEm: string;
}

/** Dados públicos exibidos na verificação. */
export interface CertificadoVerificado {
  codigo: string;
  destinatario: string;
  periodoInicio: string;
  periodoFim: string;
  emitidoEm: string;
  totais: TotaisImpacto;
}
