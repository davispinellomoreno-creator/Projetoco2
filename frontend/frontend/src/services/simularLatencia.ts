/** Simula o tempo de resposta de uma API enquanto os dados vêm de mocks. */
export function simularLatencia(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
