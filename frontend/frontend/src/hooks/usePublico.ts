import { useQuery } from '@tanstack/react-query';
import { verificarCertificado } from '@/services/certificadoService';
import {
  listarEconomiaReciclagem,
  listarMateriaisAceitos,
  obterResumoImpacto,
  obterUltimaPesagem,
} from '@/services/publicoService';

export const useResumoImpacto = () =>
  useQuery({ queryKey: ['publico', 'impacto'], queryFn: obterResumoImpacto });

export const useUltimaPesagem = () =>
  useQuery({ queryKey: ['publico', 'ultima-pesagem'], queryFn: obterUltimaPesagem });

export const useEconomiaReciclagem = () =>
  useQuery({ queryKey: ['publico', 'economia'], queryFn: listarEconomiaReciclagem });

export const useMateriaisAceitos = () =>
  useQuery({ queryKey: ['publico', 'materiais'], queryFn: listarMateriaisAceitos });

export const useVerificarCertificado = (codigo: string) =>
  useQuery({
    queryKey: ['publico', 'certificado', codigo],
    queryFn: () => verificarCertificado(codigo),
    enabled: codigo !== '',
  });
