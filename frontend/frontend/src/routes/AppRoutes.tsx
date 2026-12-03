import type { ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { useAuth } from '@/hooks/useAuth';
import { CertificadosPage } from '@/pages/Certificados/CertificadosPage';
import { CompradoresPage } from '@/pages/Compradores/CompradoresPage';
import { DashboardPage } from '@/pages/Dashboard/DashboardPage';
import { EntradasPage } from '@/pages/Entradas/EntradasPage';
import { EstoquePage } from '@/pages/Estoque/EstoquePage';
import { FatoresPage } from '@/pages/Fatores/FatoresPage';
import { FornecedoresPage } from '@/pages/Fornecedores/FornecedoresPage';
import { HomePage } from '@/pages/Home/HomePage';
import { LoginPage } from '@/pages/Login/LoginPage';
import { MateriaisPage } from '@/pages/Materiais/MateriaisPage';
import { NaoEncontradaPage } from '@/pages/NaoEncontrada/NaoEncontradaPage';
import { RelatoriosPage } from '@/pages/Relatorios/RelatoriosPage';
import { SaidasPage } from '@/pages/Saidas/SaidasPage';
import { UsuariosPage } from '@/pages/Usuarios/UsuariosPage';
import { VerificarCertificadoPage } from '@/pages/VerificarCertificado/VerificarCertificadoPage';
import { NAVEGACAO, rotaInicial, type CaminhoApp } from './navegacao';
import { RotaProtegida } from './RotaProtegida';

/** Tela de cada item do menu. O TypeScript acusa erro se faltar alguma. */
const PAGINAS: Record<CaminhoApp, ComponentType> = {
  '/app/dashboard': DashboardPage,
  '/app/entradas': EntradasPage,
  '/app/estoque': EstoquePage,
  '/app/saidas': SaidasPage,
  '/app/relatorios': RelatoriosPage,
  '/app/certificados': CertificadosPage,
  '/app/fornecedores': FornecedoresPage,
  '/app/compradores': CompradoresPage,
  '/app/materiais': MateriaisPage,
  '/app/fatores': FatoresPage,
  '/app/usuarios': UsuariosPage,
};

/** /app sem subcaminho: leva à primeira tela permitida do perfil. */
function RedirecionarInicioApp() {
  const { usuario } = useAuth();
  return <Navigate to={usuario ? rotaInicial(usuario.perfil) : '/login'} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="verificar-certificado" element={<VerificarCertificadoPage />} />
      </Route>

      <Route
        path="app"
        element={
          <RotaProtegida>
            <AppLayout />
          </RotaProtegida>
        }
      >
        <Route index element={<RedirecionarInicioApp />} />
        {NAVEGACAO.map(({ caminho, perfis }) => {
          const Pagina = PAGINAS[caminho];
          return (
            <Route
              key={caminho}
              path={caminho.replace('/app/', '')}
              element={
                <RotaProtegida perfis={perfis}>
                  <Pagina />
                </RotaProtegida>
              }
            />
          );
        })}
      </Route>

      {/* Qualquer endereço inexistente, inclusive /app/<algo> */}
      <Route path="*" element={<NaoEncontradaPage />} />
    </Routes>
  );
}
