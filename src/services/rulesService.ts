import { RuleResult } from '../models/RuleResult';

// Em dev com emulador Android: 10.0.2.2 aponta pro localhost da máquina host
// Em dev com Expo Go no celular físico: use o IP da sua máquina (ex: 192.168.1.x)
// Em produção: https://api.bikerules.app
const BASE_URL = 'http://10.0.2.2:8080';

export class RulesError extends Error {
  constructor(
    message: string,
    public readonly code?: number,
  ) {
    super(message);
    this.name = 'RulesError';
  }
}

export async function getRules(lat: number, lng: number): Promise<RuleResult> {
  const url = `${BASE_URL}/rules?lat=${lat}&lng=${lng}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    const json = await res.json();

    if (res.ok) return json as RuleResult;

    if (res.status === 400) {
      throw new RulesError(json.error ?? 'Requisição inválida', 400);
    }
    if (res.status === 503) {
      throw new RulesError(
        'Serviço de mapas temporariamente indisponível. Tente novamente.',
        503,
      );
    }

    throw new RulesError(`Erro inesperado (${res.status})`, res.status);
  } catch (err) {
    if (err instanceof RulesError) throw err;
    if ((err as Error).name === 'AbortError') {
      throw new RulesError('Tempo de resposta excedido. Verifique sua conexão.');
    }
    throw new RulesError('Não foi possível conectar ao servidor.');
  } finally {
    clearTimeout(timeout);
  }
}
