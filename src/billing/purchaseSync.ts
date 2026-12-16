export const OPEN_PREMIUM_AGAIN_MESSAGE =
  'Não consegui abrir o Premium agora. Toque de novo para entrar.';

const NON_RETRYABLE_SYNC_FAILURES = [
  'Essa compra pertence a outra conta Bud.',
  'Esse produto ainda não está configurado para o Bud Premium.',
  'A Play Store ainda não está ligada ao Bud.',
];

export function isRetryableSyncFailure(message: string): boolean {
  return !NON_RETRYABLE_SYNC_FAILURES.some((item) => message.includes(item));
}

export function purchaseFailureCopy(error: unknown): { title: string; message: string } {
  return {
    title: 'Não foi possível assinar',
    message: error instanceof Error ? error.message : 'Tente novamente.',
  };
}

export function restoreFailureCopy(error: unknown): { title: string; message: string } {
  return {
    title: 'Não foi possível restaurar',
    message: error instanceof Error ? error.message : 'Tente novamente.',
  };
}
