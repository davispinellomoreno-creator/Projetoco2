import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Button, Input } from '@/components/ui';

const esquema = z.object({ codigo: z.string().trim().min(1, 'Informe o código do certificado.') });
type Dados = z.infer<typeof esquema>;

/** Leva à página de verificação com o código na URL. */
export function FormularioCertificado({ codigoInicial = '' }: { codigoInicial?: string }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Dados>({ resolver: zodResolver(esquema), defaultValues: { codigo: codigoInicial } });

  const aoEnviar = handleSubmit(({ codigo }) =>
    navigate(`/verificar-certificado?codigo=${encodeURIComponent(codigo.toUpperCase())}`),
  );

  return (
    <form onSubmit={aoEnviar} noValidate className="space-y-4 rounded-2xl bg-white p-6 shadow-card">
      <Input
        rotulo="Código do certificado"
        placeholder="Ex.: ECO-2026-0001"
        autoComplete="off"
        dica="Para testar, use ECO-2026-0001."
        erro={errors.codigo?.message}
        {...register('codigo')}
      />
      <Button type="submit" larguraTotal tamanho="lg">
        Verificar certificado
      </Button>
    </form>
  );
}
