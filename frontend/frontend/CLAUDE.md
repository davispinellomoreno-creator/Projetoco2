# EcoMetal SGI – Frontend

## Projeto
Sistema web para uma empresa de compra e venda de sucatas e metais. Registra entrada e saída de sucata, rastreia lotes e calcula o impacto ambiental da reciclagem (toneladas recicladas, CO₂ evitado, energia economizada). Projeto de extensão do Centro Universitário Jorge Amado (UNIJORGE), desenvolvido por Davi Rafá, alinhado à ODS 12 da ONU (meta 12.5). Toda a interface em português do Brasil.

## Restrições técnicas (obrigatórias)
- Node.js 18.20.8, que não pode ser atualizado. Nunca instale pacote que exija Node 20+.
- Projeto criado com Vite 5 + React + TypeScript. Não recriar.
- Versões: react-router-dom@6, tailwindcss@3 (com postcss e autoprefixer, NUNCA Tailwind 4), @tanstack/react-query@5, react-hook-form, zod, @hookform/resolvers, axios, recharts, date-fns, lucide-react.
- Antes de instalar um pacote, verificar compatibilidade com Node 18.
- Sem backend por enquanto: dados vêm de mocks.
- Ao final de cada etapa, rodar `npm run build` e corrigir erros antes de encerrar.

## Identidade visual
Cores no tailwind.config.js: verde-escuro #0B4A1F (menu, títulos, botões), verde-medio #1F8F1A (destaques, gráficos), verde-limao #8ED80B (indicadores positivos), cinza-claro #F4F6F4 (fundos), cinza-metal #6B7280 (textos secundários). Logo em src/assets/logo.png. Fonte Manrope ou Inter. Cantos arredondados, bastante espaço em branco. Tudo responsivo. Referência visual: protótipos do Google Stitch.

## Estrutura
src/assets, src/components/ui, src/components/layout, src/components/home, src/pages (uma pasta por tela), src/routes, src/services, src/mocks, src/hooks, src/types, src/utils.
Telas NUNCA leem mocks diretamente: sempre usam funções de src/services.

## Entidades
Usuario (nome, email, perfil BALANCEIRO | GESTOR | ADMIN, ativo); Fornecedor (tipo CATADOR | PESSOA_FISICA | EMPRESA, nome, documento, telefone, endereço, ativo); Comprador; Material (nome, categoria FERROSO | NAO_FERROSO, precoKg); HistoricoPreco; FatorImpacto (material, co2EvitadoPorTonelada, energiaMWhPorTonelada, fonte, vigenciaInicio); Entrada (fornecedor, data, usuário, itens, status CONFIRMADA | ESTORNADA, justificativaEstorno); ItemEntrada (material, pesoBruto, tara, pesoLiquido, descontoPercentual, motivoDesconto, precoKgAplicado, valor); Lote (material, pesoDisponivel, status ABERTO | FECHADO | VENDIDO, entradas de origem); Saida (comprador, lotes, peso, notaFiscal, data); Certificado (destinatário, período, totais de impacto, código de verificação).

## Regras de negócio
- Peso líquido = (peso bruto − tara) × (1 − desconto%), maior que zero.
- Valor do item = peso líquido × preço por kg. Cálculos mostrados em tempo real.
- Entrada exige fornecedor ativo e ao menos um item.
- Entradas não são editadas nem excluídas; só estornadas com justificativa.
- Fornecedores e compradores não são excluídos; só inativados.
- Saída não pode ter peso maior que o disponível nos lotes.
- Impacto ambiental só sobre saídas: peso vendido (t) × fator do material.
- Perfis: BALANCEIRO só entradas; GESTOR entradas, estoque, saídas, dashboard, relatórios e certificados; ADMIN tudo, incluindo materiais, fatores e usuários. Esconder menus e bloquear rotas sem permissão.

## Conteúdo
- Não citar funcionalidades inexistentes: sensores IoT, câmeras OCR, SHA-256/hash, MTR, balança Inmetro, GHG Protocol, WhatsApp automático, "tempo real".
- Números da página inicial e do dashboard vêm dos mocks, nunca fixos no JSX.
- Percentuais de economia por material ficam num arquivo de dados com campo "fonte" e um comentário TODO para citar a fonte.

## Forma de trabalhar
Fazer somente a etapa pedida. Ao terminar, informar o que foi feito, os comandos para rodar e o que testar.
