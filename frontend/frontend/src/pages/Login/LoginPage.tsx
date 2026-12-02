import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { Badge, Button, Input } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { listarCredenciaisTeste } from '@/services/authService';
import { itensPermitidos, rotaInicial } from '@/routes/navegacao';
import type { Usuario } from '@/types/usuario';
import { ROTULO_PERFIL } from '@/utils/perfis';

const esquemaLogin = z.object({
  email: z.string().trim().min(1, 'Informe o e-mail.').email('Informe um e-mail válido.'),
  senha: z.string().min(1, 'Informe a senha.').min(6, 'A senha tem pelo menos 6 caracteres.'),
});

type DadosLogin = z.infer<typeof esquemaLogin>;

const credenciaisTeste = listarCredenciaisTeste();

function destinoApos(usuario: Usuario, estado: unknown): string {
  const de = (estado as { de?: string } | null)?.de;
  const permitido = de && itensPermitidos(usuario.perfil).some((item) => de.startsWith(item.caminho));
  return permitido ? de : rotaInicial(usuario.perfil);
}

export function LoginPage() {
  const { usuario, entrar } = useAuth();
  const location = useLocation();
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DadosLogin>({
    resolver: zodResolver(esquemaLogin),
    defaultValues: { email: '', senha: '' },
  });

  const mutacao = useMutation({ mutationFn: entrar });

  // Logado (agora ou antes): sai do login. Volta à página pedida se o perfil puder abri-la.
  if (usuario) {
    return <Navigate to={destinoApos(usuario, location.state)} replace />;
  }

  const aoEnviar = handleSubmit((dados) => mutacao.mutate(dados));

  function preencher(email: string, senha: string) {
    setValue('email', email, { shouldValidate: true });
    setValue('senha', senha, { shouldValidate: true });
    mutacao.reset();
  }

  return (
    <div className="mx-auto grid max-w-conteudo gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
      <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
        <h1 className="text-2xl font-extrabold">Entrar no sistema</h1>
        <p className="mt-1 text-sm text-cinza-metal">Acesse com seu e-mail e senha.</p>

        <form onSubmit={aoEnviar} noValidate className="mt-8 space-y-5">
          <Input
            rotulo="E-mail"
            type="email"
            autoComplete="username"
            placeholder="seu.email@ecometal.com.br"
            erro={errors.email?.message}
            {...register('email')}
          />
          <Input
            rotulo="Senha"
            type={mostrarSenha ? 'text' : 'password'}
            autoComplete="current-password"
            erro={errors.senha?.message}
            adorno={
              <button
                type="button"
                onClick={() => setMostrarSenha((v) => !v)}
                className="rounded-lg p-1.5 text-cinza-metal transition-colors hover:text-verde-escuro"
                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {mostrarSenha ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            {...register('senha')}
          />

          {mutacao.isError && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {mutacao.error.message}
            </p>
          )}

          <Button type="submit" larguraTotal tamanho="lg" carregando={mutacao.isPending}>
            Entrar
          </Button>
        </form>
      </div>

      <aside className="mx-auto w-full max-w-md self-start rounded-3xl border border-dashed border-verde-medio/40 bg-white/60 p-8">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-verde-medio" aria-hidden="true" />
          <h2 className="text-lg font-bold">Credenciais de teste</h2>
        </div>
        <p className="mt-1 text-sm text-cinza-metal">
          Ambiente de demonstração. Clique em um perfil para preencher o formulário.
        </p>
        <ul className="mt-6 space-y-3">
          {credenciaisTeste.map((credencial) => (
            <li key={credencial.email}>
              <button
                type="button"
                onClick={() => preencher(credencial.email, credencial.senha)}
                className="w-full rounded-2xl border border-gray-100 bg-white p-4 text-left transition-colors hover:border-verde-medio/40 hover:bg-cinza-claro"
              >
                <Badge variante="info">{ROTULO_PERFIL[credencial.perfil]}</Badge>
                <p className="mt-2 text-sm font-medium text-gray-900">{credencial.email}</p>
                <p className="text-xs text-cinza-metal">
                  Senha: <code className="font-mono">{credencial.senha}</code>
                </p>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
