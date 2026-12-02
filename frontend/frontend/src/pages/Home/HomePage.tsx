// Página inicial provisória. O conteúdo completo (src/components/home) vem em outra etapa.
export function HomePage() {
  return (
    <section className="mx-auto max-w-conteudo px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-extrabold sm:text-4xl">EcoMetal SGI</h1>
      <p className="mt-3 max-w-2xl text-cinza-metal">
        Gestão de compra e venda de sucatas e metais, com rastreio de lotes e cálculo do impacto
        ambiental da reciclagem.
      </p>
    </section>
  );
}
