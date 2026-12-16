import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  OPEN_PREMIUM_AGAIN_MESSAGE,
  isRetryableSyncFailure,
  purchaseFailureCopy,
} from './purchaseSync';

test('a charged purchase that the server did not record can be retried in the same tap', () => {
  assert.equal(isRetryableSyncFailure('Não foi possível confirmar a compra com a loja.'), true);
  assert.equal(isRetryableSyncFailure('A loja não enviou o comprovante da compra.'), true);
  assert.equal(isRetryableSyncFailure('Essa compra pertence a outra conta Bud.'), false);
  assert.equal(
    isRetryableSyncFailure('Esse produto ainda não está configurado para o Bud Premium.'),
    false,
  );
  assert.equal(
    isRetryableSyncFailure('A Play Store ainda não está ligada ao Bud. A assinatura no Android depende dessa configuração.'),
    false,
  );
});

test('a failed open tells the person to tap again, not to wait', () => {
  assert.match(OPEN_PREMIUM_AGAIN_MESSAGE, /Toque de novo/);
  assert.doesNotMatch(OPEN_PREMIUM_AGAIN_MESSAGE, /liberando|espere|aguarde/i);
  const copy = purchaseFailureCopy(new Error(OPEN_PREMIUM_AGAIN_MESSAGE));
  assert.equal(copy.title, 'Não foi possível assinar');
  assert.equal(copy.message, OPEN_PREMIUM_AGAIN_MESSAGE);
});
