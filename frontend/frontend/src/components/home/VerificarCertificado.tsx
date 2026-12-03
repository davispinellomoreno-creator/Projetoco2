import { FormularioCertificado } from './FormularioCertificado';
import { Secao } from './Secao';

export function VerificarCertificado() {
  return (
    <Secao
      id="verificar-certificado"
      fundo="branco"
      selo="Certificados"
      titulo="Verifique um certificado"
      descricao="Digite o código impresso no certificado para consultar o destinatário, o período e os totais."
    >
      <div className="mx-auto max-w-lg">
        <FormularioCertificado />
      </div>
    </Secao>
  );
}
