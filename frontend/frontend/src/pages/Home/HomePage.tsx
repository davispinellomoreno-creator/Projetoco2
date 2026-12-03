import { ComoFunciona } from '@/components/home/ComoFunciona';
import { Contato } from '@/components/home/Contato';
import { Hero } from '@/components/home/Hero';
import { Impacto } from '@/components/home/Impacto';
import { Materiais } from '@/components/home/Materiais';
import { Ods12 } from '@/components/home/Ods12';
import { ParaQuem } from '@/components/home/ParaQuem';
import { PorQueReciclar } from '@/components/home/PorQueReciclar';
import { VerificarCertificado } from '@/components/home/VerificarCertificado';

export function HomePage() {
  return (
    <>
      <Hero />
      <Impacto />
      <ComoFunciona />
      <PorQueReciclar />
      <Ods12 />
      <ParaQuem />
      <VerificarCertificado />
      <Materiais />
      <Contato />
    </>
  );
}
